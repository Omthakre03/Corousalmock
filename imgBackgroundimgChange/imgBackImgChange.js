
let imgEle = document.getElementById("img");

let divEle = document.getElementById("main")

let btnEle = document.getElementById("btn");

let isClicked = true;


function chang(){

    if(isClicked ){

        imgEle.src = "https://img.magnific.com/free-photo/full-moon-shines-tranquil-lake-night_9975-33131.jpg?semt=ais_hybrid&w=740&q=80";
        divEle.style.backgroundImage = "url(https://media.istockphoto.com/id/809971888/photo/night-sky-landscape.jpg?s=612x612&w=0&k=20&c=ku3RWu4DQ8ErN-KbT1Act72LMocTwSAAm3UDkLiako0=)";
        btnEle.textContent = "Reset";
        isClicked = false;

    }
    else{

        imgEle.src = "https://media.istockphoto.com/id/809971888/photo/night-sky-landscape.jpg?s=612x612&w=0&k=20&c=ku3RWu4DQ8ErN-KbT1Act72LMocTwSAAm3UDkLiako0=";
        divEle.style.backgroundImage = " url(https://img.magnific.com/free-photo/full-moon-shines-tranquil-lake-night_9975-33131.jpg?semt=ais_hybrid&w=740&q=80)";
        btnEle.textContent = "Change";
        isClicked = true;
    }
}








