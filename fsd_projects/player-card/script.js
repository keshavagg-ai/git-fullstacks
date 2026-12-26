const PHOTO_URL = "./photo.png";

const img = document.querySelector("img");
img.src = PHOTO_URL;

document.getElementById("sport-badge").textContent = "CRICKET";
document.getElementById("card-header").style.backgroundColor = "#6a1b9a";
document.getElementById("player-name").textContent = "Virat Kohli";
document.getElementById("player-role").textContent = "Right-Hand Batsman";
document.getElementById("stats-row").innerHTML = `
  <div class="stat">
    <span class="stat-value">292</span>
    <span class="stat-label">Matches</span>
  </div>
  <div class="stat">
    <span class="stat-value">13906</span>
    <span class="stat-label">Runs</span>
  </div>
  <div class="stat">
    <span class="stat-value">46</span>
    <span class="stat-label">100s</span>
  </div>
`
document.getElementById("team-name").textContent = "Royal Challengers Bangalore";
document.getElementById("jersey-number").textContent = "#18";
