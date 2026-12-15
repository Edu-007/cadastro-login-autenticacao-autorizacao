import connect from '../database/connect.js';
import express from 'express';
import bcrypt from 'bcrypt';

const router = express.Router();

router.post('/user', async (req, res) => {
    try{
        const { nome, email, senha } = req.body;
    
        const senhaHash = await bcrypt.hash(senha, 10);
    
        const [resultado] = await connect.execute(
            'INSERT INTO login (nome, email, senha) VALUES (?, ?, ?)',
            [nome, email, senhaHash]
        );
    } catch (err) {
        console.log('tem um erro quebrando o codigo', err)
    }

    res.status(201).json({
        mensagem: 'Cadastro com sucesso',
        id: resultado.insertId
    });
});

router.get('/users', async (req, res) => {
    const [ all ] = await connect.execute(
        'SELECT * FROM login'
    );

    res.status(200).json({
        usuarios: all
    });
});

router.get('/user/:id', async (req, res) => {
    const id = Number(req.params.id)

    const [ found ] = await connect.execute(
        'SELECT * FROM login WHERE id = ?',
        [id]
    )

    if(found.length === 0 ){
        res.status(404).json({
            mensagem: 'Esse usuario não existe'
        })
    } else {
        res.status(200).json({
            encontrado: found
        })
    }

})

router.put('/user/:id', async (req, res) => {
    const id = Number(req.params.id);
    const {nome, email, senha} = req.body;

    const [ atul ] = await connect.execute(
        'UPDATE login SET nome = ?, email = ?, senha = ? WHERE id =?',
        [nome, email, senha , id]
    )

    res.status(200).json({ mensagem: 'Usuário atualizado com sucesso' });
})

router.delete('/user/:id', async (req, res) => {
    const id = Number(req.params.id)

    const [ dell ] = await connect.execute(
        'DELETE FROM login WHERE id = ?',
        [id]
    )

    res.status(200).json({deletado: 'Deletado com sucesso!'})
})

export default router;