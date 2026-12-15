let statusBox = document.querySelector("div");
let btn = document.querySelector("button");

statusBox.style.backgroundColor = "green";

btn.addEventListener("click", () => {
    if (statusBox.textContent == "Online") {
        statusBox.textContent = "Offline";
        statusBox.style.backgroundColor = "gray"
    } else {
        statusBox.textContent = "Online";
        statusBox.style.backgroundColor = "green";
    };
});
