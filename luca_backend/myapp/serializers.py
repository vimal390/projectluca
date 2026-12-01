from django.contrib.auth import authenticate, get_user_model, password_validation
from rest_framework.exceptions import AuthenticationFailed
from rest_framework import serializers
from rest_framework_simplejwt.tokens import RefreshToken

from .models import Pet


class RegistrationSerializer(serializers.Serializer):
    name = serializers.CharField(max_length=150)
    email = serializers.EmailField(max_length=150)
    password = serializers.CharField(
        write_only=True,
        trim_whitespace=False,
        style={'input_type': 'password'},
    )

    def validate_email(self, value):
        user_model = get_user_model()
        if user_model.objects.filter(email__iexact=value).exists():
            raise serializers.ValidationError(
                'An account with this email address already exists.'
            )
        return value

    def validate(self, attrs):
        user_model = get_user_model()
        unsaved_user = user_model(
            username=attrs['email'],
            email=attrs['email'],
            first_name=attrs['name'],
        )
        password_validation.validate_password(attrs['password'], user=unsaved_user)
        return attrs

    def create(self, validated_data):
        user_model = get_user_model()
        email = user_model.objects.normalize_email(validated_data['email'])
        return user_model.objects.create_user(
            username=email,
            email=email,
            first_name=validated_data['name'].strip(),
            password=validated_data['password'],
        )

    def to_representation(self, instance):
        return {
            'id': instance.pk,
            'name': instance.first_name,
            'email': instance.email,
            'date_joined': instance.date_joined,
        }


class LoginSerializer(serializers.Serializer):
    email = serializers.EmailField(max_length=150)
    password = serializers.CharField(
        write_only=True,
        trim_whitespace=False,
        style={'input_type': 'password'},
    )

    def validate(self, attrs):
        email = get_user_model().objects.normalize_email(attrs['email'])
        user = authenticate(
            request=self.context.get('request'),
            username=email,
            password=attrs['password'],
        )
        if user is None:
            raise AuthenticationFailed('Invalid email or password.')

        refresh = RefreshToken.for_user(user)
        return {
            'refresh': str(refresh),
            'access': str(refresh.access_token),
            'user': {
                'id': user.pk,
                'name': user.first_name,
                'email': user.email,
                'date_joined': user.date_joined,
            },
        }


class PetSerializer(serializers.ModelSerializer):
    owner_name = serializers.CharField(source='owner.username', read_only=True)

    class Meta:
        model = Pet
        fields = (
            'id',
            'name',
            'pet_type',
            'breed',
            'age',
            'photo_url',
            'description',
            'is_adopted',
            'owner_name',
            'created_at',
        )
        read_only_fields = ('id', 'is_adopted', 'owner_name', 'created_at')
