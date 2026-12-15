import session from 'express-session';
import MySQLStore from 'express-mysql-session';
import conexao from '../database/connect.js';

const MySQLSession = MySQLStore(session);

const sessionStore = new MySQLSession({}, conexao);

const configurarSessao = session({
    secret: process.env.SESSION_SECRET,
    store: sessionStore,
    resave: false,
    saveUninitialized: false,
    cookie: {
        maxAge: 1000 * 60 * 60
    }
});

export default configurarSessao;
