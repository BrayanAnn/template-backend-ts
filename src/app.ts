import 'dotenv/config';
import express from 'express';
import sequelize from './database';
import routes from './routes';


const app = express();


app.use(express.json());
app.use(routes);


const PORT = process.env.PORT || 3000;


sequelize.authenticate()
    .then(() => console.log('✅ Conectado ao banco'))
    .catch(err => console.error('❌ Erro ao conectar', err));


app.listen(PORT, () => console.log(`🔥 Server rodando na porta ${PORT}`));