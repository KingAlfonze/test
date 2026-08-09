const button = document.getElementById("btn");

button.addEventListener("click", () => {
    alert("Hello!");
});


const button2 = document.getElementById("btn2");

button2.addEventListener("click", () => {
    alert("Goodbye!");
});


const button3 = document.getElementById("btn3");

function getRandomColor() {
    const letters = "0123456789ABCDEF";
    let color = "#";

    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }

    return color;
}

button3.addEventListener("click", () => {
    document.body.style.backgroundColor = getRandomColor();
});


const button4 = document.getElementById("btn4");

button4.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        button4.textContent = "Light Mode";
    } else {
        button4.textContent = "Dark Mode";
    }
});