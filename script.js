// ===============================
// Birthday Website - script.js
// ===============================

// Password
const correctPassword = "02-07";

function checkPassword() {

    const password = document.getElementById("password").value;

    if(password === correctPassword){

        document.getElementById("passwordPage").style.display="none";
        document.getElementById("mainWebsite").style.display="block";

        startTyping();

        createHearts();

    }else{

        document.getElementById("error").innerHTML =
        "❌ Wrong Password ❤️";

    }

}

// Love Letter

const text = `

My Dearest Paruu ❤️,

Happy Birthday to the most beautiful girl in my life.

Today is your special day, and I just want you to know how much you mean to me.

Your smile makes my darkest days brighter.

Your laugh is my favorite sound.

Your eyes are the most beautiful place I've ever gotten lost in.

Thank you for coming into my life.

Thank you for being yourself.

I promise to always support you, respect you and care for you.

May every dream of yours come true.

May your smile never fade.

Happy Birthday Princess ❤️

Forever Yours,

Abuu ❤️

`;

let i = 0;

function startTyping(){

    const typing = document.getElementById("typing");

    function type(){

        if(i < text.length){

            typing.innerHTML += text.charAt(i);

            i++;

            setTimeout(type,35);

        }

    }

    type();

}

// Birthday Wish

document.getElementById("wishBtn").onclick = function(){

    alert("🎂 Happy Birthday Princess Paruu ❤️");

    confettiEffect();

}

// Gift Box

document.getElementById("giftBox").onclick = function(){

    alert("🎁 Surprise!\n\nI Love You Forever ❤️");

    confettiEffect();

}

// Hearts

function createHearts(){

setInterval(()=>{

const heart=document.createElement("div");

heart.innerHTML="💖";

heart.style.position="fixed";

heart.style.left=Math.random()*100+"vw";

heart.style.top="100vh";

heart.style.fontSize=Math.random()*20+20+"px";

heart.style.animation="floatHeart 6s linear";

heart.style.zIndex="999";

document.body.appendChild(heart);

setTimeout(()=>{

heart.remove();

},6000);

},500);

}

// Add animation dynamically

const style=document.createElement("style");

style.innerHTML=`

@keyframes floatHeart{

0%{

transform:translateY(0);

opacity:1;

}

100%{

transform:translateY(-120vh);

opacity:0;

}

}

`;

document.head.appendChild(style);

// Confetti

function confettiEffect(){

for(let j=0;j<120;j++){

const conf=document.createElement("div");

conf.style.position="fixed";

conf.style.left=Math.random()*100+"vw";

conf.style.top="-20px";

conf.style.width="10px";

conf.style.height="10px";

conf.style.background=
`hsl(${Math.random()*360},100%,60%)`;

conf.style.transform=
`rotate(${Math.random()*360}deg)`;

conf.style.zIndex="9999";

conf.style.transition="4s linear";

document.body.appendChild(conf);

setTimeout(()=>{

conf.style.top="100vh";

},50);

setTimeout(()=>{

conf.remove();

},4000);

}

}

// Auto Loading Screen

window.onload=function(){

setTimeout(()=>{

document.getElementById("loading-screen").style.display="none";

},3000);

}

// Smooth Fade

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform="translateY(0)";

}

});

});

document.querySelectorAll("section").forEach(sec=>{

sec.style.opacity="0";

sec.style.transform="translateY(80px)";

sec.style.transition="1s";

observer.observe(sec);

});