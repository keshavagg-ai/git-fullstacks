const PHOTO_URL = "./photo.png";

const profileDetails = document.getElementById("profile-details")
profileDetails.innerHTML = `
  <h5>Zenith School of AI</h5>
  <h4>Student Name</h4>
  <p>0000000000</p>
  <p>2026 - 2030</p>
`;
const img = document.querySelector("img");
img.src = PHOTO_URL;
