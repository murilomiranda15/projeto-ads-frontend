import { Injectable } from '@angular/core';

import {
    HttpErrorResponse
} from '@angular/common/http';

@Injectable({
    providedIn: 'root'
})
export class ApiErrorService {

    mensagem(erro: HttpErrorResponse): string {
        switch (erro.status) {
            case 0:
                return 'Servidor indisponível.';
            case 400:
                return erro.error?.mensagem ??
                    'Verifique os dados informados.';
            case 401:
                return 'Autenticação inválida ou expirada.';
            case 403:
                return 'Você não possui permissão.';
            case 404:
                return 'Registro não encontrado.';
            case 409:
                return erro.error?.mensagem ??
                    'Já existe um registro com esses dados.';
            case 500:
                return 'Erro interno do servidor.';
            default:
                return 'Não foi possível concluir a operação.';
        }
    }
}
