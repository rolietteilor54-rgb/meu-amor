const btnfotos = document.getElementById("btnfotos");
const tela1 = document.getElementById("tela1"); 
const tela2 = document.getElementById("tela2"); 

btnfotos.onclick = () => {
    tela1.style.display = "none";
    tela2.style.display = "block";
};

let index = 0; 
const slides = document.querySelectorAll(".slide");

function mostrarSlides(i) { 
    slides.forEach((slide, pos) => {
        if (pos === i) {
            slide.classList.add("ativa");  
        } else {
            slide.classList.remove("ativa");
        }
    });
}


document.getElementById("next").onclick = () => {
    index = (index + 1) % slides.length;
    mostrarSlides(index); 
}; 

document.getElementById("prev").onclick = () => {
    index = (index - 1 + slides.length) % slides.length;
    mostrarSlides(index); 
};

mostrarSlides(0);