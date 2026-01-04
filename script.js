const journey = document.getElementById("journeyBoard");
const toggle = document.getElementById("toggleTask")

toggle.addEventListener("click", () => {
    journey.classList.toggle("expanded")
    journey.classList.toggle("collapsed")
})