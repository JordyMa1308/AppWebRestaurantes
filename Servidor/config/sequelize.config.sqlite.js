const { Sequelize } = require("sequelize");

// Configuración temporal usando SQLite (no requiere instalación de MySQL)
const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: './database.sqlite', // Archivo de base de datos SQLite
    logging: console.log // Para ver las consultas SQL en consola
});

// Test de conexión
sequelize.authenticate()
    .then(() => {
        console.log('Conexión a la base de datos SQLite establecida correctamente.');
    })
    .catch(err => {
        console.error('No se pudo conectar a la base de datos:', err);
    });

module.exports = sequelize;
