from django.db import models
from companies.models import Company
from categories.models import Category

class Job(models.Model):

    JOB_TYPE = [
        ('daily', 'Daily Job'),
        ('permanent', 'Permanent Job'),
    ]

    title = models.CharField(max_length=200)
    description = models.TextField()
    salary = models.IntegerField()

    location = models.CharField(max_length=100)

    job_type = models.CharField(max_length=10, choices=JOB_TYPE)

    category = models.ForeignKey(Category, on_delete=models.CASCADE)
    company = models.ForeignKey(Company, on_delete=models.CASCADE)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title