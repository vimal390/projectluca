from django.db import models
from django.conf import settings


class Pet(models.Model):
    class PetType(models.TextChoices):
        DOG = 'dog', 'Dog'
        CAT = 'cat', 'Cat'
        OTHER = 'other', 'Other'

    owner = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='posted_pets',
    )
    name = models.CharField(max_length=100)
    pet_type = models.CharField(max_length=10, choices=PetType.choices)
    breed = models.CharField(max_length=100, blank=True)
    age = models.CharField(max_length=40, blank=True)
    photo_url = models.URLField(max_length=1000, blank=True)
    description = models.TextField(blank=True)
    is_adopted = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return self.name


class Adoption(models.Model):
    adopter = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='adoptions',
    )
    pet = models.OneToOneField(
        Pet,
        on_delete=models.PROTECT,
        related_name='adoption',
    )
    contact = models.CharField(max_length=40)
    address = models.TextField()
    notes = models.TextField(blank=True)
    adopted_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-adopted_at']

    def __str__(self):
        return f'{self.adopter} adopted {self.pet.name}'
