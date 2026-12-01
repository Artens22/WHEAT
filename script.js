function checkCode() {

    const enteredCode = document.getElementById("secretCode").value;
    const correctCode = "KatyandArtem=love";

    if (enteredCode === correctCode) {

        // Скрываем экран с паролем
        document.getElementById("passwordBox").style.display = "none";

        // Показываем экран START
        document.getElementById("startScreen").style.display = "block";

    } else {

        document.getElementById("message").textContent =
            "Wrong code. Try again ❤️";

    }
}


// Функция для кнопки START
function startLove() {

    // Скрываем кнопку START
    document.getElementById("startScreen").style.display = "none";

    // Скрываем заголовок и экран входа
    document.querySelector(".container").style.display = "none";

    // Показываем экран сердца
    const loveScreen = document.getElementById("loveScreen");

    loveScreen.style.display = "flex";
    drawHeart();

}
function drawHeart() {

    const canvas = document.getElementById("heartCanvas");
    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    const size = Math.min(canvas.width, canvas.height) * 0.015;

    const particles = [];

    // Создаём 9000 песчинок внутри сердца
    for (let i = 0; i < 9000; i++) {

        const t = Math.random() * Math.PI * 2;

        // Формула первоначальной формы сердца
        const heartX = 16 * Math.pow(Math.sin(t), 3);

        const heartY =
            13 * Math.cos(t) -
            5 * Math.cos(2 * t) -
            2 * Math.cos(3 * t) -
            Math.cos(4 * t);

        // Заполняем внутреннюю часть сердца
        const fill = Math.sqrt(Math.random());

        particles.push({

            x: centerX + heartX * fill * size,
            y: centerY - heartY * fill * size,

            startX: Math.random() * canvas.width,
            startY: Math.random() * canvas.height,

            progress: 0,

            particleSize: Math.random() * 2.5 + 1.2

        });

    }

    // Анимация песчинок
    ctx.shadowBlur = 0;
    function animate() {

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        let finished = true;

        particles.forEach(p => {

            if (p.progress < 1) {

                p.progress += 0.012;
                finished = false;

            }

            // Плавное движение
            const ease = 1 - Math.pow(1 - p.progress, 3);

            const currentX =
                p.startX + (p.x - p.startX) * ease;

            const currentY =
                p.startY + (p.y - p.startY) * ease;

            // Красные песчинки
            // Красное свечение песчинок


            ctx.fillStyle = "#ff1744";

            ctx.fillRect(
                currentX,
                currentY,
                p.particleSize,
                p.particleSize
            );

        });

        if (!finished) {

            requestAnimationFrame(animate);

        } else {

            canvas.classList.add("beating");

            document.querySelector(".love-screen h2")
                .classList.add("beating");

        }


    }

    animate();

}