
import os
import cv2

from sklearn.model_selection import train_test_split
from sklearn.metrics import (
    accuracy_score,
    classification_report,
    confusion_matrix
)

from .noise_analysis import extract_noise_features
from .ml_model import train_model


BASE_DIR = os.path.dirname(
    os.path.dirname(os.path.abspath(__file__))
)

DATASET_DIR = os.path.join(BASE_DIR, "dataset")


def load_dataset():

    X = []
    y = []

    folders = {
        "real": "Real",
        "fake": "Fake"
    }

    for folder, label in folders.items():

        folder_path = os.path.join(DATASET_DIR, folder)

        if not os.path.exists(folder_path):
            raise FileNotFoundError(
                f"Dataset folder not found: {folder_path}"
            )

        for filename in os.listdir(folder_path):

            image_path = os.path.join(
                folder_path,
                filename
            )

            if not filename.lower().endswith(
                (".jpg", ".jpeg", ".png", ".bmp", ".webp")
            ):
                continue

            if cv2.imread(image_path) is None:
                print("Skipping invalid image:", filename)
                continue

            features = extract_noise_features(image_path)

            X.append(features)
            y.append(label)

    if len(set(y)) < 2:
        raise ValueError(
            "Please add images to both real and fake folders."
        )

    return X, y


def main():

    print("Loading dataset...")

    X, y = load_dataset()

    print("Total images:", len(X))
    print("Real images:", y.count("Real"))
    print("Fake images:", y.count("Fake"))

    if min(y.count("Real"), y.count("Fake")) < 2:
        raise ValueError(
            "At least two images per class are needed for splitting."
        )

    X_train, X_test, y_train, y_test = train_test_split(
        X,
        y,
        test_size=0.20,
        random_state=42,
        stratify=y
    )

    print("\nTraining Random Forest...")

    model = train_model(X_train, y_train)

    predictions = model.predict(X_test)

    accuracy = accuracy_score(y_test, predictions)

    print("\nModel Training Completed!")
    print("Test Accuracy:", round(accuracy * 100, 2), "%")

    print("\nClassification Report:")
    print(
        classification_report(
            y_test,
            predictions,
            zero_division=0
        )
    )

    print("Confusion Matrix:")
    print(confusion_matrix(y_test, predictions))

    print("\nModel saved successfully!")


if __name__ == "__main__":
    main()
