
const slides = [
 document.getElementById("one"),
 document.getElementById("two"),
 document.getElementById("three")
]

let current = 0;

function showSlide(index){

    slides.forEach(slide=>{
        slide.style.display = "none";
    });

    slides[index].style.display = "block";
}
 

setInterval(()=>{

    current++;

    if(current >= slides.length){
        current = 0;
    }

    showSlide(current);

},2000);


