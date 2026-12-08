
import os
import joblib
import numpy as np

from sklearn.ensemble import RandomForestClassifier

from .noise_analysis import extract_noise_features


BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

MODEL_PATH = os.path.join(
    os.path.dirname(__file__),
    "ml_models",
    "deepfake_noise_model.pkl"
)


def train_model(X_train, y_train):
    model = RandomForestClassifier(
        n_estimators=200,
        max_depth=12,
        random_state=42,
        class_weight="balanced"
    )

    model.fit(X_train, y_train)

    os.makedirs(os.path.dirname(MODEL_PATH), exist_ok=True)

    joblib.dump(model, MODEL_PATH)

    return model


def predict_image(image_path):
    if not os.path.exists(MODEL_PATH):
        raise FileNotFoundError(
            "ML model not found. Train the model first."
        )

    model = joblib.load(MODEL_PATH)

    features = extract_noise_features(image_path)

    prediction = model.predict([features])[0]

    probabilities = model.predict_proba([features])[0]

    confidence = float(np.max(probabilities) * 100)

    return {
        "prediction": str(prediction),
        "confidence": round(confidence, 2),
        "features": {
            "noise_mean": round(features[0], 3),
            "noise_std": round(features[1], 3),
            "noise_variance": round(features[2], 3),
            "sharpness": round(features[3], 3),
            "high_frequency": round(features[4], 3)
        }
    }
