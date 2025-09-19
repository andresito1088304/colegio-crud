import { Router } from 'express';
import { obtenerUsuarios, agregarUsuario, editarUsuario, borrarUsuario } from '../controllers/usuariosController';

const router = Router();

router.get('/', obtenerUsuarios);
router.post('/', agregarUsuario);
router.put('/:id', editarUsuario);
router.delete('/:id', borrarUsuario);

export default router;
