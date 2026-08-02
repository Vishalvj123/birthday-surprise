

/*====================================================

GIFT PAGE

====================================================*/

const giftBox=document.getElementById("giftBox");

if(giftBox){

    const giftMessage=document.getElementById("giftMessage");

    const continueBtn=document.getElementById("continueBtn");

    giftBox.addEventListener("click",function(){

        giftBox.classList.add("openGift");

        giftBox.src="assets/images/gift-open.png";

        setTimeout(function(){

            giftMessage.classList.add("showMessage");

        },600);

        setTimeout(function(){

            continueBtn.classList.add("showBtn");

        },1500);

    });

}




/*==============================================

WISH PAGE

==============================================*/

if(document.body.id==="wish-page"){

    const text=document.querySelector(".wish-text");

    text.style.opacity="0";

    text.style.transform="translateY(30px)";

    setTimeout(function(){

        text.style.transition="1.5s";

        text.style.opacity="1";

        text.style.transform="translateY(0)";

    },400);

}



/*================================================

GALLERY PAGE

================================================*/

if(document.body.id==="gallery-page"){

    const cards=document.querySelectorAll(".photo-card");

    cards.forEach(function(card){

        card.style.opacity="0";
        card.style.transform="translateY(40px)";

    });

    cards.forEach(function(card,index){

        setTimeout(function(){

            card.style.transition=".8s";

            card.style.opacity="1";

            card.style.transform="translateY(0)";

        },index*180);

    });

    // Create Lightbox

    const lightbox=document.createElement("div");

    lightbox.className="lightbox";

    lightbox.innerHTML=`
        <span class="close-lightbox">&times;</span>
        <img src="">
    `;

    document.body.appendChild(lightbox);

    const lightboxImg=lightbox.querySelector("img");

    const closeBtn=lightbox.querySelector(".close-lightbox");

    cards.forEach(function(card){

        card.addEventListener("click",function(){

            lightbox.classList.add("active");

            lightboxImg.src=card.querySelector("img").src;

        });

    });

    closeBtn.addEventListener("click",function(){

        lightbox.classList.remove("active");

    });

    lightbox.addEventListener("click",function(e){

        if(e.target===lightbox){

            lightbox.classList.remove("active");

        }

    });

}



/*==========================================

LETTER PAGE

==========================================*/

if(document.body.id==="letter-page"){

const message=`Dear Joy Priya My Love ❤️,

Happy Birthday!

Today is one of the most beautiful days because it is the day you came into this world.

Thank you for every smile, every laugh, every memory, and every moment you've shared with me.

You make my life brighter, happier, and more meaningful.

I wish you endless happiness, good health, success, and dreams that always come true.

No matter where life takes us, I will always pray for your smile.

Thank you for being the wonderful person you are.

Happy Birthday once again, my princess.

❤️ Forever Yours ❤️`;

let i=0;

const typing=document.getElementById("typingText");

function type(){

if(i<message.length){

typing.innerHTML+=message.charAt(i);

i++;

setTimeout(type,35);

}

}

type();

}


/*==========================================

FINAL PAGE

==========================================*/

if(document.body.id==="final-page"){

    const title=document.querySelector(".ending-text");

    title.style.opacity="0";
    title.style.transform="translateY(40px)";

    setTimeout(function(){

        title.style.transition="1.5s";

        title.style.opacity="1";

        title.style.transform="translateY(0)";

    },500);

}



/*=========================================

VIDEO PAGE

=========================================*/

if(document.body.id==="video-page"){

    const card=document.querySelector(".video-card");

    card.style.opacity="0";

    card.style.transform="translateY(40px)";

    setTimeout(function(){

        card.style.transition="1s";

        card.style.opacity="1";

        card.style.transform="translateY(0)";

    },400);

}