export type Perfil = 'ADMIN' | 'OPERADOR';

export interface Usuario {

    id: number;
    nome: string;
    email: string;
    perfil: Perfil;
    ativo: boolean;

}

export interface UsuarioRequest {

    nome: string;
    email: string;
    senha?: string;
    perfil: Perfil;

}