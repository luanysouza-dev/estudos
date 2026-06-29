let text = document.querySelector('.inp')
let botao = document.querySelector('.botao')
let lista = document.querySelector('.lista')


botao.addEventListener('click', () => {
    if (text.value.trim() == "") {
        return;
    }

    let li = document.createElement('li')
    let excluir = document.createElement('button')
    let feito = document.createElement('button')
    let lixo = document.createElement('button')
    let div = document.createElement('div')
    let span = document.createElement('span')

    feito.classList.add('buts')
    excluir.classList.add('buts')
    lixo.classList.add('buts')
    li.classList.add('tarefa')
    div.classList.add('opcoes')

    excluir.textContent = 'excluir'
    feito.textContent = 'feito'
    lixo.textContent = 'lixo'

    div.append(excluir, feito, lixo)
    span.textContent = text.value

    li.append(span, div)


    feito.addEventListener('click', () => {
        li.classList.add('feita')
        document.querySelector('.caixa2 .lista').append(li)
        
        excluir.remove()
        feito.remove()
        lixo.add()
        
    })

    excluir.addEventListener('click', () => {
        li.remove()
        excluir.remove()
        feito.remove()
        lixo.remove()
    })
    lixo.addEventListener('click', () => {
        li.remove()
        lixo.remove()
    })

    lista.append(li)
    text.value = ''


})