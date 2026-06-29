let email = document.querySelector('.email')
let senha = document.querySelector('.senha')
let botao = document.querySelector('.botao')




function verificar(email, senha) {
    email = email.trim()
    senha = senha.trim()// senha " "123 => senha

    //verificar se o email e senha são maiores que X caracteres
    if (email.length == 0 || senha.length == 0) {
        alert('email ou senha nulos');
        return
    }
    //verificar se o email ou senha contem espacos
    else if (!email.includes('@') || !email.includes('.com')) {
        alert('email invalido')
        return
    }
    else if (senha.value.length < 8) {

        // mostra mensagem de erro
        document.querySelector("#erroSenha").textContent = "Senha precisa ter 8 caracteres"

        // adiciona borda vermelha
        senha.classList.add("erro")

        // remove borda verde
        senha.classList.remove("certo")

        // retorna falso
        return false
    }
    else{

    }
}
email.addEventListener("input", validarEmail)
senha.addEventListener("input", validarSenha)


// evento blur → executa quando sai do campo
email.addEventListener("blur", validarEmail)
senha.addEventListener("blur", validarSenha)



// evento mouseover → executa quando passa o mouse no botão
botao.addEventListener("mouseover", () => {

    // se email ou senha estiver errado
    if (!verificar()) {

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
