let btn = document.querySelector("button");
let city = document.querySelector("p");

let citiesArray = ["Jaipur", "Delhi", "Mumbai", "Pune", "Ahmedabad", "Nagpur", "Pilani"];

btn.addEventListener("click", () => {
    let index = Math.floor(Math.random() * citiesArray.length);
    city.textContent = `Your next destination: ${citiesArray[index]}`
})
