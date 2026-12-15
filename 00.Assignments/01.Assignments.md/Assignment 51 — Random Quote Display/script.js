let btn = document.querySelector("button");
let quote = document.querySelector("p");

let quotesArray = ["Quote 1", "Quote 2", "Quote 3", "Quote 4", "Quote 5", "Quote 6", "Quote 7", "Quote 8", "Quote 9", "Quote 10"];

btn.addEventListener("click", () => {
    let index = Math.floor(Math.random() * quotesArray.length);
    quote.textContent = quotesArray[index]
});
