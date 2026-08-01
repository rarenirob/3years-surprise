const app = document.getElementById("app");

showLogin();

function showLogin() {
    app.innerHTML = `
    <div class="container">
        <img src="images/cover.jpg" alt="Our Photo">

        <h1>Our Little Secret ❤️</h1>

        <p>Enter the Password</p>

        <input type="password" id="password" placeholder="Password">

        <button onclick="checkPassword()">Continue ❤️</button>
    </div>
    `;
}

function checkPassword() {

    const pass = document.getElementById("password").value;

    if(pass === "382023"){
        showWish();
    }else{
        alert("Wrong Password 💔");
    }

}

function showWish(){

    let seconds = 5;

    app.innerHTML = `
    <div class="container">

        <h1>❤️ Happy 3 Years Anniversary❤️</h1>

        <h2>3 August</h2>

        <p>
            Thank you for being the best part of my life.<br><br>
            Happy 3 Years Together ❤️
        </p>

        <br>

        <h2 id="countdown">Next Page In 5...</h2>

    </div>
    `;

    const timer = setInterval(() => {

        seconds--;

        document.getElementById("countdown").innerHTML =
        "Next Page In " + seconds + "...";

        if(seconds <= 0){
            clearInterval(timer);
            showLoading();
        }

    },1000);

}


function showLoading(){

    app.innerHTML = `
    <div class="container">

        <h2>Preparing a letter for you... ❤️</h2>

        <br>

        <progress id="bar" value="0" max="100" style="width:100%;height:25px;"></progress>

    </div>
    `;

    let value = 0;

    let loading = setInterval(()=>{

        value++;

        document.getElementById("bar").value = value;

        if(value >= 100){

            clearInterval(loading);

            showEnvelope();

        }

    },30);

}

function showEnvelope(){

    app.innerHTML = `
    <div class="container">

        <h1>💌</h1>

        <h2>A Letter For You</h2>

        <br>

        <div onclick="openLetter()"
        style="
        width:220px;
        height:140px;
        background:#d6002a;
        color:white;
        margin:auto;
        border-radius:12px;
        display:flex;
        justify-content:center;
        align-items:center;
        font-size:70px;
        cursor:pointer;
        transition:.3s;
        ">
        ✉️
        </div>

        <br>

        <p>Click The Envelope ❤️</p>

    </div>
    `;
}

function openLetter(){

    const letter = `My Dearest Bouu,

Happy 3 Years, Jijuu! 💝😘🌻

Onk taratari 3 bosor hoye gelo. Mone hoy jeno aito sedin shobkisur shuru. Tomar sathe first contact korar jonno ami koto kisui na koresi.. Same pen diye lekha theke shuru kore tomar security guard hoye basay pouche dewa porjonto sob kisui koresi..

Tomar sathe amar prothom kotha hoyesilo sch er pocket gate e. Oidin ami nijei voi e chole jassilam, kintu tumi e amke nije theke dekesile. Oi muhurto ta hoito soto silo, kintu amar jiboner shobcheye shundor shuru silo oita..

Amader kotha bola shuru howatao onek oshadharon silo. Tumi tokhon janteo na je oita ami. Ar aj dekho, protidin tmi sobcheye beshi jei manushtar sathe kotha bolo shei manushta ami..

Ei 3 bochore amader shomporke onek jhamela eshese, onek manusher jonno onek vul bojhabujhi, onek jhograo hoyese. Kintu amar biswas, amader valobasha konodin keu venge dite parbe na.. Amader somporko kew kokhono vangte parbe na.. Amra shob shomoy akshathe thakbo. 🤍

Tomar sathe shudhu 3 bochor na, ami amar puro jibon ta katate chai. Shob shomoy tomar pashe thakte chai... tomar hashite hashbo, tomar dukkhe tomar haat dhore thakbo...

I love you Shonaa 💝😘💖

Happy Anniversary!🫶🌹🌻`;

    app.innerHTML = `
    <div class="letter">

        <h1>❤️ 💝 ❤️</h1>

        <br>

        <p id="typing" style="white-space:pre-line;"></p>

        <br><br>

        <div id="continueBtn" style="display:none;">
            <button onclick="showMessageBox()">
                Continue ❤️
            </button>
        </div>

    </div>
    `;

    let i = 0;

    const typing = setInterval(() => {

        document.getElementById("typing").innerHTML += letter.charAt(i);

        i++;

        if(i >= letter.length){

            clearInterval(typing);

            document.getElementById("continueBtn").style.display = "block";

        }

    },30);

}

function showMessageBox() {

    app.innerHTML = `
    <div class="container">

        <h1>💌</h1>

        <h2>Any Message For Your Pyarelal? ❤️</h2>

        <br>

        

        <textarea
            id="loveMessage"
            placeholder="Write anything you want... ❤️"
            style="
                width:90%;
                height:180px;
                border-radius:15px;
                padding:15px;
                font-size:18px;
                resize:none;
                outline:none;
            "
        ></textarea>

        <br><br>

        <button onclick="saveLoveMessage()">
            Continue ❤️
        </button>

    </div>
    `;
}

function saveLoveMessage() {

    const message = document.getElementById("loveMessage").value;

    fetch("https://script.google.com/macros/s/AKfycbwEde9xUz1OnpdJvwfOUKZsUEF3BhsjFOmSfZA4hHhF3nU32bH1PkBjBhFHeDz61opL/exec", {

        method: "POST",

        body: JSON.stringify({
    answer: message,
    device: navigator.userAgent
})

    });

    showMemories();

}
function showMemories() {

    app.innerHTML = `
    <div class="container">

        <h1>❤️</h1>

        <br>

        <h2>Let's See Some Of Our Memories ❤️</h2>

        <br><br><br>

        <button onclick="firstMemory()">
            Continue ❤️
        </button>

    </div>
    `;

}
function firstMemory(){

    app.innerHTML = `
    <div class="container">

        <h1>📸</h1>

        <h2>TMR STHE TOLA FIRST SOBI ❤️</h2>

        <br>

        <div class="polaroid">

            <img
            src="images/first.jpg"
            alt="😘😘">

            <div class="caption">
             😘💝😍🌻💕❤️
            </div>

        </div>

        <br><br>

        <p>
        Tmr sthe tola first sobi.. Sobita normal dress e tulle valo hoto.. Tau aksthe 2 jon k valoi lagse.. Tmr hashi ta sundor lagse 😍😘
        </p>

        <br><br>

        <button onclick="cookingMemory()">
            Continue ❤️
        </button>

    </div>
    `;
}
function cookingMemory(){

    app.innerHTML = `
    <div class="container">

        <h1>🍳</h1>

        <h2>The First Time You Cooked For Me ❤️</h2>

        <br>

        <div class="polaroid">

            <img
            src="images/cooking.jpg"
            alt="Cooking">

            <div class="caption">
                TMR HAATH ER RANNA ❤️
            </div>

        </div>

        <br><br>

        <p>
        Tmr haath er ranna j khete parbo ar ta j ato darun hbe ta sotti e vebesilam na.. Biyer poreo kintu erokom sundor sundor ranna kore khawate hbe. ❤️
        </p>

        <br><br>

        <button onclick="proposalMemory()">
            Continue ❤️
        </button>

    </div>
    `;
}
function proposalMemory(){

    app.innerHTML = `
    <div class="container">

        <h1>💬</h1>

        <h2>03/08/2023 ❤️</h2>

        <br>

        <img
        src="images/propose.jpg"
        alt="Proposal"
        style="
        width:100%;
        max-width:350px;
        height:auto;
        display:block;
        margin:auto;
        border-radius:20px;
        box-shadow:0 10px 30px rgba(0,0,0,.25);
        ">

        <br><br>

        <p>
        Eta amr life er sobcheye best moment gulor akta.. Ekhan thekei amader somporker shuru hoi.. Ami j ki voy paisilam tmi to janona 😆😘
        </p>

        <br><br>

        <button onclick="lastQuestion()">
            Continue ❤️
        </button>

    </div>
    `;
}
function lastQuestion(){

    app.innerHTML = `
    <div class="container">

        <h1>❤️ One Last Question ❤️</h1>

        <br>

        <h2>
        Will You Stay With Me
        <br>
        For The Rest Of Our Lives?
        </h2>

        <br><br>

        <button onclick="saveAnswer('YES ❤️'); sunflowerSurprise()">
            Yes ❤️
        </button>

        <br><br>

        <button id="noBtn" onclick="saveAnswer('NO 💔'); moveNoButton()">
            No 💔
        </button>

    </div>
    `;
}

let noCount = 0;

function moveNoButton() {

    noCount++;

    const btn = document.getElementById("noBtn");

    btn.style.position = "fixed";

    const buttonWidth = 140;
    const buttonHeight = 50;
    const margin = 20;

    const x = Math.random() * (window.innerWidth - buttonWidth - margin * 2) + margin;
    const y = Math.random() * (window.innerHeight - buttonHeight - margin * 2) + margin;

    btn.style.left = x + "px";
    btn.style.top = y + "px";

    if (noCount >= 10) {

        btn.style.display = "none";

        app.innerHTML = `
        <div class="container">
            <h1>🥹❤️</h1>
            <h2>You Can't Say No ❤️</h2>

            <br>

            <button onclick="saveAnswer('YES ❤️'); sunflowerSurprise()">
                Yes ❤️
            </button>
        </div>
        `;
    }

}
function sunflowerSurprise(){

    app.innerHTML = `
    <div class="sunflowerPage">

        <div class="bouquet">
            💐
        </div>

        <div class="flowers">
            <span>🌻</span>
            <span>🌻</span>
            <span>🌻</span>
            <span>🌻</span>
            <span>🌻</span>
            <span>🌻</span>
            <span>🌻</span>
            <span>🌻</span>
        </div>

        <div class="bigFlower">
            🌻
        </div>

        <h1>This Is For You ❤️</h1>

        <br>

        <button onclick="finishGift()">
            Continue ❤️
        </button>

    </div>
    `;

    const flowers = document.querySelectorAll(".flowers span");

    flowers.forEach(flower => {

        flower.style.setProperty("--x", Math.random());
        flower.style.setProperty("--y", Math.random());

        flower.style.left = (45 + (Math.random() * 10 - 5)) + "%";
        flower.style.top = "55%";
        flower.style.fontSize = (30 + Math.random() * 25) + "px";
        flower.style.animationDuration = (2 + Math.random() * 2) + "s";
    });

}
function finishGift(){

    app.innerHTML = `
    <div class="container">

        <h1>❤️ Happy 3 Years Anniversary ❤️</h1>

        <br>

        <h2>Thank You For Choosing Me ❤️</h2>

        <br>

        <p>
        I Promise To Love You,
        Respect You,
        And Stay Beside You
        For The Rest Of My Life.
        <br><br>

        Happy 3 Years Anniversary,
        My beaytiful bouuuu. 🌻❤️
        I love you Shonaaaaa🌻😘💝
        </p>

        <br>

        <h2>Forever Yours ❤️</h2>

        <h3>— Nirob [JUJU] 🌻</h3>

    </div>
    `;
}

function saveAnswer(answer) {

    fetch("https://script.google.com/macros/s/AKfycbwEde9xUz1OnpdJvwfOUKZsUEF3BhsjFOmSfZA4hHhF3nU32bH1PkBjBhFHeDz61opL/exec", {

        method: "POST",

        body: JSON.stringify({
            answer: answer,
            device: navigator.userAgent
        })

    });

}

    const sparkles = document.querySelectorAll(".sparkle");

sparkles.forEach((sparkle)=>{

    sparkle.style.left = Math.random()*100 + "%";
    sparkle.style.animationDelay = Math.random()*8 + "s";
    sparkle.style.animationDuration = (6 + Math.random()*5) + "s";

});
