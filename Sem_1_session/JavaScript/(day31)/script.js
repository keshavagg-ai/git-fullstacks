function show(e) {
    console.log("hello world", e);
    console.log(e.target.value);
}

// ------------------------------------------------------------------------------------------------------------------

setTimeout(function () {
    console.log("Woke up");
    setTimeout(function () {
        console.log("Brushed teeth");
        setTimeout(function () {
            console.log("Had breakfast");
        }, 1000);
    }, 1000);
}, 1000);
