import 'dotenv/config';
import router from './router/rou.js';
import login from './router/login.js';
import auth from './router/autorizacao.js'
import configurarSessao from './config/session.js';
import express from 'express';
import cors from 'cors';

const app = express();

app.use(express.json());

app.use(cors({
    origin: 'http://127.0.0.1:5500',
    credentials: true
}));

app.use(configurarSessao);

app.use('/', router);
app.use('/', login);
app.use('/', auth)

app.listen(process.env.PORT, () => {
    console.log(`Servidor rodando na porta ${process.env.PORT}`);
});
