export interface JwtPayload {

    sub: string;
    nome: string;
    email: string;
    perfil: 'ADMIN' | 'OPERADOR';
    iat: number;
    exp: number;

}