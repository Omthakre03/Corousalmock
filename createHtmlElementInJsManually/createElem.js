
let rootEle = document.getElementById("root");

function creat(){

    let headEle =  document.createElement("h1");
    headEle.id = "headingId"; // ya element chi apan id create keli taki yala dusrya function madhe call krta aal pahije mhnun
    headEle.textContent = "Dynamically Created By Devloper";
    headEle.style.color = "aqua";
    headEle.style.fontSize = "35px";
    rootEle.appendChild(headEle); /* appendChild mhnje apan create kelelya new element la kuthe store karach ahe te place or tya
                                     tya element cha variable Ex. ya case madhe apan new element la div jyachi id root ahe tyamdhe 
                                     store krt aho mhnun tyacha id madhe headElem la pass kel */  
}

function remov(){

    let newHeadEle = document.getElementById("headingId");
    rootEle.removeChild(newHeadEle);
}






























