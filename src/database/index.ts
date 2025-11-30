import Sequelize from "sequelize";
import dbConfig from "../../config/database.js";

// Importar models
import User from "../models/User.js";

const connection = new Sequelize(dbConfig);

// Inicializar models
User.init(connection);

export default connection;