// alert("Hola, bienvenido a mi sitio web!");
const openBtns = document.querySelectorAll(".openModal");
const closeBtns = document.querySelectorAll(".close");

// Abrir Modal
openBtns.forEach(button =>{
    button.addEventListener("click", () => {
        const modalId = button.getAttribute("data-target");
        const modal = document.getElementById(modalId);
        modal.style.display = "block";
    });
});

// Cerrar Modal (Clic en la X)
closeBtns.forEach(button => {
    button.addEventListener("click", () => {
        button.closest(".modal").style.display = "none";
    });
});

// Cerrar modal al hacer click fuera del modal
window.addEventListener("click", (event) => {
    if (event.target.classList.contains("modal")){
        event.target.style.display = "none";
    }
});
