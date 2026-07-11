
let btnEle = document.getElementById("but");


let colorArr = ["white","black","aqua","magenta","red","pink","blue","gold","green","brown","bluevoilet","wheat","selmon","grey"];

function tap(){

   // console.log( window.outerWidth,window.innerHeight ); // 1536 730  get width and height of window using window statement.

  //  window.close(); // we can close any window using window.close statement. 


  let left = Math.ceil(Math.random()*1500); 

  let top = Math.ceil(Math.random()*700);

  let randomIndex = Math.ceil(Math.random()*colorArr.length);

  btnEle.style.left = `${left}px`;
  btnEle.style.top = `${top}px`;
  btnEle.style.backgroundColor = colorArr[randomIndex-1];

}

// ithe apan buttun vr click kru tevha te move krel ani tyacha color change hoil.