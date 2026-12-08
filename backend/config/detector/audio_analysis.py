
import librosa
import numpy as np


def analyze_audio(audio_path):
    audio, sample_rate = librosa.load(
        audio_path,
        sr=22050,
        mono=True
    )

    if len(audio) == 0:
        raise ValueError("Audio file is empty")

    mfcc = librosa.feature.mfcc(
        y=audio,
        sr=sample_rate,
        n_mfcc=13
    )

    spectral_centroid = librosa.feature.spectral_centroid(
        y=audio,
        sr=sample_rate
    )

    zero_crossing = librosa.feature.zero_crossing_rate(audio)

    return {
        "duration": round(len(audio) / sample_rate, 2),
        "sample_rate": sample_rate,
        "mfcc_mean": round(float(np.mean(mfcc)), 3),
        "spectral_centroid": round(float(np.mean(spectral_centroid)), 3),
        "zero_crossing_rate": round(float(np.mean(zero_crossing)), 4)
    }
