const mainMenu = document.getElementById('mainMenu');
const startGameBtn = document.getElementById('startGame');
const gameContainer = document.getElementById('gameContainer');

// start game

startGameBtn.addEventListener('click', function() {
    mainMenu.style.display = 'none';
    gameContainer.style.display = 'block';
});