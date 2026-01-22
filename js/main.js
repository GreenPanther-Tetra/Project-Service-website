const modal = document.getElementById("reachModal");
const openBtns = document.querySelectorAll("#openModal, #openModalHero");
const closeBtn = document.getElementById("closeModal");

openBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        modal.style.display = "flex";
    });
});

closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
});

window.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
    }
});
