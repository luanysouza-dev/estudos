let email = document.querySelector("#email")
let senha = document.querySelector("#senha")
let botao = document.querySelector("#botao")

function validarEmail() {

    if (email.value === "" || !email.value.includes("@") ||
        !email.value.includes(".com")) {

        document.querySelector("#erroEmail").textContent = "Email inválido"

        return false

    }

    else {

        document.querySelector("#erroEmail").textContent = ""

        // retorna verdadeiro (certo)
        return true
    }
}

function validarSenha() {

    if (senha.value.length < 8) {

        document.querySelector("#erroSenha").textContent = "Senha precisa ter 8 caracteres"

        // retorna falso
        return false

    } else {

        document.querySelector("#erroSenha").textContent = ""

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
botao.addEventListener("mouseover", () => {

    // se email ou senha estiver errado
    if (!validarEmail() || !validarSenha()){


    }
    else {
    
        // salva email
        localStorage.setItem("email", email.value)

        // salva senha
        localStorage.setItem("senha", senha.value)
    }
})