
let pouplem = document.getElementById("popup");


let setiout = setTimeout( () =>{
 
    pouplem.classList.add("pop");

}, 10000);  // ithe apan popup det aho user la 10s nanter ki login kara mhnun 


function btun(){

    clearTimeout(setiout);

};  // jr user ni 10s chya aat madhe login kel tr tyala popup show nahi zal pahije mhnun clearTimeOut cha use kela buttun click
    // keli ki user la popup show nahi honar. 
    