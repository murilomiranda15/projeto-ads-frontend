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
import { DashboardService } from '../../core/services/dashboard';
import { environment } from '../../../environments/environment';

describe('DashboardService', () => {
    let service: DashboardService;
    let httpMock: HttpTestingController;
    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                provideHttpClient(),
                provideHttpClientTesting()
            ]
        });
        service = TestBed.inject(DashboardService);
        httpMock = TestBed.inject(
            HttpTestingController
        );
    });
    afterEach(() => {
        httpMock.verify();
    });

    it('deve consultar o resumo financeiro', () => {
        // Arrange
        const resposta = {
            totalReceitas: 5000,
            totalDespesas: 1500,
            saldo: 3500
        };
        let resultado: unknown;
        // Act
        service.resumir(2026, 12).subscribe(
            dados => resultado = dados
        );
        const req = httpMock.expectOne(
            requisicao =>
                requisicao.url ===
                    `${environment.apiUrl}/dashboard` &&
                requisicao.params.get('ano') === '2026' &&
                requisicao.params.get('mes') === '12'
        );
        expect(req.request.method).toBe('GET');
        req.flush(resposta);
        // Assert
        expect(resultado).toEqual(resposta);
    });
});
