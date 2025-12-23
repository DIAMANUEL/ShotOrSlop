// Game state
let gameState = {
    score: 0,
    correct: 0,
    incorrect: 0,
    currentImage: null,
    currentAnswer: null,
    usedImageIds: new Set()
};

// DOM elements
const imageElement = document.getElementById('game-image');
const humanBtn = document.getElementById('human-btn');
const aiBtn = document.getElementById('ai-btn');
const resultDiv = document.getElementById('result');
const scoreElement = document.getElementById('score');
const correctElement = document.getElementById('correct');
const incorrectElement = document.getElementById('incorrect');

// Initialize game
document.addEventListener('DOMContentLoaded', () => {
    loadNewImage();
    
    // Event listeners
    humanBtn.addEventListener('click', () => checkAnswer('human'));
    aiBtn.addEventListener('click', () => checkAnswer('ai'));
});
// Load a new image
async function loadNewImage() {
    try {
        // Randomly choose between human or AI image
        const isHuman = Math.random() > 0.5;
        
        if (isHuman) {
            // Use static.photos with people category for human images
            const seed = Math.floor(Math.random() * 1000);
            imageElement.src = `http://static.photos/people/640x360/${seed}`;
            gameState.currentImage = `http://static.photos/people/640x360/${seed}`;
            gameState.currentAnswer = 'human';
        } else {
            // Use static.photos with technology category for AI images
            const seed = Math.floor(Math.random() * 1000);
            imageElement.src = `http://static.photos/technology/640x360/${seed}`;
            gameState.currentImage = `http://static.photos/technology/640x360/${seed}`;
            gameState.currentAnswer = 'ai';
        }
        
        // Add error handler for the image
        imageElement.onerror = () => {
            console.log('Image failed to load, using fallback');
            const fallbackImages = [
                { src: 'http://static.photos/people/640x360', answer: 'human' },
                { src: 'http://static.photos/technology/640x360', answer: 'ai' }
            ];
            const randomImage = fallbackImages[Math.floor(Math.random() * fallbackImages.length)];
            imageElement.src = randomImage.src;
            gameState.currentImage = randomImage.src;
            gameState.currentAnswer = randomImage.answer;
        };
        
        // Reset UI
        resultDiv.classList.add('hidden');
        resultDiv.classList.remove('correct-answer', 'wrong-answer');
    } catch (error) {
        console.error('Error loading image:', error);
        // Fallback to local images if API fails
        const fallbackImages = [
            { src: 'http://static.photos/people/640x360', answer: 'human' },
            { src: 'http://static.photos/technology/640x360', answer: 'ai' }
        ];
        const randomImage = fallbackImages[Math.floor(Math.random() * fallbackImages.length)];
        imageElement.src = randomImage.src;
        gameState.currentImage = randomImage.src;
        gameState.currentAnswer = randomImage.answer;
    }
}
// Check user's answer
function checkAnswer(userAnswer) {
    // Disable buttons during answer processing
    humanBtn.disabled = true;
    aiBtn.disabled = true;
    
const isCorrect = userAnswer === gameState.currentAnswer;
    
    if (isCorrect) {
        gameState.score += 10;
        gameState.correct++;
        resultDiv.textContent = '✅ Correct! Well done!';
        resultDiv.classList.add('correct-answer');
    } else {
        gameState.incorrect++;
        resultDiv.textContent = `❌ Wrong! This was ${gameState.currentAnswer === 'human' ? 'a real human photo' : 'AI generated'}.`;
        resultDiv.classList.add('wrong-answer');
    }
    
    // Update UI
    resultDiv.classList.remove('hidden');
    scoreElement.textContent = gameState.score;
    correctElement.textContent = gameState.correct;
    incorrectElement.textContent = gameState.incorrect;
    // Load new image after delay
    setTimeout(() => {
        loadNewImage();
        // Re-enable buttons after loading new image
        humanBtn.disabled = false;
        aiBtn.disabled = false;
    }, 2000);
}
