## Fresh Guard

Fresh Guard is an AI-powered computer vision system for **fruit and vegetable quality assessment**, designed to detect whether produce is **fresh or rotten**. The system supports both a **FastAPI backend server** and a **mobile application client**, making it suitable for real-world retail, agriculture, and supply chain use cases.

### Project Overview

Fresh Guard performs a **two-stage prediction pipeline**:

1. **Fruit/Vegetable Classification**
   - Identifies the product (e.g., apple, banana, tomato, carrot, orange)

2. **Quality Assessment**
   - Determines whether the product is **fresh or rotten**

The system is built using lightweight deep learning models (MobileNetV3) for fast inference on both server and mobile devices.

### Key Features

- Multi-class fruit & vegetable classification
- Fresh vs Rotten detection
- FastAPI backend for real-time inference
- Mobile app integration (React Native / Flutter compatible API)
- Lightweight MobileNetV3 models
- Dataset-driven training pipeline
- Full unit test coverage for API reliability

### Major Project Structure

```shell
FreshGuard/
│
├── server/ # FastAPI backend
│ ├── app.py
│ ├── models/
│ ├── routers/
│ └── utils/
│
├── mobile/ # Mobile application
│ ├── src/
│ ├── assets/
│ └── components/
│
├── images/
│ ├── apple/
│ │ ├── fresh/
│ │ └── rotten/
│ ├── banana/
│ └── ...
│
├── tests/
├── requirements.txt
└── README.md

```

### Backend Setup

### Install dependencies

pip install -r requirements.txt

### Run server

uvicorn app:app --host 0.0.0.0 --port 8000

### API URL

http://127.0.0.1:8000

### Docs

http://127.0.0.1:8000/docs

### API Usage

curl -X POST \
 -F "image=@rotten.jpg" \
 -F "explain=false" \
 http://127.0.0.1:8000/api/v1/product/predict

### Tests

pytest -v -s

### Mobile

- Capture image
- Upload image
- Get prediction
- Display fruit + freshness

### Deployment

uvicorn app:app --host 0.0.0.0 --port 8000

Get IP:
ipconfig / ifconfig

### Supported Products

Apple, Banana, Orange, Tomato, Carrot

Classes:
Fresh / Rotten
