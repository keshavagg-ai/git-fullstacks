function helper(){
    const timeElement = document.getElementById("time");
    const oldValue = timeElement.innerText;
    const newValue = Number(oldValue)+1;
    timeElement.innerText  = newValue;
};
function handlesStart (){
    setInterval(helper, 1000)
};