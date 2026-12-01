from django.contrib.auth import get_user_model
from rest_framework import status
from rest_framework.test import APITestCase

from .models import Pet


class RegistrationAPITests(APITestCase):
    def test_registration_creates_user_and_does_not_return_password(self):
        response = self.client.post(
            '/api/auth/register/',
            {
                'name': 'Luca Adopter',
                'email': 'adopter@example.com',
                'password': 'Strong-Passphrase-47!',
            },
            format='json',
        )

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertNotIn('password', response.data)
        user = get_user_model().objects.get(email='adopter@example.com')
        self.assertEqual(user.username, user.email)
        self.assertEqual(user.first_name, 'Luca Adopter')
        self.assertTrue(user.check_password('Strong-Passphrase-47!'))

    def test_registration_rejects_duplicate_email_and_weak_password(self):
        user_model = get_user_model()
        user_model.objects.create_user(
            username='existing@example.com',
            email='existing@example.com',
            password='Strong-Passphrase-47!',
        )

        duplicate_email_response = self.client.post(
            '/api/auth/register/',
            {
                'name': 'Duplicate User',
                'email': 'EXISTING@example.com',
                'password': 'Another-Strong-Passphrase-82!',
            },
            format='json',
        )
        weak_password_response = self.client.post(
            '/api/auth/register/',
            {
                'name': 'Weak Password User',
                'email': 'weak@example.com',
                'password': '123',
            },
            format='json',
        )

        self.assertEqual(
            duplicate_email_response.status_code,
            status.HTTP_400_BAD_REQUEST,
        )
        self.assertEqual(weak_password_response.status_code, status.HTTP_400_BAD_REQUEST)


class LoginAPITests(APITestCase):
    def setUp(self):
        self.user = get_user_model().objects.create_user(
            username='login@example.com',
            email='login@example.com',
            first_name='Login User',
            password='Strong-Passphrase-47!',
        )

    def test_login_returns_tokens_and_user_details(self):
        response = self.client.post(
            '/api/auth/login/',
            {
                'email': 'login@example.com',
                'password': 'Strong-Passphrase-47!',
            },
            format='json',
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('access', response.data)
        self.assertIn('refresh', response.data)
        self.assertEqual(response.data['user']['email'], self.user.email)
        self.assertNotIn('password', response.data['user'])

    def test_login_rejects_invalid_credentials(self):
        response = self.client.post(
            '/api/auth/login/',
            {
                'email': 'login@example.com',
                'password': 'wrong-password',
            },
            format='json',
        )

        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)
        self.assertEqual(str(response.data['detail']), 'Invalid email or password.')

    def test_access_token_authorizes_pet_creation(self):
        login_response = self.client.post(
            '/api/auth/login/',
            {
                'email': 'login@example.com',
                'password': 'Strong-Passphrase-47!',
            },
            format='json',
        )

        response = self.client.post(
            '/api/pets/',
            {
                'name': 'Token Test Pet',
                'pet_type': Pet.PetType.CAT,
            },
            format='json',
            HTTP_AUTHORIZATION=f"Bearer {login_response.data['access']}",
        )

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(Pet.objects.get(pk=response.data['id']).owner, self.user)


class AvailablePetListAPITests(APITestCase):
    def setUp(self):
        user = get_user_model().objects.create_user(
            username='pet-owner',
            password='test-password-123',
        )
        Pet.objects.create(
            owner=user,
            name='Bella',
            pet_type=Pet.PetType.DOG,
            breed='Indie',
            age='2 years',
            photo_url='https://example.com/bella.jpg',
        )
        Pet.objects.create(
            owner=user,
            name='Milo',
            pet_type=Pet.PetType.CAT,
            is_adopted=True,
        )

    def test_endpoint_returns_only_available_pets_without_login(self):
        response = self.client.get('/api/pets/')

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['name'], 'Bella')
        self.assertEqual(response.data[0]['owner_name'], 'pet-owner')

    def test_creating_a_pet_requires_login_and_sets_owner_from_user(self):
        payload = {
            'name': 'Charlie',
            'pet_type': Pet.PetType.DOG,
            'breed': 'Labrador',
            'age': '1 year',
            'photo_url': 'https://example.com/charlie.jpg',
            'description': 'Friendly and playful',
        }

        anonymous_response = self.client.post('/api/pets/', payload)
        self.assertEqual(
            anonymous_response.status_code,
            status.HTTP_401_UNAUTHORIZED,
        )

        user = get_user_model().objects.get(username='pet-owner')
        self.client.force_authenticate(user=user)
        response = self.client.post('/api/pets/', payload)

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        created_pet = Pet.objects.get(pk=response.data['id'])
        self.assertEqual(created_pet.owner, user)
        self.assertEqual(response.data['owner_name'], user.username)
