from django.db import models
from django.contrib.auth.models import User
class Worker(models.Model):

    ROLE_CHOICES = [
        ('worker', 'Worker'),
        ('employer', 'Employer'),
    ]

    name = models.CharField(max_length=25)
    phone_number = models.CharField(max_length=15)
    email = models.EmailField()
    role = models.CharField(max_length=10, choices=ROLE_CHOICES)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name