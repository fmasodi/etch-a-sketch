

const gridContainer = document.querySelector("#grid-container");
const newGridButton = document.querySelector("#new-grid");

// Create the grid
function createGrid(numberOfSquares) {

    // Remove the old grid
    gridContainer.innerHTML = "";

    // Calculate the size of each square
    const squareSize = 100 / numberOfSquares;

    // Create squares
    for (let i = 0; i < numberOfSquares * numberOfSquares; i++) {

        const square = document.createElement("div");

        square.classList.add("grid-square");

        square.style.width = `${squareSize}%`;
        square.style.height = `${squareSize}%`;

        // Track how many times the square has been colored
        let darkness = 0;

        // Change color when mouse enters the square
        square.addEventListener("mouseenter", function () {

            // Generate random RGB colors
            const red = Math.floor(Math.random() * 256);
            const green = Math.floor(Math.random() * 256);
            const blue = Math.floor(Math.random() * 256);

            square.style.backgroundColor =
                `rgb(${red}, ${green}, ${blue})`;

            // Darken progressively by increasing opacity
            darkness = Math.min(darkness + 0.1, 1);

            square.style.opacity = darkness;
        });

        gridContainer.appendChild(square);
    }
}

// Create the original 16 x 16 grid
createGrid(16);

// Button to create a new grid
newGridButton.addEventListener("click", function () {

    const userInput = prompt(
        "Enter the number of squares per side (maximum 100):"
    );

    // Handle Cancel
    if (userInput === null) {
        return;
    }

    const numberOfSquares = Number(userInput);

    // Validate the input
    if (
        !Number.isInteger(numberOfSquares) ||
        numberOfSquares < 1 ||
        numberOfSquares > 100
    ) {
        alert("Please enter a whole number between 1 and 100.");
        return;
    }

    // Create the new grid
    createGrid(numberOfSquares);
});
