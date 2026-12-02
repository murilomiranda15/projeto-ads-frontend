import {
    Component,
    inject,
    OnInit,
    signal
} from '@angular/core';

import {
    FormBuilder,
    ReactiveFormsModule,
    Validators
} from '@angular/forms';

import {
    ActivatedRoute,
    Router,
    RouterLink
} from '@angular/router';


import {
    Perfil,
    UsuarioRequest
} from '../../../models/usuario.model';
import { UsuarioService } from '../../../core/services/usuario';
import { ApiErrorService } from '../../../core/services/api-error';

@Component({
    selector: 'app-usuario-form',
    imports: [ReactiveFormsModule, RouterLink],
    templateUrl: './usuario-form.html',
    styleUrl: './usuario-form.css'
})
export class UsuarioForm implements OnInit {

    private fb = inject(FormBuilder);
    private service = inject(UsuarioService);
    private route = inject(ActivatedRoute);
    private router = inject(Router);
    private apiError = inject(ApiErrorService);

    id = signal<number | null>(null);

    erro = signal('');

    salvando = signal(false);

    carregando = signal(false);

    form = this.fb.nonNullable.group({

        nome: ['', [
            Validators.required,
            Validators.maxLength(150)
        ]],

        email: ['', [
            Validators.required,
            Validators.email,
            Validators.maxLength(150)
        ]],

        senha: ['', [
            Validators.minLength(8)
        ]],

        perfil: [
            'OPERADOR' as Perfil,
            Validators.required
        ]

    });

    ngOnInit(): void {

        const parametro = this.route.snapshot.paramMap.get('id');

        if (parametro !== null) {
            const id = Number(parametro);
            if (!Number.isSafeInteger(id) || id <= 0) {
                this.router.navigate(['/usuarios']);
                return;
            }

            this.id.set(id);
            this.carregarUsuario(id);

        } else {
            this.form.controls.senha.addValidators(
                Validators.required
            );

            this.form.controls.senha
                .updateValueAndValidity();
        }
    }

    carregarUsuario(id: number): void {
        this.carregando.set(true);
        this.service.buscarPorId(id).subscribe({
            next: usuario => {
                this.form.patchValue({
                    nome: usuario.nome,
                    email: usuario.email,
                    perfil: usuario.perfil
                });
                this.carregando.set(false);
            },
            error: () => {
                this.erro.set(
                    'Usuário não encontrado.'
                );
                this.carregando.set(false);
                this.form.disable();
            }
        });
    }

    salvar(): void {
        if (this.form.invalid ||
            this.form.disabled ||
            this.salvando() ||
            this.carregando()) {

            this.form.markAllAsTouched();
            return;
        }

        const dados = this.form.getRawValue();
        const request: UsuarioRequest = {
            nome: dados.nome.trim(),
            email: dados.email.trim(),
            perfil: dados.perfil
        };

        if (dados.senha !== '') {
            request.senha = dados.senha;
        }

        const id = this.id();
        const operacao = id === null
            ? this.service.cadastrar(request)
            : this.service.atualizar(id, request);
        this.salvando.set(true);
        this.erro.set('');
        operacao.subscribe({
            next: () => {
                this.salvando.set(false);
                this.router.navigate(['/usuarios']);
            },
            error: erro => {
                this.erro.set(
                        this.apiError.mensagem(erro)
                    );

                this.salvando.set(false);
            }
        });
    }
}
