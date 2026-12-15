const fromLogin = document.querySelector('#formLogin');

if (fromLogin) {
    fromLogin.addEventListener('submit', async (event) => {
        event.preventDefault();

        const email = document.querySelector('#email').value;
        const senha = document.querySelector('#senha').value;

        const resposta = await fetch('http://127.0.0.1:3000/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            credentials: 'include',
            body: JSON.stringify({
                email,
                senha
            })
        });

        const dados = await resposta.json();
        console.log(dados);

        if (resposta.ok) {
            window.location.href = 'pagina.html'
        }
    });
}

/* 
admin
test1@gmail.com
'Content-Type': 'application/json'
127.0.0.1:3000
*/

// GET - VERIFICAR USUÁRIO
const verificar = document.querySelector('#usuarioLogado');

if (verificar) {
    async function verificarUsuarioa() {
        const resposta = await fetch('http://127.0.0.1:3000/usuario', {
            method: 'GET',
            credentials: 'include'
        });

        if (resposta.ok) {
            const dados = await resposta.json();
            verificar.textContent = dados.usuario.nome
        } else {
            window.location.href = 'index.html'
        };
    }
    verificarUsuarioa();
}

// POST - LOGOUT

const sairLog = document.querySelector('#sairLogout');

if (sairLog) {
    sairLog.addEventListener('click', async () => {
        const resposta = await fetch('http://127.0.0.1:3000/logout', {
            method: 'POST',
            credentials: 'include'
        });

        const dados = await resposta.json();
        console.log(dados);

        if (resposta.ok) {
            window.location.href = './index.html'
        }
    });
}