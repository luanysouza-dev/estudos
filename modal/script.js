let abrir = document.querySelector('.abrir')
let modal = document.querySelector('.modal')
let fechar = document.querySelector('.botao')

abrir.addEventListener('click', ()=>{
    modal.style.display = 'flex';
})

fechar.addEventListener('click', ()=>{
    modal.style.display = 'none';
})