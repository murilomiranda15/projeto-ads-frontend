import { TestBed } from '@angular/core/testing';

import {
    provideHttpClient
} from '@angular/common/http';

import {
    HttpTestingController,
    provideHttpClientTesting
} from '@angular/common/http/testing';

import {
    describe,
    beforeEach,
    afterEach,
    it,
    expect
} from 'vitest';

import { UsuarioService } from './usuario';
import { Usuario, UsuarioRequest } from '../../models/usuario.model';
import { environment } from '../../../environments/environment';

describe('UsuarioService', () => {
    let service: UsuarioService;
    let httpMock: HttpTestingController;
    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                provideHttpClient(),
                provideHttpClientTesting()
            ]
        });
        service = TestBed.inject(UsuarioService);
        httpMock = TestBed.inject(
            HttpTestingController
        );
    });
    afterEach(() => {
        httpMock.verify();
    });

    it('deve cadastrar um usuário', () => {
        const request: UsuarioRequest = {
            nome: 'João',
            email: 'joao@exemplo.com',
            senha: 'Teste@123456',
            perfil: 'OPERADOR'
        };

        const resposta: Usuario = {

            id: 1,
            nome: request.nome,
            email: request.email,
            perfil: request.perfil,
            ativo: true

        };

        let resultado: Usuario | undefined;
        service.cadastrar(request).subscribe(
            dados => resultado = dados
        );
        const req = httpMock.expectOne(
            `${environment.apiUrl}/usuarios`
        );
        expect(req.request.method).toBe('POST');
        expect(req.request.body).toEqual(request);
        req.flush(resposta, {
            status: 201,
            statusText: 'Created'
        });
        expect(resultado).toEqual(resposta);
    });

    it('deve retornar conflito de e-mail', () => {
    const usuario: UsuarioRequest = {
        nome: 'João',
        email: 'joao@exemplo.com',
        senha: 'Teste@123456',
        perfil: 'OPERADOR'
    };
    let status = 0;
    service.cadastrar(usuario).subscribe({
        error: erro => {
            status = erro.status;
        }
    });
    const req = httpMock.expectOne(
        `${environment.apiUrl}/usuarios`
    );
    req.flush(
        { mensagem: 'E-mail já cadastrado' },
        {
            status: 409,
            statusText: 'Conflict'
        }
    );
    expect(status).toBe(409);
  });
});
