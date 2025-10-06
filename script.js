// ===============================================
// ===== HAPPY BIRTHDAY =====
// ===============================================

const galleryData = [
    {
        image: "https://i.postimg.cc/PqLHF52F/IMG-20231006-152254-256.jpg", // <-- 
        text: "ham phli baar mile the yrr proper tarike se bas afsos is cheez ka tha ki hum jyda kuchh kr nhi paye the us din🥲." // <-- Us photo ke baare mein likhein
    },
    {
        image: "https://i.postimg.cc/XJFjHYQV/Screenshot-20230713-153239.jpg", // <-- Doosri photo ka naam
        text: "hamari phli call yrr, is call pe phli baar aapki real voice suna tha kya surili aawaz hai yr mai to diwana ho gya." // <-- Us photo ke baare mein likhein
    },
    {
        image: "https://i.postimg.cc/0yTN14rN/IMG-20230718-091313-528.jpg", // <-- Teesri photo ka naam
        text: "yrr pta hai aap suru se hi bht pyar krte aaye ho aue hamare pyar ke liye aap bhi dare ho yrr. aap kah rhe the aapki aankho ko kuchh hua to chhod to nhi jaoge arjun yrr aise kaise jaan ho yrr meri." // <-- Us photo ke baare mein likhein
    },
    {
        image: "https://i.postimg.cc/zBjfwTKr/IMG-20231012-155041-988.jpg", // <-- Yahan apni pehli photo ka naam likhein
        text: "finally hamari kiss hui thi vo baat alg hai ki jabarjasti liya tha🤣yrr kya kre yrr aap aisi ho na itni pyari ho ki kiss honi hi thi yrr❤️" // <-- Us photo ke baare mein likhein
    },
    {
        image: "https://i.postimg.cc/W3n4m0gp/IMG-20231208-153751-345.jpg", // <-- Doosri photo ka naam
        text: "hum mile to kai baar hai yrr ye din kabhi nhi bhul sakta isme yrr hun ek dusre se pyar jata rhe the apne hatho se khila rha tha aapka muh pochh rha hoth se choumin ka swad le rhe the🤣." // <-- Us photo ke baare mein likhein
    },
    {
        image: "https://i.postimg.cc/tTyTVBZ0/IMG-20231212-153148-337.jpg", // <-- Teesri photo ka naam
        text: "ye heavy food mai hamari 4th meating thi ikdam pyar se bhari kiss aur dudhu ka fyda hi utha laya tha hawas ti baad mai dikhane lge😂." // <-- Us photo ke baare mein likhein
    },
    {
        image: "https://i.postimg.cc/t4ZY0ZQK/IMG-20231223-235717-274.jpg",
        text: "🥺yrr pagal pta hai jab bhi scl se aap aate ho itna pyar jatane ka dil krta hai ki bas yrr pran nikhal ke de du mujhe bht achha lgta hai yrr jab bhi aap scl se aate hi mujhe sms krte ho🥺."
     },
     {
        image: "https://i.postimg.cc/Vkx5zfm3/IMG-20231227-082303-861.jpg",
        text: "yrr ye photo dekhta hu to lgta hai ki yrr ikdam chhotu su jaan ho meri mtlb yrr dekho khudko kitni pyari lg rhi ho yrr i love you so kuch aap pyari is aai life bhi pyari bna diye♥️."
     },
     {
        image: "https://i.postimg.cc/fbwFK4xr/IMG-20250820-150716-015-2.jpg",
        text: "yrr dekh rhe ho apne hubby ki sakti gaun se idhar aate hi sabse phle aapse milne ka plan banaya bike arrange kra aapko to efforts hi nhi dikhai dete🥲."
     },
     {
        image: "https://i.postimg.cc/WzVqYk4K/IMG-20250114-132403-625.jpg",
        text: "in lamho mai yrr hum roye bht hai leking jab bhi pas aate hai to pta nhi kaise hasne lgte hai yrr mtlb hamari jodi yrr hdd se jyda storng hai aur rhni bhi chahiye jaan🥺."
     },
     {
         image: "https://i.postimg.cc/kGy60gVL/IMG-20240406-154014-406.jpg",
         text: "yrr heavy food mai ye hamara last din tha yrr sach batau to heavy food ne hi hamare andar ka pyar aur jataya hai itna jo hum ghul mil gye hai heavy food ki wajah se thank you yrr♥️."
     },
     {
         image: "https://i.postimg.cc/WzVqYk45/IMG-20241012-WA0007.jpg",
         text: "bhle hi hamari ladai ho gyi thi lekin fir bhi aap mera din bna diye the yrr aap darte ho kitna pyar krte ho meri sari glti maaf kr do yrr i love you🥺."
     },
     {
         image: "https://i.postimg.cc/1XSV7qty/DSC-0196-2.jpg",
         text: "yrr hamari sari mulakat kitni awesome rhi hai yrr mai in sbki yaad dila rha hu to bht khusi ho rhi hai sagun hamare purane din bhi amazing rhe hai❤️."
     },
];

// ===================================================
// ===== AB NEECHE KE CODE KO CHANGE NA KAREIN =======
// ===================================================

// Login Page Logic
function checkPassword() {
    const password = document.getElementById('password').value;
    const errorMessage = document.getElementById('error-message');

    if (password === 'pglet baby') {
        document.getElementById('login-page').style.display = 'none';
        document.getElementById('gallery-page').style.display = 'flex';
        loadGallery(); // Start gallery after successful login
    } else {
        errorMessage.textContent = 'Gadhi ho kya? Sahi password daalo! 🥲';
        setTimeout(() => {
            errorMessage.textContent = '';
        }, 3000);
    }
}

// Emoji Animation Logic
document.addEventListener('DOMContentLoaded', () => {
    const emojiContainer = document.getElementById('emoji-container');
    const emojis = ['😘', '🤣', '🫣', '😂', '❤️', '😉', '😑', '😫', '💗', '♥️', '❣️', '💞', '😵‍💫', '🫀', '🎂', '😝', '😜', '💐'];
    const emojiCount = 200;

    for (let i = 0; i < emojiCount; i++) {
        let emoji = document.createElement('div');
        emoji.classList.add('emoji');
        emoji.innerText = emojis[Math.floor(Math.random() * emojis.length)];
        emoji.style.left = Math.random() * 100 + 'vw';
        emoji.style.animationDuration = (Math.random() * 8 + 7) + 's'; // 7 to 15 seconds
        emoji.style.animationDelay = Math.random() * 5 + 's';
        emojiContainer.appendChild(emoji);
    }
});


// Gallery Logic
let currentImageIndex = 0;
const galleryImage = document.getElementById('gallery-image');
const galleryText = document.getElementById('gallery-text');
const nextBtn = document.getElementById('next-btn');

function loadGallery() {
    if (galleryData.length > 0) {
        showImage(currentImageIndex);
    }
}

function showImage(index) {
    galleryImage.src = galleryData[index].image;
    galleryText.textContent = galleryData[index].text;
    // Image element ko target karein
    const imgElement = document.getElementById('gallery-image');
    
    // Animation ko reset karne ke liye:
    // Pehle existing animation ko remove karo (agar chal rahi ho to)
    imgElement.style.animation = 'none';
    // Phir thode der baad animation ko dubara set karo
    // Isse browser ko lagta hai ki yeh ek naya animation hai aur woh use dobara chala deta hai.
    void imgElement.offsetWidth; // Force reflow (browser ko render karne ke liye force karta hai)
    imgElement.style.animation = 'fadeInImage 0.8s ease-out forwards';

    // Image source aur text update karein
    imgElement.src = galleryData[index].image;
    galleryText.textContent = galleryData[index].text;
    // ▼▼▼ TEXT ANIMATION KA LOGIC ADD KAREIN ▼▼▼
    galleryText.style.animation = 'none';
    void galleryText.offsetWidth; // Browser ko reset ke liye force karein
    galleryText.style.animation = 'slideUpFadeIn 0.8s ease-out forwards';

    // Image source aur text update karein (yeh bhi pehle se hai)
    galleryImage.src = galleryData[index].image;
    galleryText.textContent = galleryData[index].text;
}

function nextImage() {
    currentImageIndex++;
    if (currentImageIndex < galleryData.length) {
        showImage(currentImageIndex);
    } else {
        // Jab saari photos khatam ho jayein
        galleryImage.style.display = 'none';
        galleryText.innerHTML = "yrr aapka pyar to mujhe cording sikha diya😂 <br> phle bhi krta tha lekin sab faild ho jate the lekin ye wala succes hua yrr🫣 <br> sach mai aapka har birthday mere liye bht jyda hi special rhta hai❣️ <br> aaj ghumne ja rhe hai ikdam achhe se pyar jatane ka dil hai lekin jaan pta hai hume PVR ke andar tak alg alg jana hoga mama ka kaam wahi hai sorry jaanu. ❤️<br>Happy Birthday Once Again, My Love!";
        nextBtn.style.display = 'none';
    }
}
