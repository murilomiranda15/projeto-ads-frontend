import {
    Component,
    computed,
    inject,
    OnInit,
    signal
} from '@angular/core';

import {
    CurrencyPipe,
    DecimalPipe
} from '@angular/common';


import {
    Dashboard as DashboardDados
} from '../../models/dashboard.model';
import { DashboardService } from '../../core/services/dashboard';

@Component({
    selector: 'app-dashboard',
    imports: [CurrencyPipe, DecimalPipe],
    templateUrl: './dashboard.html',
    styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {

    private service = inject(DashboardService);
    private hoje = new Date();
    ano = signal(this.hoje.getFullYear());
    mes = signal(this.hoje.getMonth() + 1);
    erro = signal('');

    carregando = signal(false);

    dados = signal<DashboardDados>({

        totalReceitas: 0,
        totalDespesas: 0,
        saldo: 0

    });

    meses = [

        'Janeiro', 'Fevereiro', 'Março',
        'Abril', 'Maio', 'Junho',
        'Julho', 'Agosto', 'Setembro',
        'Outubro', 'Novembro', 'Dezembro'

    ];

    anos = Array.from(

        { length: 6 },

        (_, i) => this.hoje.getFullYear() - 4 + i

    );

    comprometimento = computed(() => {

        const dados = this.dados();

        if (dados.totalReceitas === 0) {

            return null;

        }

        return dados.totalDespesas /
            dados.totalReceitas * 100;

    });

    percentualBarra = computed(() => {

        return Math.min(

            this.comprometimento() ?? 0,

            100

        );

    });

    ngOnInit(): void {

        this.carregar();

    }

    carregar(): void {

        this.carregando.set(true);
        this.erro.set('');

        this.service.resumir(
            this.ano(),
            this.mes()
        ).subscribe({

            next: dados => {

                this.dados.set(dados);
                this.carregando.set(false);

            },

            error: () => {

                this.erro.set(
                    'Erro ao carregar o Dashboard.'
                );

                this.carregando.set(false);

            }

        });

    }

}
