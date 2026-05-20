const unlockBtn = document.getElementById("unlockBtn");
const codeInput = document.getElementById("codeInput");
const terminal = document.getElementById("terminal");

const secretCodes = [
    "te quiero mucho mi niña hermosa",
];

let unlocked = false;

unlockBtn.addEventListener("click", ()=>{

    const value = codeInput.value.toLowerCase().trim();

    createLine("> Analizando código...");

    setTimeout(()=>{

        if(secretCodes.includes(value)){

            if(unlocked) return;

            unlocked = true;

            createLine("> Acceso concedido 💖");
            createLine("> Desbloqueando emociones...");
            createLine("> Ella ha entrado a tu corazón ✨");
            createLine("> Sistema desbloqueado correctamente 💕");

            launchHearts();

            glitchEffect();

            finalMessage();

        }else{

            createLine("> Código incorrecto ❌");
            createLine("> El corazón sigue protegido 🔒");

            shakeInput();

        }

    },1000);

});

/* TERMINAL */

function createLine(text){

    const div = document.createElement("div");

    div.classList.add("line");

    div.innerText = text;

    terminal.appendChild(div);

    terminal.scrollTop = terminal.scrollHeight;

}

/* HEARTS */

function launchHearts(){

    for(let i=0;i<60;i++){

        setTimeout(()=>{

            const heart = document.createElement("div");

            heart.classList.add("heart");

            heart.innerHTML = "💖";

            heart.style.left = Math.random()*window.innerWidth+"px";

            heart.style.bottom = "-50px";

            heart.style.fontSize = Math.random()*25+20+"px";

            document.body.appendChild(heart);

            setTimeout(()=>{
                heart.remove();
            },4000);

        },i*80);

    }

}

/* SHAKE */

function shakeInput(){

    codeInput.animate([
        {transform:"translateX(0px)"},
        {transform:"translateX(-10px)"},
        {transform:"translateX(10px)"},
        {transform:"translateX(-10px)"},
        {transform:"translateX(0px)"}
    ],{
        duration:400
    });

}

/* GLITCH */

function glitchEffect(){

    document.body.animate([
        {filter:"brightness(1)"},
        {filter:"brightness(2)"},
        {filter:"brightness(1)"}
    ],{
        duration:400,
        iterations:3
    });

}

/* MENSAJE FINAL */

function finalMessage(){

    setTimeout(()=>{

        createLine(" ");
        createLine("> Mensaje oculto encontrado...");
        createLine("> 'Eres la mejor parte de mis días y siempre lo estarás, un besito para ti mi reina 💗'");

    },2500);

}