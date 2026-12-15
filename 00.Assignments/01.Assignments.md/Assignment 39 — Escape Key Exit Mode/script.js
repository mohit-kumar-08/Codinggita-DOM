document.addEventListener("keydown", (e) => {
    if (e.code == "Escape") {
        document.body.style.backgroundColor = "black";
        let p = document.createElement("p");
        p.textContent = "Exit mode";
        document.body.append(p);
        p.style.color = "snow";
    }
});