const button = document.getElementById("myBut");
const letter = document.getElementById("letter");

button.addEventListener("click", function () {
    const isOpen = letter.classList.toggle("open");
    button.textContent = isOpen ? "Close letter 💌" : "OPEN LETTER HERE BABY!";

    if (isOpen) {
        letter.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
});

const picButton = document.getElementById("picBut");
const picBox = document.getElementById("picBox");

picButton.addEventListener("click", function () {
    const isOpen = picBox.classList.toggle("open");
    picButton.textContent = isOpen ? "Close surprise 💝" : "OPEN YOUR SURPRISE 🎁";

    if (isOpen) {
        picBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
});