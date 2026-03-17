// Mostra uma mensagem no console do navegador
// Serve apenas para verificar se o JavaScript carregou corretamente
console.log("Portfólio carregado");


// Seleciona todos os elementos que possuem a classe "reveal"
// Esses elementos são as seções que terão animação ao aparecer na tela
const reveals = document.querySelectorAll(".reveal");


// Adiciona um evento que escuta quando o usuário rola a página
window.addEventListener("scroll", () => {

    // Percorre todos os elementos com classe "reveal"
    reveals.forEach(section => {
    
        // Altura visível da janela do navegador
        const windowHeight = window.innerHeight;

        // Distância entre o topo da seção e o topo da tela
        const sectionTop = section.getBoundingClientRect().top;

        // Se a seção estiver próxima de aparecer na tela
        if(sectionTop < windowHeight - 100){

            // Adiciona a classe "active"
            // Essa classe normalmente ativa uma animação no CSS
            section.classList.add("active");
        }

    });

});


// Seleciona o botão do menu hambúrguer
const menuToggle = document.querySelector(".menu-toggle");

// Seleciona a lista de links do menu
const navLinks = document.querySelector(".nav-links");


// Quando clicar no menu hambúrguer
menuToggle.addEventListener("click", () => {

    // Alterna a classe "active"
    // Se estiver fechada → abre
    // Se estiver aberta → fecha
    navLinks.classList.toggle("active");

});

// fechar menu quando clicar em um link
document.querySelectorAll(".nav-links a").forEach(link => {

link.addEventListener("click", () => {

navLinks.classList.remove("active");

});

});


// Seleciona o botão "voltar ao topo"
const topBtn = document.getElementById("topBtn");


// Evento que escuta quando a página é rolada
window.addEventListener("scroll", () => {

    // Se o usuário rolou mais de 300px
    if (window.scrollY > 300){

        // Mostra o botão
        topBtn.style.display = "block";

    } else {

        // Esconde o botão
        topBtn.style.display = "none";

    }

});


// Evento de clique no botão "voltar ao topo"
topBtn.addEventListener("click", function(){

    // Faz a página voltar para o topo suavemente
    window.scrollTo({

        // posição do topo da página
        top: 0,

        // animação suave
        behavior:"smooth"
    });

});
