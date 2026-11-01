"""
Camada de Serviços de Aplicação (Use Cases) do SUAP IFPB.
"""
from apps.academico.services.auth_service import AuthService
from apps.academico.services.boletim_service import BoletimService
from apps.academico.services.requerimento_service import RequerimentoService

__all__ = ["AuthService", "BoletimService", "RequerimentoService"]

