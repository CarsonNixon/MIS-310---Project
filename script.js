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
        document.getElementById("OleMiss").src = "Images/athletics_logo_2014resized.jpg";
        document.getElementById("UNCW").src = "Images/athletics_logo_2014resized.jpg" ;

        retro = false;
    }
}

const ncstateButton = document.querySelector("#ncStateBTN");
const ncstateReason = document.querySelector("#ncstate-reason");

ncstateButton.addEventListener("click", function () {
    ncstateReason.classList.toggle("visible");
});

const oleMissButton = document.querySelector("#oleMissBTN");
const oleMissReason = document.querySelector("#olemiss-reason");

oleMissButton.addEventListener("click", function () {
    oleMissReason.classList.toggle("visible");
});

const uncwButton = document.querySelector("#uncwBTN");
const uncwReason = document.querySelector("#uncw-reason");   

uncwButton.addEventListener("click", function () {
    uncwReason.classList.toggle("visible");
});

const referee = document.querySelector("#referee");
const refereeCall = document.querySelector("#referee-call");
const rankingChoices = document.querySelectorAll('input[name="rankings"]');
 
const calls = {
    agree: "Touchdown! You agree with the rankings.",
    disagree: "Incomplete! You disagree with the rankings.",
    some: "Under review... you agree with some of it."
};
 
rankingChoices.forEach(function (choice) {
    choice.addEventListener("change", function () {
        referee.setAttribute("class", choice.value);
        refereeCall.textContent = calls[choice.value];
        referee.setAttribute("aria-label", "Referee signal: " + calls[choice.value]);
    });
});

const feedbackForm = document.querySelector(".feedback-section form");

feedbackForm.addEventListener("reset", function () {
    referee.setAttribute("class", "");
    refereeCall.textContent = "Make your call!";
    referee.setAttribute("aria-label", "Referee waiting for your call");
});