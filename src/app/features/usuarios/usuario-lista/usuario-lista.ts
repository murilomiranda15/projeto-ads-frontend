import {
    Component,
    computed,
    inject,
    OnInit,
    signal
} from '@angular/core';

import { RouterLink } from '@angular/router';
import { Usuario } from '../../../models/usuario.model';
import { UsuarioService } from '../../../core/services/usuario';

@Component({
    selector: 'app-usuario-lista',
    imports: [RouterLink],
    templateUrl: './usuario-lista.html',
    styleUrl: './usuario-lista.css'
})
export class UsuarioLista implements OnInit {

    private service = inject(UsuarioService);

    usuarios = signal<Usuario[]>([]);

    filtro = signal('');

    erro = signal('');

    carregando = signal(false);

    usuariosFiltrados = computed(() => {

        const termo = this.filtro()
            .trim()
            .toLowerCase();

        return this.usuarios().filter(usuario =>

            usuario.nome.toLowerCase().includes(termo) ||
            usuario.email.toLowerCase().includes(termo)

        );

    });

    ngOnInit(): void {
        this.carregar();
    }

    carregar(): void {
        this.carregando.set(true);
        this.erro.set('');
        this.service.listar().subscribe({
            next: dados => {
                this.usuarios.set(dados);
                this.carregando.set(false);
            },
            error: () => {
                this.erro.set(
                    'Erro ao carregar os usuários.'
                );
                this.carregando.set(false);
            }
        });
    }

    alterarSituacao(usuario: Usuario): void {
        const ativo = !usuario.ativo;
        if (!confirm('Confirma a alteração da situação?')) {
            return;
        }

        this.erro.set('');
        this.service.alterarSituacao(
            usuario.id,
            ativo
        ).subscribe({
            next: atualizado => {
                this.usuarios.update(lista =>
                    lista.map(item =>
                        item.id === atualizado.id
                            ? atualizado
                            : item
                    )
                );
            },
            error: () => {
                this.erro.set(
                    'Erro ao alterar a situação.'
                );
            }
        });
    }
}
