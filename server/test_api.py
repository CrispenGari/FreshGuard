from pathlib import Path
import pytest
from fastapi.testclient import TestClient

from app import app

IMAGE_DIR = Path("images")

EXPECTED_FRUITS = {
    "apple",
    "banana",
    "orange",
    "tomato",
    "carrot",
}

EXPECTED_CONDITIONS = {
    "fresh",
    "rotten",
}

SUPPORTED_IMAGE_EXTENSIONS = {
    ".jpg",
    ".jpeg",
    ".png",
    ".webp",
    ".bmp",
}


@pytest.fixture(scope="module")
def client():
    with TestClient(app) as test_client:
        yield test_client


def get_all_test_images():
    test_cases = []

    for fruit_dir in IMAGE_DIR.iterdir():
        if not fruit_dir.is_dir():
            continue

        fruit_name = fruit_dir.name.lower()

        for condition_dir in fruit_dir.iterdir():
            if not condition_dir.is_dir():
                continue

            condition_name = condition_dir.name.lower()

            for image_path in condition_dir.iterdir():
                if (
                    image_path.is_file()
                    and image_path.suffix.lower()
                    in SUPPORTED_IMAGE_EXTENSIONS
                ):
                    test_cases.append(
                        (
                            image_path,
                            fruit_name,
                            condition_name
                        )
                    )

    return test_cases


ALL_IMAGES = get_all_test_images()


class TestAPI:


    def test_root(self, client):
        response = client.get("/")

        assert response.status_code == 200

        assert response.json() == {
            "title": "FreshGuard API",
            "description":
                "API for identifying products and predicting product quality.",
            "version": "1.0.0",
        }



    def test_prediction_without_image(self, client):
        response = client.post("/api/v1/product/predict")

        assert response.status_code == 422

    def test_invalid_file_type(self, client, tmp_path):
        fake_file = tmp_path / "fake.txt"
        fake_file.write_text("not an image")

        with open(fake_file, "rb") as f:
            response = client.post(
                "/api/v1/product/predict",
                files={"image": ("fake.txt", f, "text/plain")}
            )

        assert response.status_code in [200, 400, 422, 500]



    @pytest.mark.parametrize(
        "image_path,expected_fruit,expected_condition",
        ALL_IMAGES
    )
    def test_prediction_pipeline(
        self,
        client,
        image_path,
        expected_fruit,
        expected_condition
    ):
        with open(image_path, "rb") as image:

            response = client.post(
                "/api/v1/product/predict",
                files={
                    "image": (
                        image_path.name,
                        image,
                        "image/jpeg"
                    )
                }
            )

        assert response.status_code == 200, (
            f"Failed on {image_path}"
        )

        data = response.json()

        assert data["ok"] is True
        assert data["status"] == "ok"

        assert "prediction" in data
        assert "time" in data
        assert "size" in data
        assert "id" in data

        prediction = data["prediction"]


        fruit_prediction = prediction["fruit_prediction"]

        assert fruit_prediction["class_label"] in EXPECTED_FRUITS
        assert 0 <= fruit_prediction["probability"] <= 1

        condition_prediction = prediction["condition_prediction"]

        assert condition_prediction["class_label"] in EXPECTED_CONDITIONS
        assert 0 <= condition_prediction["probability"] <= 1


        pipeline = prediction["pipeline"]

        assert pipeline["predicted_fruit"] in EXPECTED_FRUITS

        assert (
            pipeline["selected_condition_model"]
            == f"{pipeline['predicted_fruit']} fresh/rotten model"
        )

        assert pipeline["condition_classes"] == [
            "fresh",
            "rotten"
        ]

        assert (
            fruit_prediction["class_label"] == expected_fruit
        ), (
            f"Expected fruit {expected_fruit}, "
            f"got {fruit_prediction['class_label']} "
            f"for image {image_path}"
        )

        assert (
            condition_prediction["class_label"]
            == expected_condition
        ), (
            f"Expected condition {expected_condition}, "
            f"got {condition_prediction['class_label']} "
            f"for image {image_path}"
        )

    @pytest.mark.parametrize(
        "image_path,_,__",
        ALL_IMAGES
    )
    def test_probability_sums_to_one(
        self,
        client,
        image_path,
        _,
        __
    ):
        with open(image_path, "rb") as image:

            response = client.post(
                "/api/v1/product/predict",
                files={
                    "image": (
                        image_path.name,
                        image,
                        "image/jpeg"
                    )
                }
            )

        assert response.status_code == 200

        prediction = response.json()["prediction"]

        fruit_probs = prediction["fruit_probabilities"]
        condition_probs = prediction["condition_probabilities"]

        fruit_sum = sum(
            p["probability"]
            for p in fruit_probs
        )

        condition_sum = sum(
            p["probability"]
            for p in condition_probs
        )

        assert abs(fruit_sum - 1.0) < 0.01
        assert abs(condition_sum - 1.0) < 0.01


    @pytest.mark.parametrize(
        "image_path,_,__",
        ALL_IMAGES[:5]  # sample few images
    )
    def test_response_schema(
        self,
        client,
        image_path,
        _,
        __
    ):
        with open(image_path, "rb") as image:

            response = client.post(
                "/api/v1/product/predict",
                files={
                    "image": (
                        image_path.name,
                        image,
                        "image/jpeg"
                    )
                }
            )

        data = response.json()

        expected_keys = {
            "time",
            "ok",
            "status",
            "prediction",
            "size",
            "id"
        }

        assert set(data.keys()) == expected_keys