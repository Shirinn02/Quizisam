let currentQuestion = 0;

const questions = [
    {
        q: "What makes Nish the mostt happiest?",
        options: ["Long Drive", "Cuddles", "Chikki bite", "Ninnii"],
        answer: 2
    },
    {
        q: "What is Nish’s fav book?",
        options: [
            "50 shades of gray",
            "50 ways to make Sam baby happy",
            "The Alchemist",
            "The great gatsby"
        ],
        answer: 1
    },
    {
        q: "Who is Nish’s fav baby?",
        options: [
            "Ayizah baby",
            "ANY BABY IN THE WORLD",
            "Her only bubuuu baccha",
            "She hates baby"
        ],
        answer: 2
    },
    {
        q: "What’s her fav thing to do together with Sam?",
        options: [
            "Gandi harkatein",
            "Fight",
            "Video calls",
            "Anything with Sam’s full attention"
        ],
        answer: 3
    },
    {
        q: "If Nish gets to kill somebody, who would it be?",
        options: [
            "Ykykykyk",
            "She is just a baby",
            "She won’t",
            "She don’t need to, Sam will do it for her"
        ],
        answer: 3
    }
];

function startQuiz() {
    document.getElementById("intro").classList.add("hidden");
    document.getElementById("quiz").classList.remove("hidden");
    loadQuestion();
}

function loadQuestion() {
    const q = questions[currentQuestion];
    document.getElementById("question").innerText = q.q;

    const optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";

    q.options.forEach((opt, index) => {
        const div = document.createElement("div");
        div.className = "option";
        div.innerText = opt;
        div.onclick = () => checkAnswer(index);
        optionsDiv.appendChild(div);
    });

    document.getElementById("message").innerText = "";
}

function checkAnswer(selected) {
    const msg = document.getElementById("message");

    if (selected === questions[currentQuestion].answer) {
        msg.innerText = "awwwhh! Good job 💖";
        msg.style.animation = "popIn 0.5s ease";

        // hearts
        for (let i = 0; i < 6; i++) {
            const heart = document.createElement("div");
            heart.className = "heart";
            heart.innerText = "💗";
            heart.style.left = Math.random() * 100 + "vw";
            document.body.appendChild(heart);
            setTimeout(() => heart.remove(), 2000);
        }

        setTimeout(() => {
            currentQuestion++;
            if (currentQuestion < questions.length) {
                loadQuestion();
            } else {
                document.getElementById("quiz").classList.add("hidden");
                document.getElementById("reward").classList.remove("hidden");
            }
        }, 1200);

    } else {
        msg.innerText = "oops! Try again or Nish will kill you 😈";
    }
}

function showFinal() {
    document.getElementById("reward").classList.add("hidden");
    document.getElementById("final").classList.remove("hidden");

    for (let i = 0; i < 14; i++) {
        const sparkle = document.createElement("div");
        sparkle.className = "sparkle";
        sparkle.innerText = "✨";
        sparkle.style.left = Math.random() * 100 + "vw";
        sparkle.style.top = Math.random() * 100 + "vh";
        document.body.appendChild(sparkle);
        setTimeout(() => sparkle.remove(), 1500);
    }
}