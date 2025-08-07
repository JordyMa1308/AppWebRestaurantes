const express = require('express')
const cors = require('cors');
const app = express();
const port = 8000;

const sequelize = require('./Servidor/config/sequelize.config.sqlite.js'); 
const seed = require('./Servidor/data/seed.js');

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const allRestauranteRoutes = require('./Servidor/routes/restaurante.routes');
const allTipoComidaRoutes = require('./Servidor/routes/tipoComida.routes');
const allMenuRoutes = require('./Servidor/routes/menu.routes');
const allUsuarioRoutes = require('./Servidor/routes/user.routes');

allRestauranteRoutes(app);
allTipoComidaRoutes(app); 
allMenuRoutes(app); 
allUsuarioRoutes(app); 

// Espera a que la base esté sincronizada y luego ejecuta el seed y levanta el servidor
sequelize.sync({ force: true }).then(async () => {
  console.log("Base de datos sincronizada");
  await seed();
  app.listen(port, () => {
    console.log("Server corriendo en el puerto: ", port);
  });
}).catch((error) => {
  console.error("Error al sincronizar la base de datos", error);
});