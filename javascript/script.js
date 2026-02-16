// All important DOM elements ko get kar rahe hain
const paletteBox = document.getElementById("palette");
const generateBtn = document.getElementById("generateBtn");
const saveBtn = document.getElementById("saveBtn");
const savedPalettesBox = document.getElementById("savedPalettes");
const copyAllBtn = document.getElementById("copyAllBtn");

// Current palette (6 colors) ko store karega
let palette = [];

// Kaun sa color lock hai ye check karne ke liye array
let locked = [false, false, false, false, false, false];

// Random hex color generate karne ka function
function randomColor() {
    return "#" + Math.floor(Math.random() * 16777215).toString(16);
}

// New palette generate + UI update
function generatePalette() {
    // Agar locked hai to old color hi rahega, warna naya color generate hoga
    palette = palette.map((color, i) => locked[i] ? color : randomColor());

    // Pehle palette box ko empty kar dete hain
    paletteBox.innerHTML = "";

    // Har color ke liye ek card banate hain
    palette.forEach((color, i) => {
        let card = document.createElement("div");
        card.classList.add("card");

        // Card ka HTML
        card.innerHTML = `
            <div class="color-box" style="background:${color}"></div>
            <p>${color}</p>
            <span class="lock">${locked[i] ? "🔒" : "🔓"}</span>
        `;

        // Color copy on click
        card.addEventListener("click", (e) => {
            // Lock icon click nahi hona chahiye
            if (!e.target.classList.contains("lock")) {
                navigator.clipboard.writeText(color);
                alert(`${color} Copied!`);
            }
        });

        // Lock/Unlock button
        card.querySelector(".lock").addEventListener("click", () => {
            locked[i] = !locked[i];  // Lock status toggle
            generatePalette();       // UI update
        });

        // Card ko palette box me add karna
        paletteBox.appendChild(card);
    });
}

// Palette ko save karna (localStorage me)
function savePalette() {
    let saved = JSON.parse(localStorage.getItem("palettes")) || [];
    saved.push(palette);  // Nayi palette add
    localStorage.setItem("palettes", JSON.stringify(saved));
    loadSavedPalettes(); // UI update
}

// Saved palettes ko load & show karna
function loadSavedPalettes() {
    let saved = JSON.parse(localStorage.getItem("palettes")) || [];

    savedPalettesBox.innerHTML = ""; // purani UI empty

    saved.forEach((colors, index) => {
        let item = document.createElement("div");
        item.classList.add("saved-item");

        let row = document.createElement("div");
        row.classList.add("saved-colors");

        // Har saved color ko box me show karna
        colors.forEach(c => {
            let div = document.createElement("div");
            div.classList.add("saved-color");
            div.style.background = c;
            row.appendChild(div);
        });

        // Delete button
        let del = document.createElement("button");
        del.classList.add("delete-btn");
        del.textContent = "Delete";
        del.onclick = () => deletePalette(index);

        item.appendChild(row);
        item.appendChild(del);
        savedPalettesBox.appendChild(item);
    });
}

// Saved palette delete karna
function deletePalette(i) {
    let saved = JSON.parse(localStorage.getItem("palettes")) || [];

    saved.splice(i, 1); // item remove
    localStorage.setItem("palettes", JSON.stringify(saved));

    loadSavedPalettes(); // UI update
}

// Copy all colors at once
copyAllBtn.addEventListener("click", () => {
    navigator.clipboard.writeText(palette.join(" "));
    alert("All colors copied!");
});

// Generate button
generateBtn.addEventListener("click", generatePalette);

// Save button
saveBtn.addEventListener("click", savePalette);

// First time default palette generate karo
palette = Array(6).fill().map(randomColor);
generatePalette();
loadSavedPalettes();
