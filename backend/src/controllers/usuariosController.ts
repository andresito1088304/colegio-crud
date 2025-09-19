import { Request, Response } from 'express';
import * as Usuario from '../models/Usuario';

export const obtenerUsuarios = (req: Request, res: Response) => {
    Usuario.getUsuarios((err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
};

export const agregarUsuario = (req: Request, res: Response) => {
    const user = req.body;
    Usuario.crearUsuario(user, (err, results) => {
        if (err) return res.status(500).json(err);
        res.json({ message: 'Usuario creado', id: results?.insertId });
    });
};

export const editarUsuario = (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const user = req.body;
    Usuario.actualizarUsuario(id, user, (err) => {
        if (err) return res.status(500).json(err);
        res.json({ message: 'Usuario actualizado' });
    });
};

export const borrarUsuario = (req: Request, res: Response) => {
    const id = Number(req.params.id);
    Usuario.eliminarUsuario(id, (err) => {
        if (err) return res.status(500).json(err);
        res.json({ message: 'Usuario eliminado' });
    });
};
