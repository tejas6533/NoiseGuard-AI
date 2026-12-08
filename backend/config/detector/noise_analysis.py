
import cv2
import numpy as np


def analyze_image(image_path):

    image = cv2.imread(image_path)

    if image is None:
        raise ValueError("Invalid image file")

    gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)

    # Extract noise
    blurred = cv2.GaussianBlur(gray, (5, 5), 0)
    residual = cv2.absdiff(gray, blurred)

    # Noise measurements
    noise_mean = float(np.mean(residual))
    noise_std = float(np.std(residual))
    noise_variance = float(np.var(residual))

    # Image sharpness
    laplacian = cv2.Laplacian(gray, cv2.CV_64F)
    sharpness = float(laplacian.var())

    # High frequency analysis
    high_frequency = float(np.mean(np.abs(laplacian)))

    return {
        "noise_mean": round(noise_mean, 3),
        "noise_std": round(noise_std, 3),
        "noise_variance": round(noise_variance, 3),
        "sharpness": round(sharpness, 3),
        "high_frequency": round(high_frequency, 3)
    }


def generate_noise_map(image_path, output_path):

    image = cv2.imread(image_path)

    if image is None:
        raise ValueError("Invalid image file")

    gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)

    blurred = cv2.GaussianBlur(gray, (5, 5), 0)

    residual = cv2.absdiff(gray, blurred)

    heatmap = cv2.normalize(
        residual,
        None,
        0,
        255,
        cv2.NORM_MINMAX
    )

    heatmap = cv2.applyColorMap(
        heatmap.astype(np.uint8),
        cv2.COLORMAP_JET
    )

    cv2.imwrite(output_path, heatmap)

    return output_path
