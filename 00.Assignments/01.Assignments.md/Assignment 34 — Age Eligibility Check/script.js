let form = document.querySelector("form");
let age = document.querySelector("input");

form.addEventListener("submit", (e) => {
    e.preventDefault();
    let eligibility = document.createElement("p");
    if (age.value >= 18) {
        eligibility.textContent = "Eligible";
    } else {
        eligibility.textContent = "Not eligible";
    };
    form.replaceWith(eligibility);
});