## FreshGuard API

## Running the API

Start the FastAPI server using:

```shell
uvicorn app:app --host 0.0.0.0 --port 8000
```

Once the server is running, the API will be available locally at:

```shell
http://127.0.0.1:8000
```

You can also explore the automatically generated API documentation at:

```shell
http://127.0.0.1:8000/docs
```

or

```shell
http://127.0.0.1:8000/redoc
```

---

## Making Predictions

Send an image of a fruit or vegetable to the prediction endpoint.

### Example Request

```shell
curl -X POST \
  -F "image=@rotten.jpg" \
  -F "explain=false" \
  http://127.0.0.1:8000/api/v1/product/predict
```

### Example Response

```json
{
  "time": 0.24583269999129698,
  "ok": true,
  "status": "ok",
  "prediction": {
    "fruit_prediction": {
      "label": 4,
      "class_label": "tomato",
      "probability": 0.9998999834060669
    },
    "fruit_probabilities": [
      { "label": 0, "class_label": "apple", "probability": 0.0 },
      { "label": 1, "class_label": "banana", "probability": 0.0 },
      {
        "label": 2,
        "class_label": "carrot",
        "probability": 9.999999747378752e-5
      },
      { "label": 3, "class_label": "orange", "probability": 0.0 },
      { "label": 4, "class_label": "tomato", "probability": 0.9998999834060669 }
    ],
    "condition_prediction": {
      "label": 1,
      "class_label": "rotten",
      "probability": 1.0
    },
    "condition_probabilities": [
      { "label": 0, "class_label": "fresh", "probability": 0.0 },
      { "label": 1, "class_label": "rotten", "probability": 1.0 }
    ],
    "pipeline": {
      "predicted_fruit": "tomato",
      "selected_condition_model": "tomato fresh/rotten model",
      "condition_classes": ["fresh", "rotten"]
    }
  },
  "size": "65.15 KB",
  "id": "c54f7802-32d4-4c9a-b9ab-e4a31b4df922"
}
```

---

## Accessing the API from Another Device

To access the API from another device connected to the same local network, first determine the IPv4 address of the machine hosting the server.

### macOS / Linux

```shell
ifconfig
```

### Windows

```shell
ipconfig
```

Locate the IPv4 address associated with your active network interface.

Example:

```text
IPv4 Address . . . . . . . . . . : 192.168.1.50
```

The API will then be accessible at:

```shell
http://192.168.1.50:8000
```

### Example Request from Another Device

```shell
curl -X POST \
  -F "image=@rotten_orange.jpg" \
  -F "explain=false" \
  http://192.168.1.50:8000/api/v1/product/predict
```

---

## Running Unit Tests

Run all API unit tests using:

```shell
pytest
```

For verbose output:

```shell
pytest -v
```

To display print statements during testing:

```shell
pytest -v -s
```

---

## Supported Products

FreshGuard currently supports quality assessment for the following products:

- Apple
- Banana
- Carrot
- Orange
- Tomato

Each product is classified into one of the following quality categories:

- Fresh
- Rotten
