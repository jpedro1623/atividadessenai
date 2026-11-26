import Cliente from "../models/Cliente.js";

export const adicionar = async (req, res) => {
    try{
        const {id, nome, email, telefone, cpf} = req.body;

        const cliente = await Cliente.create({
            id, nome, email, telefone, cpf
        });

        res.status(201).json(cliente);
    }catch(erro){
        res.status(500).json({
            message: 'Erro ao cadastrar cliente',
            erro: erro.message
        });
    }

};

export const listar = async(req, res) => {
    try{

        const clientes = await Cliente.findAll();

        return res.status(200).json(clientes);
    }catch(erro){
        res.status(500).json({
            message: 'Erro ao listar clientes',
            erro: erro.message
        });
    }
};

export const buscarPorId = async(req, res) => {
    try{
        const {id} = req.params;
        const cliente = await Cliente.findByPk(id);

        if(!cliente){
                res.status(404).json({
                message: 'Cliente nao encontrado'
            });
        }

        return res.status(200).json(cliente);
    }catch(erro) {
            res.status(500).json({ erro: 'Erro ao buscar cliente',
            erro: erro.message
        });
    }
};

export const atualizar = async(req, res) => {
    try {
      const { id } = req.params;
      const { nome, email, telefone } = req.body;

      const [linhasAlteradas] = await Cliente.update(
        { nome, email, telefone, cpf } = req.body
      );

      if (linhasAlteradas === 0) {
        res.status(404).json({ message: 'Cliente nao encontrado ou nenhum dado alterado.' });
      }

      const clienteAtualizado = await Cliente.findByPk(id);
      return res.status(200).json(clienteAtualizado);
    } catch (erro) {
    res.status(400).json({ message: 'Erro ao atualizar cliente', erro: error.message });
    }
  };

export const excluir = async(req, res) => {
    try {
      const { id } = req.params;

      const linhasRemovidas = await Cliente.destroy({
        where: { id }
      });

      if (linhasRemovidas === 0) {
        res.status(404).json({ message: 'Cliente não encontrado.' });
      }

    res.status(204).send();
    } catch (erro) {
    res.status(500).json({ message: 'Erro ao excluir cliente', erro: error.message });
    }
  };
