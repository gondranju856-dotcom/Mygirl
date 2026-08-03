const openGift=document.getElementById("openGift");

if(openGift){

setInterval(()=>{

let h=document.createElement("div");

h.innerHTML="❤️";

h.className="heart";

h.style.left=Math.random()*100+"vw";

h.style.fontSize=(20+Math.random()*30)+"px";

h.style.animationDuration=(5+Math.random()*4)+"s";

document.body.appendChild(h);

setTimeout(()=>{

h.remove();

},9000);

},300);

openGift.onclick=()=>{

document.body.style.transition="1.5s";

document.body.style.opacity="0";

setTimeout(()=>{

window.location="loading.html";

},1500);

}

}
// Premium Loading Page

const progress=document.getElementById("progressBar");

const loading=document.getElementById("loadingText");

if(progress){

const texts=[

"Collecting love ❤️",

"Wrapping your surprise 🎁",

"Adding flowers 🌸",

"Preparing bouquet 💐",

"Almost Ready 💖"

];

let i=0;

let width=0;

let timer=setInterval(()=>{

width++;

progress.style.width=width+"%";

if(width==20) loading.innerHTML=texts[1];

if(width==40) loading.innerHTML=texts[2];

if(width==60) loading.innerHTML=texts[3];

if(width==80) loading.innerHTML=texts[4];

if(width>=100){

clearInterval(timer);

document.body.style.opacity="0";

setTimeout(()=>{

window.location="chat.html";

},1200);

}

},50);

}
const chatBox=document.getElementById("messages");

if(chatBox){

const msgs=[

["left","Hey Akanksha ❤️"],

["right","Hiiiii 😊"],

["left","I made something special for you 🥺"],

["right","Really?? 👀"],

["left","Yes... Today is your day ❤️"],

["right","Awww 🥹❤️"],

["left","Promise me you'll smile till the end?"],

["right","Promise 🤞💕"],

["left","Then let's begin... 💌"]

];

let i=0;

const typing=document.getElementById("typing");

function send(){

if(i<msgs.length){

typing.style.display="block";

setTimeout(()=>{

typing.style.display="none";

let div=document.createElement("div");

div.className="bubble "+msgs[i][0];

div.innerHTML=msgs[i][1];

chatBox.appendChild(div);

chatBox.scrollTop=chatBox.scrollHeight;

i++;

send();

},1500);

}else{

setTimeout(()=>{

window.location="proposal.html";

},2500);

}

}

send();

}
const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const funnyText = document.getElementById("funnyText");

if (noBtn) {

    let attempts = 0;

    const texts = [
        "😂 Nice Try!",
        "🥺 Please Say Yes!",
        "❤️ Only YES Works!",
        "😜 Catch Me First!",
        "💖 Think Again!",
        "🥹 Don't Leave Me!",
        "💕 You're Almost There!"
    ];

    function moveNo() {

        attempts++;

        // Safe position inside the screen
        const maxX = window.innerWidth - noBtn.offsetWidth - 20;
        const maxY = window.innerHeight - noBtn.offsetHeight - 20;

        const x = Math.random() * maxX;
        const y = Math.random() * maxY;

        noBtn.style.position = "fixed";
        noBtn.style.left = x + "px";
        noBtn.style.top = y + "px";

        funnyText.innerHTML = texts[(attempts - 1) % texts.length];

        // Hide only after 7 attempts
        if (attempts >= 7) {
            noBtn.style.opacity = "0";
            noBtn.style.pointerEvents = "none";

            funnyText.innerHTML = "🥰 The answer was always YES ❤️";
        }
    }

    noBtn.addEventListener("mouseover", moveNo);   // Desktop
    noBtn.addEventListener("touchstart", function(e) {
        e.preventDefault();
        moveNo();
    }); // Mobile
}

if (yesBtn) {

    yesBtn.addEventListener("click", function() {

        window.location = "celebration.html";

    });

}
/* Celebration */

const letterBtn=document.getElementById("letterBtn");

if(letterBtn){

letterBtn.onclick=()=>{

window.location="letter.html";

};

setInterval(()=>{

let h=document.createElement("div");

h.className="floatingHeart";

h.innerHTML="❤️";

h.style.left=Math.random()*100+"vw";

h.style.fontSize=(18+Math.random()*28)+"px";

document.body.appendChild(h);

setTimeout(()=>{

h.remove();

},7000);

},250);

setInterval(()=>{

let p=document.createElement("div");

p.className="petal";

p.innerHTML="🌸";

p.style.left=Math.random()*100+"vw";

p.style.fontSize=(18+Math.random()*18)+"px";

document.body.appendChild(p);

setTimeout(()=>{

p.remove();

},8000);

},350);

}
const typewriter=document.getElementById("typewriter");

if(typewriter){

const message=`Hey my girl ❤️,

I know we are far away so I am not able to do many things as offline partners do.

But let's make this day a little special.

Meri jaan...

I love you so much. 😘

Aap kuch bhi kar lo...

Kitna bhi gussa kar lo...

Kitna bhi lad lo...

Main aapko chhod kar kabhi bhi nahi jaunga.

Hum hamesha saath rahenge.

Koi bhi problem hogi...

Hum dono milkar solve karenge.

Aur jaldi hi hum milenge...

Tab bahut saari memories banayenge. 🤭❤️

Aaj ka din sirf meri princess ke liye hai.

Overthinking mat kiya karo bachcha.

Mujhe tumhare alawa koi nahi chahiye.

Aur tum hi meri future wife banogi. ❤️

Happy Girlfriend's Day My Love ❤️

Forever Yours,

❤️ Suraj`;

let i=0;

function typing(){

if(i<message.length){

typewriter.innerHTML+=message.charAt(i);

i++;

setTimeout(typing,30);

}

}

typing();

}

const galleryBtn = document.getElementById("galleryBtn");

if (galleryBtn) {
    galleryBtn.onclick = () => {
        window.location = "gallery.html";
    };
}

const music = document.getElementById("bgmusic");
const musicBtn = document.getElementById("musicBtn");

if (music && musicBtn) {

    musicBtn.addEventListener("click", () => {
        if (music.paused) {
            music.play();
            musicBtn.innerHTML = "⏸️";
        } else {
            music.pause();
            musicBtn.innerHTML = "🎵";
        }
    });

    // Start music after the first user tap (required by many mobile browsers)
    document.addEventListener("click", () => {
        if (music.paused) {
            music.play().catch(() => {});
        }
    }, { once: true });
}
/* Premium Gallery */

const slideImage=document.getElementById("slideImage");

if(slideImage){

const images = [
    "suraj.jpg",
    "akanksha.jpg"
];

const captions=[

"❤️ The Man Who Loves You Forever ❤️",

"👑 The Queen Of Suraj's Heart ❤️"

];

let current=0;

const caption=document.getElementById("caption");

function showSlide(){

slideImage.src=images[current];

caption.innerHTML=captions[current];

}

document.getElementById("nextMemory").onclick=()=>{

current++;

if(current>=images.length){

current=0;

}

showSlide();

};

setInterval(()=>{

current++;

if(current>=images.length){

current=0;

}

showSlide();

},4000);

const popup=document.getElementById("popup");

const popupImage=document.getElementById("popupImage");

slideImage.onclick=()=>{

popup.style.display="flex";

popupImage.src=slideImage.src;

};

document.getElementById("closePopup").onclick=()=>{

popup.style.display="none";

};

document.getElementById("endingBtn").addEventListener("click", () => {
    window.location.href = "ending.html";
});

}
/* Ending Page */

const alwaysBtn = document.getElementById("alwaysBtn");
const neverBtn = document.getElementById("neverBtn");
const endingMsg = document.getElementById("endingMsg");

if (neverBtn) {

    let tries = 0;

    const msgs = [
        "😂 Nice Try!",
        "🥺 Please Don't!",
        "❤️ Only ALWAYS Works!",
        "😜 Catch Me!",
        "💕 I'm Too Fast!",
        "🥹 One More Try!",
        "💖 The Answer Is Always LOVE!"
    ];

    function moveButton() {

        tries++;

        const x = Math.random() * (window.innerWidth - 150);
        const y = Math.random() * (window.innerHeight - 80);

        neverBtn.style.position = "fixed";
        neverBtn.style.left = x + "px";
        neverBtn.style.top = y + "px";

        endingMsg.innerHTML = msgs[(tries - 1) % msgs.length];

        if (tries >= 7) {
            neverBtn.style.display = "none";
            endingMsg.innerHTML = "❤️ Your heart already chose 'ALWAYS' ❤️";
        }

    }

    neverBtn.addEventListener("mouseover", moveButton);
    neverBtn.addEventListener("touchstart", function(e){
        e.preventDefault();
        moveButton();
    });

}

if (alwaysBtn) {

    alwaysBtn.onclick = function(){

        document.body.innerHTML = `
        <div style="
        display:flex;
        justify-content:center;
        align-items:center;
        flex-direction:column;
        height:100vh;
        color:white;
        background:linear-gradient(135deg,#ff4d88,#ff9bc8);
        text-align:center;
        padding:20px;
        ">

        <h1 style="font-size:80px;">❤️</h1>

        <h1>Thank You My Love 🥹</h1>

        <h2>Happy Girlfriend's Day</h2>

        <p style="font-size:22px;line-height:40px;max-width:700px;">

        Every love story is beautiful...

        But ours is my favorite.

        ❤️

        I Love You Forever,

        Akanksha.

        ❤️

        — Suraj

        </p>

        </div>
        `;

    };

}