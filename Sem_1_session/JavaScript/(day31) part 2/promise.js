const URL =  "https://dummyjson.com/products?select=title,price&limit=10&skip=25";

async function getData(){
    try{
        const response = await fetch(URL);
        const data = await response.json();
        console.log(data);
        renderUI(data);
    } catch (error) {
        console.error("Ah! Something went wrong:", error);
    }
}
function renderUI(data){
    const{products} = data;
    console.log(products);
    let i=0;
    const n = products.length;
    while(i < n){
        const newDiv = document.createElement("div");
        const parent = document.getElementById("root");
        newDiv.innerHTML = `<h4>${products[i].title} : ${products[i].price}</h4>`;
        parent.appendChild(newDiv);
        i++;
    }
}
const img = document.querySelector("img");
img.src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwZiHMHoMJ77YL3Eiez_cog1TgkKqTJSe6uL8QExcc3Q&s=10";
