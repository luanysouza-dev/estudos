let produtos = [
    'Lucas',
    'Ana',
    'Pedro', 
    'Mariana',
    'João', 
    'Beatriz', 
    'paulo'
]

let ul = document.querySelector('ul')
let text = document.querySelector('.text')

produtos.forEach(produto => {
    let li = document.createElement('li')

    li.textContent = produto

    ul.append(li)


})

text.addEventListener('input', () => {
    ul.innerHTML = ''
    let filtro = produtos.filter(e => e.toLowerCase().includes(text.value.toLowerCase()))
    filtro.forEach(lista => {
        let li = document.createElement('li')

        li.textContent = lista

        ul.append(li)
    })
})