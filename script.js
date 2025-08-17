
const coin = document.getElementById('coin');
const flipButton = document.getElementById('flip-button');
const result = document.getElementById('result');

function flipCoin() {
    const randomNumber = Math.random();
    const isHeads = randomNumber < 0.5;

    coin.classList.add('flipping');
    result.textContent = 'Flipping...';

    const finalRotation = isHeads ? 1800 : 1960; // 1800 for heads, 1960 for tails

    coin.addEventListener('animationend', () => {
        coin.classList.remove('flipping');
        result.textContent = isHeads ? 'Heads' : 'Tails';
        coin.classList.remove('flipping');
    });

    coin.style.setProperty('--final-rotation', `${finalRotation}deg`);
}

flipButton.addEventListener('click', flipCoin);
