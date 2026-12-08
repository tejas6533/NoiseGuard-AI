
from django.db import models


class AnalysisHistory(models.Model):
    image_name = models.CharField(max_length=255)
    noise_mean = models.FloatField()
    noise_std = models.FloatField()
    noise_variance = models.FloatField()
    sharpness = models.FloatField()
    high_frequency = models.FloatField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.image_name
