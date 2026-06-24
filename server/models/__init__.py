import torch
import os
import io
from torch.nn import functional as F
from torchvision import transforms
import numpy as np
from PIL import Image
from torchvision import models
from torch import nn

device = torch.device("cuda" if torch.cuda.is_available() else "cpu")

CWD = os.getcwd()

class_names_dict = {
    "products": ["apple", "banana", "carrot", "orange", "tomato"],
    "apple": ["fresh", "rotten"],
    "banana": ["fresh", "rotten"],
    "carrot": ["fresh", "rotten"],
    "orange": ["fresh", "rotten"],
    "tomato": ["fresh", "rotten"],
}


def load_stats(name):
    stats_path = os.path.join(CWD, "models/static", f"{name.lower()}_stats.txt")
    means = torch.zeros(3)
    stds = torch.zeros(3)
    with open(stats_path, encoding="utf8") as stats:
        for line in stats:
            records = line.split()
            word = records[0]
            if word == "means":
                means = torch.from_numpy(np.asarray(records[1:], dtype=np.float32))
            elif word == "stds":
                stds = torch.from_numpy(np.asarray(records[1:], dtype=np.float32))
    return means, stds


dataset_stats = {}
for name in class_names_dict.keys():
    means, stds = load_stats(name)
    dataset_stats[name] = {"means": means, "stds": stds}


def get_image_transforms(means, stds):
    image_transforms = {
        "test": transforms.Compose(
            [
                transforms.Resize((224, 224)),
                transforms.ToTensor(),
                transforms.Normalize(mean=means, std=stds, inplace=False),
            ]
        )
    }
    return image_transforms


all_image_transforms = {}
for dataset_name, stats in dataset_stats.items():
    all_image_transforms[dataset_name] = get_image_transforms(
        means=stats["means"], stds=stats["stds"]
    )


def create_mobilenetv3(num_classes, mobilenetv3_path, device):
    model = models.mobilenet_v3_large(weights=models.MobileNet_V3_Large_Weights.DEFAULT)
    in_features = model.classifier[-1].in_features
    model.classifier[-1] = nn.Linear(in_features, num_classes)
    model = model.to(device)
    model.load_state_dict(torch.load(mobilenetv3_path, map_location=device))
    return model


print(" *  LOADING MODELS")
mobilenetv3_models = {}
for dataset_name, class_names in class_names_dict.items():
    OUTPUT_DIM = 1 if len(class_names) == 2 else len(class_names)
    mobilenetv3_models[dataset_name] = create_mobilenetv3(
        num_classes=OUTPUT_DIM,
        mobilenetv3_path=os.path.join(
            CWD, f"models/static/{dataset_name.lower()}_mobilenetv3.pt"
        ),
        device=device,
    )

print("\n *  LOADING MODELS COMPLETE")

def preprocess_img(img, image_transforms) -> torch.Tensor:
    """
    takes in an image path and pre process it
    """
    img = image_transforms["test"](Image.open(io.BytesIO(img)).convert("RGB"))
    return img


def predict_with_model(
    model, image, transform, class_names, device, binary=False, threshold=0.5
):
    model.eval()
    image_tensor = preprocess_img(image, transform)
    image_tensor = image_tensor.unsqueeze(0).to(device)
    with torch.no_grad():
        logits = model(image_tensor)
        logits = logits.squeeze()
        if binary:
            if logits.numel() == 1:
                probability_positive = torch.sigmoid(logits).item()
                probability_negative = 1.0 - probability_positive
                probs = np.array([probability_negative, probability_positive])
                predicted_label = int(probability_positive >= threshold)
            else:
                probs = F.softmax(logits, dim=0).cpu().numpy()
                predicted_label = int(np.argmax(probs))

        else:
            probs = F.softmax(logits, dim=0).cpu().numpy()
            predicted_label = int(np.argmax(probs))
    predictions = [
        {
            "label": i,
            "class_label": class_names[i],
            "probability": float(np.round(probs[i], 4)),
        }
        for i in range(len(probs))
    ]
    top_prediction = {
        "label": predicted_label,
        "class_label": class_names[predicted_label],
        "probability": float(np.round(probs[predicted_label], 4)),
    }
    return {"top_prediction": top_prediction, "predictions": predictions}


def predict_fruit_and_condition(
    image,
    fruit_model,
    condition_models,
    all_image_transforms,
    class_names_dict,
    device,
    fruit_dataset_key="products",
    binary_condition=True,
    threshold=0.5,
):
    fruit_result = predict_with_model(
        model=fruit_model,
        image=image,
        transform=all_image_transforms[fruit_dataset_key],
        class_names=class_names_dict[fruit_dataset_key],
        device=device,
        binary=False,
    )
    predicted_fruit = fruit_result["top_prediction"]["class_label"]
    predicted_fruit_key = predicted_fruit.strip()
    if predicted_fruit_key not in condition_models:
        raise KeyError(
            f"No fresh/rotten model found for '{predicted_fruit_key}'. "
            f"Available models: {list(condition_models.keys())}"
        )

    condition_model = condition_models[predicted_fruit_key]
    condition_result = predict_with_model(
        model=condition_model,
        image=image,
        transform=all_image_transforms[predicted_fruit_key],
        class_names=class_names_dict[predicted_fruit_key],
        device=device,
        binary=binary_condition,
        threshold=threshold,
    )

    return {
        "fruit_prediction": fruit_result["top_prediction"],
        "fruit_probabilities": fruit_result["predictions"],
        "condition_prediction": condition_result["top_prediction"],
        "condition_probabilities": condition_result["predictions"],
        "pipeline": {
            "predicted_fruit": predicted_fruit_key,
            "selected_condition_model": f"{predicted_fruit_key} fresh/rotten model",
            "condition_classes": class_names_dict[predicted_fruit_key],
        },
    }
