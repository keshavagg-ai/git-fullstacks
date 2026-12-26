const PHOTO_URL = "./photo.png";

const img = document.querySelector("img");
img.src = PHOTO_URL;
const userInfo = document.getElementById("user-info")
userInfo.innerHTML = `
  <h4>Sundar Pichai</h4>
  <p>CEO at Google</p>
  <span id="post-time">2h ago</span>
`
const postText = document.querySelector(".post-text")
postText.textContent=
"Excited to announce that Google has crossed 2 billion users on Chrome. Grateful to our amazing team for making this possible!"

const likeCount = document.querySelector("#like-count");
likeCount.textContent = "1,24,000 Likes";

const commentCount = document.querySelector("#comment-count");
commentCount.textContent = "3,200 Comments";
