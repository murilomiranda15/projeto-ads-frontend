import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Usuario, UsuarioRequest } from '../../models/usuario.model';

@Injectable({
    providedIn: 'root'
})
export class UsuarioService {

    private http = inject(HttpClient);
    private url = `${environment.apiUrl}/usuarios`;

    listar() {
        return this.http.get<Usuario[]>(this.url);
    }

    buscarPorId(id: number) {
        return this.http.get<Usuario>(
            `${this.url}/${id}`
        );
    }

    cadastrar(usuario: UsuarioRequest) {
        return this.http.post<Usuario>(
            this.url,
            usuario
        );
    }

    atualizar(id: number, usuario: UsuarioRequest) {
        return this.http.put<Usuario>(
            `${this.url}/${id}`,
            usuario
        );
    }

    alterarSituacao(id: number, ativo: boolean) {
        return this.http.patch<Usuario>(
            `${this.url}/${id}/situacao`,
            { ativo }
        );
    }
}
