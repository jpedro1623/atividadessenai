import express from 'express';

import {adicionar} from '../controllers/clienteController.js';
import {listar} from '../controllers/clienteController.js';
import {buscarPorId} from '../controllers/clienteController.js';
import {atualizar} from '../controllers/clienteController.js';
import {excluir} from '../controllers/clienteController.js';

const rotas = express.Router();

rotas.post('/add', adicionar);
rotas.get('/list', listar);
rotas.get('/buscarId', buscarPorId);
rotas.put('/atualizar', atualizar);
rotas.delete('/excluir', excluir);

export default rotas;


