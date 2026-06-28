const chicken = document.getElementById("chicken");
const bamboo = document.getElementById("bamboo");
const scoreText = document.getElementById("score");
const jumpBtn = document.getElementById("jumpBtn");

let jumping = false;
let score = 0;
let bambooX = 900;

function jump(){

    if(jumping) return;

    jumping = true;

    let up = 0;

    let jumpUp = setInterval(function(){

        up += 5;

        chicken.style.bottom = up + "px";

        if(up >= 120){

            clearInterval(jumpUp);

            let fall = setInterval(function(){

                up -=5;

                chicken.style.bottom = up + "px";

                if(up<=0){

                    clearInterval(fall);

                    jumping=false;

                }

            },20);

        }

    },20);

}

document.addEventListener("keydown",function(e){

    if(e.code==="Space" || e.code==="ArrowUp"){

        jump();

    }

});

jumpBtn.addEventListener("click",jump);

document.getElementById("game").addEventListener("touchstart",jump);

function gameLoop(){

    bambooX-=5;

    bamboo.style.left=bambooX+"px";

    if(bambooX<-40){

        bambooX=900;

        score++;

        scoreText.innerHTML="Score: "+score;

    }

    let chickenBottom=parseInt(chicken.style.bottom)||0;

    if(bambooX<110 && bambooX>50 && chickenBottom<70){

        alert("Game Over!\nScore: "+score);

        location.reload();

    }

}

setInterval(gameLoop,20);