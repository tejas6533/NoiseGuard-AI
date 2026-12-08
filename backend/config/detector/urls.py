
from django.urls import path

from .views import (
    home,
    analyze_upload,
    analysis_history,
    analyze_audio_upload
)

urlpatterns = [
    path("", home, name="home"),
    path("analyze/", analyze_upload, name="analyze"),
    path("history/", analysis_history, name="history"),
    path("audio-analyze/", analyze_audio_upload, name="audio_analyze"),
]
