
import os
import uuid

from django.conf import settings
from django.core.files.storage import default_storage
from django.core.files.base import ContentFile

from rest_framework.decorators import api_view, parser_classes
from rest_framework.parsers import MultiPartParser, FormParser
from rest_framework.response import Response
from rest_framework import status

from .models import AnalysisHistory
from .noise_analysis import analyze_image, generate_noise_map
from .audio_prediction import predict_audio


@api_view(["GET"])
def home(request):
    return Response({
        "message": "NoiseGuard AI - Image and Audio Detection API",
        "status": "Running"
    })


# IMAGE NOISE ANALYSIS
@api_view(["POST"])
@parser_classes([MultiPartParser, FormParser])
def analyze_upload(request):

    uploaded_file = request.FILES.get("image")

    if not uploaded_file:
        return Response(
            {"error": "Please upload an image"},
            status=status.HTTP_400_BAD_REQUEST
        )

    allowed_extensions = [".jpg", ".jpeg", ".png"]
    extension = os.path.splitext(uploaded_file.name)[1].lower()

    if extension not in allowed_extensions:
        return Response(
            {"error": "Only JPG, JPEG and PNG images are allowed"},
            status=status.HTTP_400_BAD_REQUEST
        )

    if uploaded_file.size > 10 * 1024 * 1024:
        return Response(
            {"error": "Image size must be below 10 MB"},
            status=status.HTTP_400_BAD_REQUEST
        )

    unique_name = f"{uuid.uuid4().hex}{extension}"
    upload_path = f"uploads/{unique_name}"

    saved_path = default_storage.save(
        upload_path,
        ContentFile(uploaded_file.read())
    )

    image_path = os.path.join(
        settings.MEDIA_ROOT,
        saved_path
    )

    try:
        analysis = analyze_image(image_path)

        heatmap_name = f"{uuid.uuid4().hex}.jpg"

        heatmap_relative_path = os.path.join(
            "noise_maps",
            heatmap_name
        )

        heatmap_path = os.path.join(
            settings.MEDIA_ROOT,
            heatmap_relative_path
        )

        os.makedirs(
            os.path.dirname(heatmap_path),
            exist_ok=True
        )

        generate_noise_map(
            image_path,
            heatmap_path
        )

        AnalysisHistory.objects.create(
            image_name=uploaded_file.name,
            noise_mean=analysis["noise_mean"],
            noise_std=analysis["noise_std"],
            noise_variance=analysis["noise_variance"],
            sharpness=analysis["sharpness"],
            high_frequency=analysis["high_frequency"]
        )

        heatmap_url = request.build_absolute_uri(
            settings.MEDIA_URL
            + heatmap_relative_path.replace("\\", "/")
        )

        return Response({
            "message": "Image noise analysis completed",
            "status": "success",
            "image_name": uploaded_file.name,
            "analysis": analysis,
            "heatmap_url": heatmap_url
        })

    except Exception as error:
        default_storage.delete(saved_path)

        return Response(
            {"error": str(error)},
            status=status.HTTP_400_BAD_REQUEST
        )


# IMAGE ANALYSIS HISTORY
@api_view(["GET"])
def analysis_history(request):

    records = AnalysisHistory.objects.all().order_by("-created_at")

    data = []

    for record in records:
        data.append({
            "id": record.id,
            "image_name": record.image_name,
            "noise_mean": record.noise_mean,
            "noise_std": record.noise_std,
            "noise_variance": record.noise_variance,
            "sharpness": record.sharpness,
            "high_frequency": record.high_frequency,
            "created_at": record.created_at
        })

    return Response(data)


# AUDIO DEEPFAKE DETECTION
@api_view(["POST"])
@parser_classes([MultiPartParser, FormParser])
def analyze_audio_upload(request):

    audio_file = request.FILES.get("audio")

    if not audio_file:
        return Response(
            {"error": "Please upload an audio file"},
            status=status.HTTP_400_BAD_REQUEST
        )

    allowed_extensions = [".wav", ".mp3", ".flac", ".ogg"]
    extension = os.path.splitext(audio_file.name)[1].lower()

    if extension not in allowed_extensions:
        return Response(
            {
                "error": "Only WAV, MP3, FLAC and OGG files are allowed"
            },
            status=status.HTTP_400_BAD_REQUEST
        )

    if audio_file.size > 10 * 1024 * 1024:
        return Response(
            {"error": "Audio size must be below 10 MB"},
            status=status.HTTP_400_BAD_REQUEST
        )

    unique_name = f"{uuid.uuid4().hex}{extension}"
    upload_path = f"audio_uploads/{unique_name}"

    saved_path = default_storage.save(
        upload_path,
        ContentFile(audio_file.read())
    )

    audio_path = os.path.join(
        settings.MEDIA_ROOT,
        saved_path
    )

    try:
        prediction = predict_audio(audio_path)

        return Response({
            "message": "Audio deepfake detection completed",
            "status": "success",
            "file_name": audio_file.name,
            "prediction": prediction["prediction"],
            "result": prediction["result"],
            "confidence": prediction["confidence"],
            "duration": prediction["duration"],
            "sample_rate": prediction["sample_rate"],
            "model_accuracy": prediction["model_accuracy"],
            "note": (
                "Experimental prediction based on the training dataset. "
                "Results may differ for unfamiliar AI voice generators "
                "or real-world recordings."
            )
        })

    except Exception as error:
        default_storage.delete(saved_path)

        return Response(
            {"error": str(error)},
            status=status.HTTP_400_BAD_REQUEST
        )
