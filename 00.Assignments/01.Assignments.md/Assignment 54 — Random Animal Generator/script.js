let btn = document.querySelector("button");
let animal = document.querySelector("p");

let animalsArray = ["Dog", "Cat", "Lion", "Tiger", "Peacock", "Cheetha", "Falcon", "Fox", "Panda"];

btn.addEventListener("click", () => {
    let index = Math.floor(Math.random() * animalsArray.length);
    animal.textContent = animalsArray[index]
});
