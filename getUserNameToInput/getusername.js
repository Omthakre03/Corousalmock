 let userlem = document.getElementById("userName");

 let headElem = document.getElementById("heading");

 function btn(){

   console.log(userlem.value );  //  ya case madhe apan apl user name get krto mhnje console krto ki username brobr get zal ki nahi.
    
   headElem.textContent = `Hii ${userlem.value}, Welcome To Our Page`; // ya case madhe apan apl nav web page vrti print kel
                                                                  // value hi input madhli je kahi value user takel te get krte

 }