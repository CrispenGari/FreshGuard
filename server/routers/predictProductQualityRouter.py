from fastapi import APIRouter, File, Form
from fastapi.responses import JSONResponse
from typing import Annotated
from models import (
    predict_fruit_and_condition,
    device,
mobilenetv3_models,
class_names_dict,
    all_image_transforms,
   
)
from utils import get_image_size
import time
from uuid import uuid4

predictProductQualityRouter = APIRouter(prefix="/api/v1/product")

@predictProductQualityRouter.post("/predict")
def predict_product_and_quality_(
    image: Annotated[bytes, File()],
    explain: Annotated[bool, Form()] = False
):
    start = time.monotonic()
    try:
        prediction = predict_fruit_and_condition(
            image= image,
            fruit_model=mobilenetv3_models['products'],
            condition_models=mobilenetv3_models,
            all_image_transforms=all_image_transforms,
            class_names_dict=class_names_dict,
            device=device,
            fruit_dataset_key="products",
            binary_condition=True,
            threshold=0.5
        )
        return JSONResponse(
            {
                "time": time.monotonic() - start,
                "ok": True,
                "status": "ok",
                "prediction": prediction,
                "size":  get_image_size(image),
                "id": str(uuid4())
                
            },
            status_code=200,
        )
    except Exception as e:
         JSONResponse(
            {
                "time": time.monotonic() - start,
                "ok": False,
                "field": "server",
                "status": "error",
                "message": "Internal Server Error.",
            },
            status_code=500,
        )
