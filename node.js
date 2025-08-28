let but = document.querySelector(".palov__but")
let butin = document.querySelector("#butin")
let another = document.querySelector(".another")
const modal = document.getElementById("myModal");
const closeBtn = document.getElementById("closeModal");
const modalImg = document.getElementById("modalImg");
const modalTitle = document.getElementById("modalTitle");
const modalPrice = document.getElementById("modalPrice");
const modalText = document.getElementById("modalText");


const buttons = document.querySelectorAll(".palov__btn1, .palov__btn2, .palov__btn3, .palov__btn4, .palov__btn5, .palov__btn6");
const boxes = document.querySelectorAll(".palov__box");


buttons.forEach((button, index) => {
    button.addEventListener("click", () => {
        const box = boxes[index];
        const img = box.querySelector("img").src;
        const title = box.querySelector(".palov__theme").innerText;
        const price = box.querySelector(".palov__price").innerText;
        const text = box.querySelector(".palov__text").innerText;

        
        modalImg.src = img;
        modalTitle.innerText = title;
        modalPrice.innerText = price;
        modalText.innerText = text;

        modal.style.display = "flex";
    });
});

but.addEventListener("click", function() {
    another.style.display = "flex"
})

closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
});

butin.addEventListener("click", () => {
    another.style.display = "none";
});



window.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
    }
});

const plus = document.querySelector(".plus");
const minus = document.querySelector(".minus");
const number = document.querySelector(".number");

let id = 0;

plus.addEventListener("click", function() {
    id += 1;
    number.innerText = id;
});

minus.addEventListener("click", function() {
    if (id > 0) id -= 1;
    number.innerText = id;
});