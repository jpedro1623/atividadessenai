import { DataTypes, INET, INTEGER } from "sequelize";
import conexao from "../config/database.js";
import e from "express";

const Produto = conexao.define('Produto', {

    id: {
        type: DataTypes.INTEGER,
        unique: true,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false
    },
    nome: {
        type: DataTypes.STRING,
        allowNull: false,

    }, 
    descricao:{
        type:DataTypes.STRING,
      
    },
    preco:{
        type: DataTypes.DECIMAL,
        allowNull: false
    },
    quantidade:{
        type: DataTypes.INTEGER,
        allowNull: false
    }
});

export default Produto;