from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import IPOViewSet
from .views import secure_view

router = DefaultRouter()
router.register(r'ipos', IPOViewSet)

urlpatterns = [
    path('', include(router.urls)),
    path('secure/', secure_view, name='secure'),
]
