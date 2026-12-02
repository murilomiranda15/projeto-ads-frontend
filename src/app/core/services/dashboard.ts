import { inject, Injectable } from '@angular/core';

import {
    HttpClient,
    HttpParams
} from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Dashboard } from '../../models/dashboard.model';


@Injectable({
    providedIn: 'root'
})
export class DashboardService {
    private http = inject(HttpClient);
    private url = `${environment.apiUrl}/dashboard`;
    resumir(ano: number, mes: number) {
        const params = new HttpParams()
            .set('ano', ano)
            .set('mes', mes);
        return this.http.get<Dashboard>(
            this.url,
            { params }
        );
    }
}
