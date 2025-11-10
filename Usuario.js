
// Importar la conexion a la base de datos
const sequelize = require("./config");
// Importar DataTypes de Sequelize
const { DataTypes } = require ('sequelize');
// Definir el modelo de Usuario
const Usuario = sequelize.define ('Usuario',{
 nombre: {
    type: DataTypes.STRING(50),
    allowNull: false,
    unique: true,
    },
  });
module.exports = Usuario;
