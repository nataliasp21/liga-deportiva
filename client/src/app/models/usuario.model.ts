export interface Usuario {
    usuario: string;
    tipo: 'admin' | 'normal' | 'capitan' | 'arbitro';
    equipo?: string;
}
