import express from 'express';

const auth = express.Router();

//Adiministrador

function verificarAdmin(req, res, next){
    if(!req.session.usuario){
        return res.status(401).json({
            mensagem: 'Você precisa estar logado'
        });
    };

    if(req.session.usuario.tipo !== 'admin'){
        return res.status(403).json({
            mensagem: 'Acesso permitido somente para administradores'
        });
    };

    next();
}

auth.get('/admin', verificarAdmin, (req, res) => {
    res.json({
        mensagem: 'Seja Bem-vindo ADM'
    })
})

//Cliente

function verificarCliente(req, res, next){
    if(!req.session.usuario){
        return res.status(401).json({
            mensagem: 'Você precisa estar logado'
        });
    };

    if(req.session.usuario.tipo !== 'Cliente'){
        return res.status(403).json({
            mensagem: 'Acesso permitido somente para cliente'
        });
    };

    next();
};

auth.get('/cliente', verificarCliente, (req, res) => {
    res.json({
        mensagem: 'Seja Bem-vindo Cliente'
    });
});

//Verificar session

function verificarLogin(req, res, next){
    if(!req.session.usuario){
        return res.status(401).json({
            mensagem: 'Você precisa estar logado'
        });
    };

    next();
}

auth.get('/perfil', verificarLogin, (req, res) => {
    res.json({
        mensagem: 'Seja Bem-vindo ao seu Perfil'
    })
})

export default auth;