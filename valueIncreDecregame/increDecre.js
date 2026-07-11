
let heaEle = document.getElementById("h");

let counter = 0;

function Inc(){

    counter += 1

    heaEle.textContent = counter;
}

function Dec(){

    counter -= 1

    heaEle.textContent = counter;
}

