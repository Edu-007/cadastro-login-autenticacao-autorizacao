const nome = document.querySelector('#nome');
const email = document.querySelector('#email');
const senha = document.querySelector('#senha');
const enviar = document.querySelector('#enviar');

enviar.addEventListener('click', async () => {
    try{
        if(
            nome.value.trim() === '' ||
            email.value.trim() === '' ||
            senha.value.trim() === ''
        ){
            alert('Preencha os cantos vazios')
            return
        }
    
        const dados = {
            nome: nome.value,
            email: email.value,
            senha: senha.value
        }
    
        const resposta  = await fetch('http://localhost:3000/user', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(dados)
        });
        const resul = await resposta.json();
        
        console.log(resul)
        
        alert('Cadastro com sucesso!')
    } catch (err) {
        console.log('esta tendo algum erro nesse codigo', err)
    }
})

const olho = document.querySelector('#olho');

olho.addEventListener('click', () => {
    if( senha.type === 'password'){
        senha.type = 'text';
    } else {
        senha.type = 'password'
    };
})

if(resposta.ok){
    window.location.href = 'index.html';
}