     
  //aplyala jr pudhe jaun html tag ch class name or id name change kraych asel tr  


  // ithe apan id and class name remove ani new class name id name add krt aho

    let idh1 = document.getElementById("om");  // ya 2ghanchi id pahle remove kraychi ahe nanter change karaychi ahe.

    let classh1 = document.getElementsByClassName("jay")[0];
  

    // idh1 chi id name remove krun change kraychi ahe


    idh1.classList.remove("om");  // ithe apan id remove keli

    console.log(idh1.classList.contains("om"));  // ithe check kel ki id ata pn ahe ki nahi id remove zali mhnun false aal ki id ata nahi

    idh1.classList.add("idh1tag");  // ithe apan new id name add kel

    console.log(idh1.classList.contains("idh1tag")); // yamdhe apan check kel ki new id name tag la milal ki nahi mhnun true answer aal ki new id name tag la milal mhnun



    // classh1 chi class name remove krun change kraychi ahe

    
    classh1.classList.remove("jay"); // ithe apan class name remove kel

    console.log( classh1.classList.contains("jay")); // ithe check kel ki remove zal ki nahi mhnun

    classh1.classList.add("thakre"); // ithe apan class name add kel

    console.log( classh1.classList.contains("thakre")); // ithe apan check kel ki class name add zal ki nahi mhnun
 






     console.log(document);  // document console kelyani aplyala apli purn document madhel content show hote ex.html,body,head.





    // apan javascript madhe html tag access kru shakto via the id, class, tags name.

    // id sathi apan getElementById()  yacha use krto.
    // class sathi getElementByClassName() yacha use krto.
    // Tag sathi getElementByTagName() yacha use krto.

    let idele = document.getElementById("h");
    let classele = document.getElementsByClassName("h");
    let tagele = document.getElementsByTagName("h1");

    function buttun(){

    idele.textContent = "Jay Thakre"; // id sathi index nahi dyav lagat beacause id hi unique aste
    classele[0].style.color = "aqua"; // same class hi apan multiple tags la deu shakto mhnun yamdhe index dyav lagte 
    tagele[4].style.backgroundColor = "red"; // aplya program madhe multiple h1 tag asu shakte mhnun same class sarkh 
                                             // aplyala yamdhe sudha index dyav lagte.sangnyasati ki ha kontya number cha h1 ahe
    }




    /* class ani tag javascript madhe use kele tr tyancha index yad thevava lagto ani pratek class ani tag cha 
       index yad thev complecate hote mhnun apan yamdhe id chach use jast krto because id madhe index nahi dyav 
       lagt because id hi unique aste */

