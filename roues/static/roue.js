
const canvas = document.getElementById("wheel");
const ctx = canvas.getContext("2d");

const button = document.getElementById("spinButton");
const result = document.getElementById("result");

const loginBox = document.getElementById("loginBox");
const continueButton = document.getElementById("continueButton");


/*
    Récompenses fictives
*/

const rewards = [
    "💎 10 Diamants",
    "💎 25 Diamants",
    "💎 50 Diamants",
    "🎁 Coffre mystère",
    "💎 100 Diamants",
    "⭐ Bonus XP",
    "💎 250 Diamants",
    "😢 Rien cette fois"
];


const colors = [
    "#ff3d71",
    "#6c5ce7",
    "#00b894",
    "#0984e3",
    "#fdcb6e",
    "#e17055",
    "#00cec9",
    "#a29bfe"
];


const center = 210;
const radius = 200;

let rotation = 0;
let spinning = false;


/*
    Dessiner la roue
*/

function drawWheel() {

    const slice =
        (Math.PI * 2) / rewards.length;

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );


    rewards.forEach((reward, i) => {

        const start =
            i * slice;

        const end =
            start + slice;


        // Secteur

        ctx.beginPath();

        ctx.moveTo(
            center,
            center
        );

        ctx.arc(
            center,
            center,
            radius,
            start,
            end
        );

        ctx.closePath();


        ctx.fillStyle =
            colors[i];

        ctx.fill();


        // Bordure

        ctx.strokeStyle =
            "rgba(255,255,255,0.5)";

        ctx.lineWidth = 2;

        ctx.stroke();


        // Texte

        ctx.save();

        ctx.translate(
            center,
            center
        );

        ctx.rotate(
            start + slice / 2
        );


        ctx.textAlign = "right";

        ctx.fillStyle = "white";

        ctx.font =
            "bold 15px Arial";

        ctx.shadowColor =
            "rgba(0,0,0,0.5)";

        ctx.shadowBlur = 4;


        ctx.fillText(
            reward,
            radius - 15,
            5
        );


        ctx.restore();

    });

}


drawWheel();


/*
    Tourner la roue
*/

button.addEventListener(
    "click",
    () => {

        if (spinning) {
            return;
        }


        spinning = true;

        button.disabled = true;


        loginBox.classList.remove(
            "visible"
        );


        result.innerHTML = `
            <span>🎰</span>
            <p>La roue tourne...</p>
        `;


        /*
            Nombre de tours
            + angle aléatoire
        */

        const extraTurns =
            5 + Math.floor(
                Math.random() * 4
            );


        const randomAngle =
            Math.floor(
                Math.random() * 360
            );


        rotation +=
            extraTurns * 360 +
            randomAngle;


        canvas.style.transform =
            `rotate(${rotation}deg)`;


        /*
            Attendre la fin
            de l'animation
        */

        setTimeout(
            () => {

                const normalized =
                    rotation % 360;


                const slice =
                    360 / rewards.length;


                const index =
                    Math.floor(
                        (
                            360 -
                            normalized +
                            slice / 2
                        ) % 360 / slice
                    );


                const reward =
                    rewards[index];


                result.innerHTML = `
                    <span>🎉</span>

                    <p>
                        ${reward}
                    </p>
                `;


                /*
                    Si la récompense
                    contient des diamants,
                    afficher le bouton.
                */

                if (
                    reward.includes("Diamants")
                ) {

                    result.innerHTML += `
                        <button
                            class="claim-button"
                            id="claimButton">

                            💎 Obtenir ma récompense

                        </button>
                    `;


                    const claimButton =
                        document.getElementById(
                            "claimButton"
                        );


                    claimButton.addEventListener(
                        "click",
                        showDemoLogin
                    );

                }


                button.disabled = false;

                spinning = false;

            },
            5000
        );

    }
);


/*
    Afficher la connexion
    de démonstration
*/

function showDemoLogin() {

    loginBox.classList.add(
        "visible"
    );


    loginBox.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

}
;

