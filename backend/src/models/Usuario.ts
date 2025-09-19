import { db } from '../db';
import mysql from 'mysql2';

export interface Usuario {
    id?: number;
    nombre: string;
    apellido: string;
    email: string;
    grado?: string;
}

export const getUsuarios = (callback: (err: mysql.QueryError | null, results?: any[]) => void) => {
    db.query('SELECT * FROM usuarios', (err, results) => {
        if (err) return callback(err);
        callback(null, results as any[]);
    });
};

export const crearUsuario = (usuario: Usuario, callback: (err: mysql.QueryError | null, results?: any) => void) => {
    db.query('INSERT INTO usuarios SET ?', usuario, (err, results) => {
        if (err) return callback(err);
        callback(null, results);
    });
};

export const actualizarUsuario = (id: number, usuario: Usuario, callback: (err: mysql.QueryError | null, results?: any) => void) => {
    db.query('UPDATE usuarios SET ? WHERE id = ?', [usuario, id], (err, results) => {
        if (err) return callback(err);
        callback(null, results);
    });
};

export const eliminarUsuario = (id: number, callback: (err: mysql.QueryError | null, results?: any) => void) => {
    db.query('DELETE FROM usuarios WHERE id = ?', [id], (err, results) => {
        if (err) return callback(err);
        callback(null, results);
    });
};
