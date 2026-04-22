// StudentNum:225064314
const carMakes = ["VW", "BMW", "Benz", "Audi", "Ford", "Toyota", "Nissan", "Honda"];

const cars = [
    { name: "Beetle", type: "Classic", img: "VW.png", make: "VW" },
    { name: "E9 Coupe", type: "Coupe", img: "BMW.png", make: "BMW" },
    { name: "Pagoda", type: "Sports Car", img: "Benz.png", make: "Benz" },
    { name: "Mustang", type: "Sports Car", img: "Ford.png", make: "Ford" },
    { name: "Land Cruiser", type: "SUV", img: "Toyota.png", make: "Toyota" },
    { name: "B3", type: "Sedan", img: "Audi.png", make: "Audi" },
    { name: "Skyline", type: "Sports Car", img: "Nissan.png", make: "Nissan" },
    { name: "Civic", type: "Sedan", img: "Honda.png", make: "Honda" }
];

let currentCar = null;
let correctCount = 0;
let totalCount = 0;

window.onload = function() {
    populateMakeList();
    setupNextTurn();
    document.getElementById("guess-btn").onclick = processGuess;
};

function populateMakeList() {
    const makeList = document.getElementById("make-list");
    carMakes.forEach(make => {
        const option = document.createElement("option");
        option.value = make;
        option.textContent = make;
        makeList.appendChild(option);
    });
}

function setupNextTurn() {
    const randomIndex = Math.floor(Math.random() * cars.length);
    currentCar = cars[randomIndex];

    document.getElementById("car-name").textContent = currentCar.name;
    document.getElementById("car-type").textContent = currentCar.type;

    const carImg = document.getElementById("car-img");
    carImg.src = currentCar.img;
    carImg.classList.remove("hidden");

    const guessBtn = document.getElementById("guess-btn");
    guessBtn.classList.remove("disabled");
    guessBtn.disabled = false;
}

function processGuess() {
    const guessBtn = document.getElementById("guess-btn");
    const makeList = document.getElementById("make-list");

    guessBtn.classList.add("disabled");
    guessBtn.disabled = true;

    const userGuess = makeList.value;
    totalCount++;

    if (userGuess === currentCar.make) {
        correctCount++;
    }

    document.getElementById("correct").textContent = correctCount;
    document.getElementById("total").textContent = totalCount;

    setupNextTurn();
}