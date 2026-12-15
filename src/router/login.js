import express from 'express';
import connect from '../database/connect.js';
import bcrypt from 'bcrypt';

const login = express.Router()

login.post('/login', async (req, res) => {
    const { email, senha } = req.body;

    const [usuario] = await connect.execute(
        'SELECT * FROM login WHERE email = ?',
        [email]
    );

    if (usuario.length === 0) {
        return res.status(404).json({
            mensagem: 'Email não existe'
        });
    };

    const senhaCorreta = await bcrypt.compare(
        senha,
        usuario[0].senha
    )

    if (!senhaCorreta) {
        return res.status(401).json({
            mensagem: 'Senha incorreta'
        });
    };

    req.session.usuario = {
        id: usuario[0].id,
        nome: usuario[0].nome,
        email: usuario[0].email,
        tipo: usuario[0].tipo
    };

    return res.status(200).json({
        mensagem: 'login feito com sucesso'
    });
});

login.get('/usuario', (req, res) => {
    if (!req.session.usuario) {
        return res.status(401).json({
            mensagem: 'Você não esta logado'
        });
    };

    return res.status(200).json({
        usuario: req.session.usuario
    });
});

login.post('/logout', (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            return res.status(500).json({
                mensagem: 'Erro ao sair do login'
            });
        };

        res.clearCookie('connect.sid');

        return res.status(200).json({
            mensagem: 'Logout realizado com sucesso'
        })
    });
});

export default login;