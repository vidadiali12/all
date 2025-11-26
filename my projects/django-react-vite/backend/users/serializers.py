from rest_framework import serializers
from .models import *
from django.contrib.auth import get_user_model
User = get_user_model()


class LoginSerializer(serializers.Serializer):
    email = serializers.EmailField()
    password = serializers.CharField()

    # def to_representation(self, instance):
    #     ret = super().to_representation(instance)
    #     ret.pop('password', )

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ('id', 'email')  

class RegisterSerializer(serializers.ModelSerializer):
    birthDay = serializers.DateField(format='%Y-%m-%d', input_formats=['%Y-%m-%d'], required=False, allow_null=True)
    class Meta:
        model = User
        fields = ('id', 'email', 'password', 'username', 'birthDay')
        extra_kwargs = {'password': {'write_only': True}} 

    def create(self, validated_data):
        user = User.objects.create_user(**validated_data)
        return user