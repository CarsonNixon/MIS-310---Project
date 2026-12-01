let retro = false;

function changeLogos() {
    if (retro == false) {
        document.getElementById("NCState").src = "Images/north_carolina_state_wolfpack_logo_throwback_2021_sportslogosnet-1478.png" ;
        document.getElementById("OleMiss").src = "Images/Mississippi-Rebels-Logo-1970.png" ;
        document.getElementById("UNCW").src = "Images/NC-Wilmington-Seahawks-Logo-1986-1536x966.png" ;

        retro = true;
    }
    else {
        document.getElementById("NCState").src = "Images/NC-State-University-Emblema.jpg" ;
        document.getElementById("OleMiss").src = "Images/athletics_logo_2014resized.jpg" ;
        document.getElementById("UNCW").src = "Images/1890777.jpg" ;

        retro = false;
    }
}

const ncstateButton = document.querySelector("#NCStateButton");
const ncstateReason = document.querySelector("#NCStateReason");

ncstateButton.addEventListener("click", function () {
    ncstateReason.classList.toggle("visible");
});

const oleMissButton = document.querySelector("#OleMissButton");
const oleMissReason = document.querySelector("#OleMissReason");

oleMissButton.addEventListener("click", function () {
    oleMissReason.classList.toggle("visible");
});

const uncwButton = document.querySelector("#UNCWButton");
const uncwReason = document.querySelector("#UNCWReason");   

uncwButton.addEventListener("click", function () {
    uncwReason.classList.toggle("visible");
});