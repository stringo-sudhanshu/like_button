const con =document.querySelector("#card");

const likeIcon = document.querySelector("i");

con.addEventListener("dblclick", function(){
    likeIcon.style.transform = "translate(-50% , -50%) scale(1)";
    likeIcon.style.opacity = 0.8;
    setTimeout(() => {
        likeIcon.style.opacity = 0;
        
    }, 1500);

    setTimeout(() => {
        likeIcon.style.transform = "translate(-50% , -50%) scale(0)";
        
    }, 2000);
})