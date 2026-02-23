let scores = document.getElementsByClassName("score")

let homeScore = scores[0]
let guestScore = scores[1]
homeScore.innerText = 0
guestScore.innerText = 0

function addOneHome() {
  homeScore.innerText = Number(homeScore.innerText) + 1;
}

function addTwoHome() {
  homeScore.innerText = Number(homeScore.innerText) + 2;
}

function addThreeHome() {
  homeScore.innerText = Number(homeScore.innerText) + 3;
}


function addOneGuest() {
  guestScore.innerText = Number(guestScore.innerText) + 1;
}

function addTwoGuest() {
  guestScore.innerText = Number(guestScore.innerText) + 2;
}

function addThreeGuest() {
  guestScore.innerText = Number(guestScore.innerText) + 3;
}
