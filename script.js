
const formulario = document.getElementById("formCadastro");
const mensagem = document.getElementById("mensagem");
const listaUsuarios = document.getElementById("listaUsuarios");

let usuarios = [];

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    // Capturando os valores dos campos
    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const telefone = document.getElementById("telefone").value.trim();
    const senha = document.getElementById("senha").value;

    // Validando os campos
    if (!nome || !email || !telefone || !senha) {
        mensagem.style.color = "red";
        mensagem.textContent = "Preencha todos os campos!";
        return;
    }

    // Validando o e-mail
    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailValido.test(email)) {
        mensagem.style.color = "red";
        mensagem.textContent = "Digite um e-mail válido!";
        return;
    }

    // Validando a senha
    if (senha.length < 6) {
        mensagem.style.color = "red";
        mensagem.textContent = "A senha deve ter pelo menos 6 caracteres!";
        return;
    }

    // Verificando se o e-mail já existe
    const emailExiste = usuarios.some(function(usuario) {
        return usuario.email === email;
    });

    if (emailExiste) {
        mensagem.style.color = "red";
        mensagem.textContent = "Este e-mail já está cadastrado!";
        return;
    }

    // Criando um novo usuário
    const novoUsuario = {
        nome: nome,
        email: email,
        telefone: telefone
    };

    usuarios.push(novoUsuario);

    // Atualizando a lista de usuários
    atualizarLista();

    // Exibindo mensagem de sucesso
    mensagem.style.color = "green";
    mensagem.textContent = "Cadastro realizado com sucesso!";

    // Limpando o formulário
    formulario.reset();
});

// Função para atualizar a lista
function atualizarLista() {
    listaUsuarios.innerHTML = "";

    usuarios.forEach(function(usuario) {
        const item = document.createElement("li");

        item.textContent = usuario.nome + " - " + usuario.email;

        listaUsuarios.appendChild(item);
    });
}
