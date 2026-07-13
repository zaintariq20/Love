// Loader

window.addEventListener("load", () => {
    const loader = document.getElementById("loader");
    if (loader) {
        setTimeout(() => {
            loader.style.opacity = "0";
            loader.style.visibility = "hidden";
        }, 1500);
    }
});


// Relationship Counter

const counter = document.getElementById("loveCounter");

if (counter) {

    const startDate = new Date("2024-09-21");

    function updateCounter() {

        const now = new Date();

        const diff = now - startDate;

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));

        counter.innerHTML =
        "❤️ Together Since <br><h2>" + days + " Days</h2>";

    }

    updateCounter();

    setInterval(updateCounter,1000);

}



// Floating Hearts

function createHeart(){

    const heart=document.createElement("div");

    heart.innerHTML="❤️";

    heart.style.position="fixed";

    heart.style.left=Math.random()*100+"vw";

    heart.style.top="-30px";

    heart.style.fontSize=(20+Math.random()*20)+"px";

    heart.style.opacity=".8";

    heart.style.pointerEvents="none";

    heart.style.zIndex="999";

    heart.style.transition="6s linear";

    document.body.appendChild(heart);

    setTimeout(()=>{

        heart.style.top="110vh";

    },100);

    setTimeout(()=>{

        heart.remove();

    },6000);

}

setInterval(createHeart,500);



// Fade Animation

const observer=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform="translateY(0)";

}

});

});

document.querySelectorAll("section,.gallery-card,.reason-card,.time-card").forEach(el=>{

el.style.opacity="0";

el.style.transform="translateY(60px)";

el.style.transition=".8s";

observer.observe(el);

});



// Proposal Page

const yes=document.getElementById("yesBtn");

const no=document.getElementById("noBtn");

const final=document.getElementById("finalMessage");

if(yes && no){

yes.onclick=function(){

final.style.display="block";

yes.style.display="none";

no.style.display="none";

confetti();

};

function moveButton(){

let x=Math.random()*(window.innerWidth-180);

let y=Math.random()*(window.innerHeight-120);

no.style.position="fixed";

no.style.left=x+"px";

no.style.top=y+"px";

}

no.addEventListener("mouseover",moveButton);

no.addEventListener("touchstart",function(e){

e.preventDefault();

moveButton();

});

}



// Simple Confetti

function confetti(){

for(let i=0;i<120;i++){

let c=document.createElement("div");

c.innerHTML=["💖","❤️","🌷","💕","✨"][Math.floor(Math.random()*5)];

c.style.position="fixed";

c.style.left=Math.random()*100+"vw";

c.style.top="-20px";

c.style.fontSize=(18+Math.random()*20)+"px";

c.style.pointerEvents="none";

c.style.transition="4s linear";

document.body.appendChild(c);

setTimeout(()=>{

c.style.top="110vh";

},50);

setTimeout(()=>{

c.remove();

},4000);

}

}