
from pathlib import Path

import joblib
import librosa
import numpy as np


# Model location:
# DeepfakeNoiseDetection/ml_models/audio_deepfake_model.pkl
BASE_DIR = Path(__file__).resolve().parents[3]
MODEL_PATH = BASE_DIR / "ml_models" / "audio_deepfake_model.pkl"

SAMPLE_RATE = 16000


def extract_features(file_path):
    """Extract the same 50 features used during model training."""

    audio, sr = librosa.load(
        str(file_path),
        sr=SAMPLE_RATE,
        mono=True
    )

    if len(audio) == 0:
        raise ValueError("Audio file is empty")

    features = []

    # 20 MFCC mean values
    # 20 MFCC standard deviation values
    mfcc = librosa.feature.mfcc(
        y=audio,
        sr=sr,
        n_mfcc=20
    )

    features.extend(np.mean(mfcc, axis=1))
    features.extend(np.std(mfcc, axis=1))

    # Mean and standard deviation of five audio features
    feature_functions = [
        librosa.feature.spectral_centroid,
        librosa.feature.spectral_bandwidth,
        librosa.feature.spectral_rolloff,
        librosa.feature.zero_crossing_rate,
        librosa.feature.rms,
    ]

    for function in feature_functions:
        values = function(y=audio)

        features.append(float(np.mean(values)))
        features.append(float(np.std(values)))

    return np.nan_to_num(
        np.array(features, dtype=np.float32)
    )


def predict_audio(file_path):
    """Predict whether an audio file is real or fake."""

    if not MODEL_PATH.exists():
        raise FileNotFoundError(
            f"Audio model not found: {MODEL_PATH}"
        )

    # Load saved model and metadata
    saved_data = joblib.load(MODEL_PATH)
    model = saved_data["model"]

    # Extract features
    features = extract_features(file_path)

    if len(features) != 50:
        raise ValueError(
            f"Expected 50 features, received {len(features)}"
        )

    # Predict class
    prediction = model.predict([features])[0]

    # Get probability for the predicted class
    probabilities = model.predict_proba([features])[0]
    class_names = list(model.classes_)

    confidence = float(
        probabilities[class_names.index(prediction)] * 100
    )

    if prediction == "real":
        result = "Genuine Audio"
    else:
        result = "AI-Generated / Fake Audio"

    return {
        "prediction": prediction,
        "result": result,
        "confidence": round(confidence, 2),
        "duration": round(
            librosa.get_duration(path=str(file_path)), 2
        ),
        "sample_rate": saved_data["sample_rate"],
        "model_accuracy": round(
            saved_data["test_accuracy"] * 100, 2
        ),
    }
