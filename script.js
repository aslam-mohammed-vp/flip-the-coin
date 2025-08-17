
const coin = document.getElementById('coin');
const flipButton = document.getElementById('flip-button');
const result = document.getElementById('result');

function flipCoin() {
    const randomNumber = Math.random();
    const isHeads = randomNumber < 0.5;

    coin.classList.remove('flipping');

    result.textContent = 'Flipping...';

    const finalRotation = isHeads ? 1800 : 1960; // 1800 for heads, 1960 for tails

    void coin.offsetWidth; // Trigger reflow to restart the animation
    coin.classList.add('flipping');
    coin.addEventListener('animationend', () => {
        result.textContent = isHeads ? 'Heads' : 'Tails';
    });

    coin.style.setProperty('--final-rotation', `${finalRotation}deg`);
}

flipButton.addEventListener('click', flipCoin);
