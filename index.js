let openMenuButton=document.querySelector('.btn-open-menu')
let closeMenuButton=document.querySelector('.btn-close-menu')
let menu=document.querySelector('ul')


openMenuButton.addEventListener('click',function(){
    menu.classList.add('show-menu')
    openMenuButton.style.display="none"
    closeMenuButton.style.display="block"
})

closeMenuButton.addEventListener('click',function(){
    menu.classList.remove('show-menu')
    openMenuButton.style.display="block"
    closeMenuButton.style.display="none"
})