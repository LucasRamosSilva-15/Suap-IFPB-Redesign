"""
Paginação Segura - Salvaguarda CIS Controls IG1 (Mitigação de DoS)
Evita que requisições GET retornem volumes irrestritos de registros da base de dados,
estabelecendo limites estritos por página.
"""
from rest_framework.pagination import PageNumberPagination
from rest_framework.response import Response


class StandardResultsSetPagination(PageNumberPagination):
    """
    Paginação padrão com limite máximo para proteção de memória e CPU.
    """
    page_size = 20
    page_size_query_param = 'limit'
    max_page_size = 100

    def get_paginated_response(self, data):
        return Response({
            'count': self.page.paginator.count,
            'total_pages': self.page.paginator.num_pages,
            'current_page': self.page.number,
            'next': self.get_next_link(),
            'previous': self.get_previous_link(),
            'results': data
        })

