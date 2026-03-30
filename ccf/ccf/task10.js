const animal = document.getElementById("animalName");


animal.addEventListener("mouseover", function() {
    animal.textContent = "king of jungle";
});


animal.addEventListener("mouseout", function() {
    animal.textContent = "lion";
});


setTimeout(function() {
    document.getElementById("message").textContent =
        "Hover over the animal name to see something fun!";
}, 3000);