async function verificarUsuario() {
    try{
        const resposta = await fetch('http://127.0.0.1:3000/usuario', {
            credentials: 'include'
        })
    
        if(!resposta.ok){
            window.location.href = 'index.html';
            return
        }
    
        const dados = await resposta.json();
    
        const usuario = dados.usuario;
    
        if(usuario.tipo === 'admin'){
            document.querySelector('#areaAdmin').style.display = 'block';
        } else if(usuario.tipo === 'cliente'){
            document.querySelector('#areaCliente').style.display = 'block';
        }
    } catch (err) {
        console.log('Verifique tem um erro no seu codigo', err)
    }
}

verificarUsuario();