
const menuButton = document.getElementById("menu-button");
const navMenu = document.getElementById("nav-menu");


menuButton.addEventListener("click", () => {

    navMenu.classList.toggle("active");

});


/*FECHAR MENU AO CLICAR*/

const navLinks = document.querySelectorAll(".nav-menu a");
navLinks.forEach(link => {

    link.addEventListener("click", () => {
        navMenu.classList.remove("active");

    });

});



  /*  ANIMAÇÃO DAS SEÇÕES */

const sections = document.querySelectorAll(".section");
const observer = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    },
    {
        threshold: 0.15
    }

);


sections.forEach(section => {
    observer.observe(section);

});


/*ANO AUTOMÁTICO*/

const year = new Date().getFullYear();
const footer = document.querySelector("footer p");

footer.innerHTML = `
    Desenvolvido por
    <span>Karen Lana</span>
    © ${year}
`;