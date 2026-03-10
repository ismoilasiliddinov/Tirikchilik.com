from django.db import models
from users.models import User
from jobs.models import Job

class Application(models.Model):

    STATUS = [
        ('pending', 'Pending'),
        ('accepted', 'Accepted'),
        ('rejected', 'Rejected'),
    ]

    worker = models.ForeignKey(User, on_delete=models.CASCADE)
    job = models.ForeignKey(Job, on_delete=models.CASCADE)

    status = models.CharField(max_length=10, choices=STATUS, default='pending')

    created_at = models.DateTimeField(auto_now_add=True)