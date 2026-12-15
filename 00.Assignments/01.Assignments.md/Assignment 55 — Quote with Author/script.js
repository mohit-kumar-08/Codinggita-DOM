let quote = document.querySelector("h4");
let author = document.querySelector("h5");
let btn = document.querySelector("button");

let quotesList = [
    ["Subhash Chandra Bose",  "Tum mujhe Khun do, mai tumeh aazadi dunga"],
    ["Bhagat Singh", "Inqualab Zindabad"],
    ["Bankim Chandra Chattopadhyay", "Vande Mataram"],
    ["Netaji Subhas Chandra Bose", "Jai Hind"]
]

btn.addEventListener("click", () => {
    let index = Math.floor(Math.random() * quotesList.length)
    quote.textContent = quotesList[index][1]
    author.textContent = quotesList[index][0]
})