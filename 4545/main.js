const colors = [
    { name: "Deep Sea", hex: "#005f73" },
    { name: "Ocean Mint", hex: "#0a9396" },
    { name: "Sunny Sand", hex: "#ee9b00" },
    { name: "Fire Brick", hex: "#ae2012" },
    { name: "Midnight", hex: "#001219" }
];

function createColorGrid(colorsArray) {
    const font = document.getElementById("font");

    colorsArray.forEach(color => {
        const card = document.createElement("div");
        card.classList.add("card");
        card.style.backgroundColor = color.hex;
        card.textContent = color.name;

        card.addEventListener("click", () => {
            document.body.style.backgroundColor = color.hex;
        });

        font.appendChild(card);
    });
}

createColorGrid(colors);