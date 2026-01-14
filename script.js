let scale = 1;

function noClick() {
    const yesButton = document.querySelector(".yes");
    const noButton = document.querySelector(".no");
    const container = document.querySelector(".container");

    // 1️⃣ Zvětšení tlačítka Ano
    scale += 0.3;
    yesButton.style.transform = `scale(${scale})`;

    // 2️⃣ Utíkající tlačítko Ne
    const containerWidth = container.clientWidth;
    const containerHeight = container.clientHeight;
    const noWidth = noButton.offsetWidth;
    const noHeight = noButton.offsetHeight;

    const maxX = containerWidth - noWidth;
    const maxY = containerHeight - noHeight;

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    noButton.style.left = x + "px";
    noButton.style.top = y + "px";

    // 3️⃣ Kontrola překrytí Ano
    const yesRect = yesButton.getBoundingClientRect();
    const noRect = noButton.getBoundingClientRect();

    // jednoduché překrytí: pokud Ano zasahuje Ne, přesun Ne trochu jinam
    if (
        yesRect.right > noRect.left &&
        yesRect.left < noRect.right &&
        yesRect.bottom > noRect.top &&
        yesRect.top < noRect.bottom
    ) {
        // přesun Ne trochu dolů
        noButton.style.top = Math.min(maxY, y + 50) + "px";
    }
}

function yesClick() {
    const container = document.querySelector(".container");

    container.innerHTML = `
        <h1>
            Tohle bude náš první společný valentýn a jen ti chci říct,
            že pro mě znamenáš nesmírně moc a opravdu tě miluju ❤️
        </h1>
    `;
}