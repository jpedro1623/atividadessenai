import express from 'express';

import {
    adicionar,
    listar

} from '../controllers/usuarioController.js';

const rotas = express.Router();

rotas.post('/add', adicionar);
rotas.get('/listar', listar);

export default rotas;