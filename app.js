// Traigo mi dependencia de express del modelo de servidor
const express = require('express');
// Traigo morgan para ver las peticiones por consola y me arranca el servidor
const morgan = require('morgan')
// Traeme mi conexion a la base de datos sequelize
const sequelize = require('./config');
// Traeme mi modelo de usuario
const Usuario = require('./Usuario');
// Inicializo express
const app = express();
// Mi servidor express entienda el modelo json y morgan
app.use(express.json());
app.use(morgan("dev"));
// Rutas
// Post crear un usuario

 app.post('/usuarionuevo', async (req,res) => {
   try{
   const nombre = await Usuario.create(req.body);
   res.status(201).json(nombre);
   }catch({err}){
     res.status(401).json( {err: err.message});
   }
 }
 );

 // GET traer todos los usuarios
app.get("/traertodos", async (req,res) => {
  const todos = await Usuario.findAll();
   res.json(todos)});

// // PUT  modificar un usuario pasando su id por parametro

 app.put("/modificar/:id", async (req,res) => {
   const {id} = req.params; // Traigo el id por parametro
   const {nombre} = req.body; // Traigo el nuevo nombre por body
   try{ 
     const usuario = await Usuario.findByPk(id);
     usuario.nombre = nombre; // Aqui hace la modificacion
     await usuario.save(); // Aqui guarda los cambios en la base de datos
     res.json(usuario);
   }
     catch({err}){
     res.status(401).json( {err: err.message});
   }
 });
// //

// DELETE eliminar un usuario pasando su id por parametro
app.delete("/eliminar/:id", async (req,res) => {
  const {id} = req.params; // Traigo el id por parametro
  try{
    const usuario = await Usuario.findByPk(id); // Busca el usuario por su id
    await usuario.destroy(); // Aqui elimina el usuario
    res.json({mensaje: "Usuario eliminado"});
  } catch({err}){
    res.status(401).json( {err: err.message});
  }
});

// Conectamos a la base de datos y arrancamos el servidor
sequelize.sync({ force: false }).then(() => {
  app.listen(3001, () => {
    console.log('Listening at 3001') // eslint-disable-line no-console
  })
})