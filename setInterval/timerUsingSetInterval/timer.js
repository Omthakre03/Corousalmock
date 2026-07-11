
let h1Ele = document.getElementById("h");


let ounter = 0;

// ithe apan timer create krt aho

 let stopInt = setInterval( () => {  // setInterval chya case madhe yala ek variable dyav lagte ani apan aplya program madhe jevde setInterval use kru tyanusar tyacha variable samor stopInt1,stoInt2 as krt jaych.

    ounter += 1;

    h1Ele.textContent = ounter;

    }, 1000);   // yachya help ni apan time bnvla but to timer stop pn zala pahije



// ithe apan timer la stop kraychi buttun create krt aho    

function tap(){

   clearInterval(stopInt);  // jr aplyala timer stop krycha asel tr apan clearIntervaal ani tyach aat interval cha variable as a argument pass krun timer stop kru shakto.

}



// varti apan timer stop krnyasathi stop Buttun cha use krt hoto pn ithe time automatic stop yei jo time apn dila tyala tya time vr jatach.


let hElem = document.getElementById("hh");

let count = 0;

let inter = setInterval( () => {

   count += 1;

    hElem.textContent = count;  // ithe apan count la pahlech update krt aho 
  
    if( count === 200){    // ithe apan sangt aho timer la ki 20s zale ki time stop houn ja

        clearInterval(inter); // ithe apan 20s zalya nanter timer la stop krnysathi clearInterval use krt aho.
    }

}, 100);  // ithe apan second deto 100 = 1ms, 1000 = 1s, 10000 = 10s.....

