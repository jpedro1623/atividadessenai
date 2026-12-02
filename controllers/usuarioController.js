import Usuario from '../models/Usuario.js';

export const adicionar = async (req, res) => {
    try{
        const {nome, email, idade} = req.body;

        const usuario = await Usuario.create({
            nome, email, idade
        });

        res.status(201).json(usuario);
    }catch(erro){
        res.status(500).json({
            message: 'Erro ao cadastrar usuario',
            erro: erro.message
        });

    }
};

export const listar = async (req, res) => {
    try{
        const usuarios = await Usuario.findAll();
        res.json(usuarios);

    }catch(erro){
        res.status(500).json({
            mensagem: 'Erro ao listar usuarios'
        });
    }
};

