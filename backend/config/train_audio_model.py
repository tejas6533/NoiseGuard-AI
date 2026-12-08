
from pathlib import Path

import joblib
import librosa
import numpy as np

from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix


# Project paths
BASE_DIR = Path(__file__).resolve().parent
DATASET_DIR = BASE_DIR / "audio_dataset"
MODEL_DIR = BASE_DIR.parent.parent / "ml_models"

MODEL_DIR.mkdir(parents=True, exist_ok=True)

SAMPLE_RATE = 16000
SUPPORTED_FORMATS = {".wav", ".mp3", ".flac", ".ogg"}


def extract_features(file_path):
    """Extract numerical audio features from one audio file."""

    audio, sr = librosa.load(
        str(file_path),
        sr=SAMPLE_RATE,
        mono=True
    )

    if len(audio) == 0:
        raise ValueError("Audio file is empty")

    features = []

    # MFCC features
    mfcc = librosa.feature.mfcc(
        y=audio,
        sr=sr,
        n_mfcc=20
    )

    features.extend(np.mean(mfcc, axis=1))
    features.extend(np.std(mfcc, axis=1))

    # Other audio features
    feature_functions = [
        librosa.feature.spectral_centroid,
        librosa.feature.spectral_bandwidth,
        librosa.feature.spectral_rolloff,
        librosa.feature.zero_crossing_rate,
        librosa.feature.rms,
    ]

    for function in feature_functions:
        values = function(y=audio) if function != librosa.feature.rms else function(y=audio)

        features.append(float(np.mean(values)))
        features.append(float(np.std(values)))

    return np.nan_to_num(np.array(features, dtype=np.float32))


def load_split(split_name):
    """Load features and labels from real/fake folders."""

    features = []
    labels = []

    split_dir = DATASET_DIR / split_name

    for label in ["real", "fake"]:
        folder = split_dir / label

        if not folder.exists():
            raise FileNotFoundError(f"Missing folder: {folder}")

        files = [
            file for file in folder.iterdir()
            if file.is_file() and file.suffix.lower() in SUPPORTED_FORMATS
        ]

        print(f"\nLoading {split_name}/{label}: {len(files)} files")

        for index, file_path in enumerate(files, start=1):
            try:
                audio_features = extract_features(file_path)

                features.append(audio_features)
                labels.append(label)

                if index % 100 == 0:
                    print(f"Processed {index}/{len(files)} files")

            except Exception as error:
                print(f"Skipped {file_path.name}: {error}")

    if not features:
        raise ValueError(f"No audio features extracted from {split_name}")

    return np.array(features), np.array(labels)


def main():
    print("=" * 55)
    print("       NOISEGUARD AI - AUDIO MODEL TRAINING")
    print("=" * 55)

    # Load training data
    print("\nExtracting training audio features...")
    X_train, y_train = load_split("train")

    # Load separate testing data
    print("\nExtracting testing audio features...")
    X_test, y_test = load_split("test")

    print("\nTraining samples:", len(X_train))
    print("Testing samples:", len(X_test))
    print("Number of features:", X_train.shape[1])

    # Train Random Forest
    print("\nTraining Random Forest classifier...")

    model = RandomForestClassifier(
        n_estimators=200,
        random_state=42,
        class_weight="balanced",
        n_jobs=-1
    )

    model.fit(X_train, y_train)

    # Evaluate on separate test set
    predictions = model.predict(X_test)

    accuracy = accuracy_score(y_test, predictions)

    print("\n" + "=" * 55)
    print("             MODEL EVALUATION")
    print("=" * 55)

    print(f"\nTest Accuracy: {accuracy * 100:.2f}%")

    print("\nClassification Report:")
    print(
        classification_report(
            y_test,
            predictions,
            labels=["real", "fake"],
            zero_division=0
        )
    )

    print("Confusion Matrix:")
    print(
        confusion_matrix(
            y_test,
            predictions,
            labels=["real", "fake"]
        )
    )

    # Save model and metadata
    model_path = MODEL_DIR / "audio_deepfake_model.pkl"

    joblib.dump(
        {
            "model": model,
            "sample_rate": SAMPLE_RATE,
            "feature_version": 1,
            "classes": ["real", "fake"],
            "test_accuracy": accuracy,
        },
        model_path
    )

    print("\nModel saved successfully!")
    print("Location:", model_path)


if __name__ == "__main__":
    main()
