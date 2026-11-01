"""
Configuração Principal de URLs do Projeto SUAP IFPB.
"""
from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include('apps.academico.urls')),
]
