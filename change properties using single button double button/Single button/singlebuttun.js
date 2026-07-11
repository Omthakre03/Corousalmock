
let h1ele = document.getElementById("h");
let butele = document.getElementById("btn")

let clicked = true;

function change(){

   if(clicked){

    h1ele.style.color = "aqua";
    h1ele.style.backgroundColor = "black";
    butele.textContent = "Reset";
    clicked = false;

   }
   else{

    h1ele.style.color = "black";
    h1ele.style.backgroundColor = "white ";
    butele.textContent = "Change";
    clicked = true;

   }
    
}

// single buttun la apan Toggel buttun pn mhnto 
// aise buttun je change ani reset mhnje 2 kam ekach buttun ni hot asel tya buttun la Toggel buttun mhntat 



