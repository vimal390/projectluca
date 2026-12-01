from django.contrib import admin

from .models import Adoption, Pet


@admin.register(Pet)
class PetAdmin(admin.ModelAdmin):
    list_display = ('name', 'pet_type', 'breed', 'owner', 'is_adopted', 'created_at')
    list_filter = ('pet_type', 'is_adopted', 'created_at')
    search_fields = ('name', 'breed', 'owner__username', 'owner__email')
    readonly_fields = ('created_at',)


@admin.register(Adoption)
class AdoptionAdmin(admin.ModelAdmin):
    list_display = ('pet', 'adopter', 'contact', 'adopted_at')
    search_fields = ('pet__name', 'adopter__username', 'adopter__email', 'contact')
    readonly_fields = ('adopted_at',)
