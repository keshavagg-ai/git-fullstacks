let seconds = 1;
function displayTime(){
    const timeElement = document.getElementById("time");
    timeElement.innerText = seconds;
    seconds++;
}

function handlesStart(){
    setInterval(displayTime, 0.000000001);
}
function handlesStop(){
    clearInterval(timerId);
}
