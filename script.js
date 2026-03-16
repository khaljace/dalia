

function startSite(){

document.getElementById("landing").style.display="none";
document.getElementById("messagePage").style.display="block";

document.getElementById("music").play();

typeWriter();
}


let text = "Hi Dalia, I made this website just for you ^^ because I think you deserve effort that’s thoughtful and real. Honestly, you’re not that easy to impress, and I wanted to show you that I care. I like you — truly. For the past few weeks, I’ve been hesitating, unsure of how to approach you, but now I want to stand on my own feet and be honest with you. You caught my attention in a way that felt different, but back then, I was still vulnerable. I was broken, carrying anger and pain from my past, and I didn’t want to bring that to you. You deserve someone whole, someone ready — and I wasn’t ready yet. I admired you from afar, enjoying our conversations and even flirting lightly, but whenever I felt myself getting too attached, I stepped back. I had to heal first. My previous relationship of two years left me scarred in ways I didn’t fully understand at the time. I lost confidence, doubted myself, and feared trusting or loving again. I was afraid to give my all and be vulnerable once more. But here I am, telling you what I feel. Every time we talk, I feel safe. You make me feel calm, understood, and seen in a way I haven’t felt for a long time. At first, I thought I was overthinking, but now I know — I really like you. I may not be at my best version yet, but I wanted to be honest. I’m not asking for anything in return. Whether you feel the same or not, whether you choose to keep your distance or not, I will respect your choice. What matters most to me is that you’re comfortable, happy, and at ease. I just wanted you to know how I truly feel. That’s all.";

let i = 0;

function typeWriter(){

if(i < text.length){

document.getElementById("typeText").innerHTML += text.charAt(i);

i++;

setTimeout(typeWriter,40);

}

}



function showGallery(){

document.getElementById("messagePage").style.display="none";
document.getElementById("galleryPage").style.display="block";

}


function createHeart(){

const heart = document.createElement("div");

heart.classList.add("heart");

heart.style.left = Math.random() * 100 + "vw";

heart.style.animationDuration = (Math.random()*3+5)+"s";

document.querySelector(".hearts").appendChild(heart);

setTimeout(()=>{

heart.remove();

},8000);

}

setInterval(createHeart,500);