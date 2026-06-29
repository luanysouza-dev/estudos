// pega o campo de email no HTML
let email = document.querySelector("#email")

// pega o campo de senha no HTML
let senha = document.querySelector("#senha")

// pega o botão no HTML
let botao = document.querySelector("#botao")


// função para validar o email
function validarEmail() {

    // verifica se está vazio ou sem @
    if (email.value === "" || !email.value.includes("@") ||
        !email.value.includes(".com")) {

        // mostra mensagem de erro
        document.querySelector("#erroEmail").textContent = "Email inválido"

        // adiciona borda vermelha
        email.classList.add("erro")

        // remove borda verde
        email.classList.remove("certo")

        // retorna falso (errado)
        return false

    }

    else {

        // limpa a mensagem de erro
        document.querySelector("#erroEmail").textContent = ""

        // adiciona borda verde
        email.classList.add("certo")

        // remove borda vermelha
        email.classList.remove("erro")

        // retorna verdadeiro (certo)
        return true
    }
}


// função para validar senha
function validarSenha() {

    // verifica se a senha tem menos de 6 caracteres
    if (senha.value.length < 8) {

        // mostra mensagem de erro
        document.querySelector("#erroSenha").textContent = "Senha precisa ter 8 caracteres"

        // adiciona borda vermelha
        senha.classList.add("erro")

        // remove borda verde
        senha.classList.remove("certo")

        // retorna falso
        return false

    } else {

        // limpa a mensagem de erro
        document.querySelector("#erroSenha").textContent = ""

        // adiciona borda verde
        senha.classList.add("certo")

        // remove borda vermelha
        senha.classList.remove("erro")

        // retorna verdadeiro
        return true
    }
}


// evento input → executa enquanto digita
email.addEventListener("input", validarEmail)
senha.addEventListener("input", validarSenha)


// evento blur → executa quando sai do campo
email.addEventListener("blur", validarEmail)
senha.addEventListener("blur", validarSenha)



// evento mouseover → executa quando passa o mouse no botão
botao.addEventListener("click", () => {

    // se email ou senha estiver errado
    if (!validarEmail() || !validarSenha()) {

        // mostra alerta
        mensagem.style.display = "block"
        mensagem.textContent = "⚠ verificação invalida!"
        mensagem.classList.add("erro-msg")
        mensagem.classList.remove("sucesso-msg")


    }
    else {
        mensagem.style.display = "block"
        mensagem.textContent = "✔ verificação valida!"
        mensagem.classList.add("sucesso-msg")
        mensagem.classList.remove("erro-msg")
        

        // salva email
        localStorage.setItem("email", email.value)

        // salva senha
        localStorage.setItem("senha", senha.value)
    }
})