const RECIPE_API = {
  apiUrl: "https://dummydata.shop/recipes?type=prod",
};

const URL = RECIPE_API.apiUrl;

// Write your JavaScript here
const cardsContain = document.getElementById("cards")
const statustxt = document.getElementById("status")
const btnContain = document.getElementById("buttons")
let currentPage=1
function makePagebtn() {
  btnContain.innerHTML=""
  for (let p=1; p<=9; p++){
    const pagebtn = document.createElement("button")
    pagebtn.id = "page-" + p
    pagebtn.className = "page-btn"
    pagebtn.textContent=p
    if (p===currentPage){
      pagebtn.classList.add("active")
      pagebtn.disabled=true
    }
    pagebtn.onclick=function(){
      currentPage=p
      loadReps(p)
      makePagebtn()
    }
    btnContain.appendChild(pagebtn)
  }
}
async function loadReps(page){
  let limit=6
  let offset = (page-1)*6
  statustxt.textContent="Loading recipes...";
  cardsContain.innerHTML=""
  try{
    const response = await fetch(URL + "&limit=" + limit + "&offset=" + offset);
    const data = await response.json();
    statustxt.textContent=""

    for (let i=0; i<data.recipes.length; i++){
      const recipe = data.recipes[i]

    const card =  document.createElement("div")
    card.className="card"
    card.id = "card-"+recipe.id

    const img = document.createElement("img")
    img.id = "image-" + recipe.id
    img.src = recipe.image
    img.alt = recipe.name

    const cardbody =  document.createElement("div")
    cardbody.className="card-body"  
    
    const title =  document.createElement("h3")
    title.id = "name-"+recipe.id
    title.textContent = recipe.name
    
    const meta = document.createElement("p")
    meta.id = "meta-" + recipe.id
    meta.className = "meta"
    meta.textContent = recipe.cuisine + "." + recipe.time + "min-" + recipe.difficulty

    const desc = document.createElement("p")
    desc.id = "desc-" + recipe.id
    desc.className = "desc"
    desc.textContent = recipe.description

    const btnrow = document.createElement("div")
    btnrow.className = "btn-row"

    const likebtn = document.createElement("button")
    likebtn.id = "like-" + recipe.id
    likebtn.className = "like-btn"
    likebtn.textContent = "Like"
    likebtn.onclick = function(){
      if(likebtn.textContent==="Like"){
        alert("You liked this recipe!")
        likebtn.textContent="Unlike"
      } else{
        likebtn.textContent = "Like"
      }
      likebtn.classList.toggle("liked")
    }
    const viewbtn = document.createElement("button")
    viewbtn.id = "view-" + recipe.id
    viewbtn.className = "view-btn"
    viewbtn.textContent = "View More"

    viewbtn.onclick = function(){
      if(viewbtn.textContent==="View More"){
        viewbtn.textContent="View Less"
        card.classList.add("open")
      } else{
        viewbtn.textContent = "View More"
        card.classList.remove("open")
      }
    }
    btnrow.appendChild(likebtn)
    btnrow.appendChild(viewbtn)
    cardbody.appendChild(title)
    cardbody.appendChild(meta)
    cardbody.appendChild(desc)
    cardbody.appendChild(btnrow)
    card.appendChild(img)
    card.appendChild(cardbody)
    cardsContain.appendChild(card)
    }
  }
  catch(error){
    statustxt.textContent = "Could not load recipes.";
    console.error(error);
  }
}
makePagebtn();
loadReps(1);
