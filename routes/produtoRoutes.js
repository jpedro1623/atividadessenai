import express from 'express';

import { adicionar } from '../controllers/produtoController.js';
import { listar } from '../controllers/produtoController.js';
import { buscarPorId } from '../controllers/produtoController.js';

const rotas = express.Router();

rotas.post('/add', adicionar);
rotas.get('/listar', listar);
rotas.get('/:id', buscarPorId);

export default rotas;