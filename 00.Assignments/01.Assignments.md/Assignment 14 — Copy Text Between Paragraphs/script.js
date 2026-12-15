let para1 = document.querySelector("#p1");
let para2 = document.querySelector("#p2");
let btn = document.querySelector("button");

btn.addEventListener("click", () => {
    para1.textContent = para2.textContent;
});
