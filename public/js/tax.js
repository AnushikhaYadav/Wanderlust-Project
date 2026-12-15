//  this code addesd in index.js

 
 let txtswitch = document.getElementById("switchMdLabel");
  txtswitch.addEventListener("click",(e)=>{
    let taxes = document.getElementsByClassName("tax-info");
    for(let tax of taxes){
      if (tax.style.display != "inline"){
            tax.style.display="inline";
      }else{
         tax.style.display="none";
      }
    }
    console.log("enetered switch");
  })