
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


@api_view(["GET"])
def home(request):
    return Response({
        "message": "Deepfake Noise Detection API",
        "status": "Running"
    })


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
        # Analyze image noise
        analysis = analyze_image(image_path)

        # Generate noise heatmap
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

        # Save analysis history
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
            "message": "Noise analysis completed",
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
