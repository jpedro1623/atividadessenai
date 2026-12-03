import Produto from "../models/Produto.js";

export const adicionar = async(req, res) => {
    try{
        const {id, nome, descricao, preco, quantidade} = req.body;

        const produto = await Produto.create({
            id, nome, descricao, preco, quantidade
        });

        res.status(201).json(produto)
    }catch(erro){
        res.status(500).json({
            message: 'Erro ao cadastrar produto',
            erro: erro.message
        });
    }
};
export const listar = async(req, res) => {
    try{
        const produtos = await Produto.findAll();

        return res.status(200).json(produtos);
    }catch(erro){
        res.status(500).json({
            message: 'Erro ao listar produto',
            erro: erro.message
        });
    }
};
export const buscarPorId = async(req, res) => {
    try{
        const {id} = req.params;
        const produto = await produto.findByPk(id);

        if(!produto){
            res.status(404).json({
                message: 'Produto nao encontrado'
            });
        }
        return res.status(200).json(produto);
    }catch(erro){
        res.status(500).json({
            erro: 'Erro ao buscar produto',
            erro: erro.message
        });

    }
};