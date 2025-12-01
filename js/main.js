const btn = document.querySelector(".nav-menu-btn i");
const ulList = document.querySelector(".nav-links") 


btn.addEventListener('click' , () =>{
    btn.classList.toggle("ri-menu-line");
    btn.classList.toggle("ri-close-line");
    ulList.classList.toggle("open");
})
document.addEventListener('click' , (e)=>{
   
    
    if(ulList.classList.contains('open') &&!ulList.contains(e.target) && !btn.contains(e.target)){
        ulList.classList.remove("open");
         btn.classList.toggle("ri-close-line");
         btn.classList.toggle("ri-menu-line");
          
        
         
    }
})