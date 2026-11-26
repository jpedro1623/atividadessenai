import { DataTypes } from "sequelize";
import conexao from "../config/database.js";

const Cliente = conexao.define ('Cliente',
    {
        id: {
            type: DataTypes.INTEGER,

            unique: true,

            allowNull: false,

            primaryKey: true,

            autoIncrement: true

        },

        nome: {
            type: DataTypes.STRING,

            allowNull: false,



        },
        email: {
            type: DataTypes.STRING,

            allowNull: false,

            unique: true
        },
        telefone: {
            type: DataTypes.STRING,

            allowNull: false

        },
        cpf: {
            type: DataTypes.STRING,

            allowNull: false,

            unique: true
        }
    }
 );

 export default Cliente;