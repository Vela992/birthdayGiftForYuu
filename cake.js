let candleCount = 0;
const maxCandles = 21;
const cakeContainer = document.getElementById('cakeContainer');
const candleCountElement = document.getElementById('candleCount');
const nextButton = document.getElementById('nextButton');
let candlesBlown = false;

// Initially hide the next button
nextButton.style.display = 'none';

cakeContainer.addEventListener('click', function(event) {
    if (candleCount >= maxCandles || candlesBlown) {
        return;
    }

    const rect = cakeContainer.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const candle = document.createElement('div');
    candle.className = 'candle';
    candle.style.left = (x - 2.5) + 'px';
    candle.style.top = (y - 35) + 'px';

    const flame = document.createElement('div');
    flame.className = 'flame';

    candle.appendChild(flame);
    cakeContainer.appendChild(candle);

    candleCount++;
    candleCountElement.textContent = candleCount;
});

// Web Audio API to detect blowing sound
navigator.mediaDevices.getUserMedia({ audio: true })
  .then(stream => {
      const audioContext = new AudioContext();
      const analyser = audioContext.createAnalyser();
      const microphone = audioContext.createMediaStreamSource(stream);
      microphone.connect(analyser);
      analyser.fftSize = 512;
      const dataArray = new Uint8Array(analyser.frequencyBinCount);

      function detectBlow() {
        analyser.getByteFrequencyData(dataArray);
        let sum = 0;
        for (let i = 0; i < dataArray.length; i++) {
            sum += dataArray[i];
        }
        const average = sum / dataArray.length;

        if (average > 60 && !candlesBlown) {
            blowOutCandles();
        }

        requestAnimationFrame(detectBlow);
      }

      detectBlow();
  })
  .catch(err => {
      console.log('Microphone access denied or error:', err);
  });

function blowOutCandles() {
    candlesBlown = true;
    const flames = document.querySelectorAll('.flame');
    
    // First, extinguish all flames with a fade-out effect
    flames.forEach(f => {
        f.style.transition = 'all 0.5s ease-out';
        f.style.animation = 'none';
        f.style.background = 'rgba(0,0,0,0)';
        f.style.boxShadow = 'none';
        f.style.transform = 'scale(0)';
        f.style.opacity = '0';
    });

    // Wait for flames to completely fade out before showing celebration
    setTimeout(() => {
        createCelebration();
        nextButton.style.display = 'block';
    }, 800); // Wait 0.8 seconds for flames to fade out
}

function createCelebration() {
    const celebrationContainer = document.createElement('div');
    celebrationContainer.className = 'celebration';
    document.body.appendChild(celebrationContainer);

    // Create hearts and flowers
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            createParticle('heart');
            createParticle('flower');
            createParticle('star');
        }, i * 150);
    }
}

function createParticle(type) {
    const particle = document.createElement('div');
    particle.className = `particle ${type}`;
    
    if (type === 'heart') {
        particle.innerHTML = '❤️';
    } else if (type === 'flower') {
        particle.innerHTML = '🌸';
    } else {
        particle.innerHTML = '⭐';
    }
    
    particle.style.left = Math.random() * 100 + 'vw';
    particle.style.animationDuration = (Math.random() * 3 + 2) + 's';
    particle.style.fontSize = (Math.random() * 20 + 15) + 'px';
    particle.style.opacity = '0';
    
    document.querySelector('.celebration').appendChild(particle);
    
    // Fade in quickly
    setTimeout(() => {
        particle.style.transition = 'opacity 0.3s';
        particle.style.opacity = '1';
    }, 100);
    
    setTimeout(() => {
        particle.remove();
    }, 5000);
}
function createParticle(type) {
    const particle = document.createElement('div');
    particle.className = `particle ${type}`;
    
    if (type === 'heart') {
        particle.innerHTML = '❤️';
    } else if (type === 'flower') {
        particle.innerHTML = '🌸';
    } else {
        particle.innerHTML = '⭐';
    }
    
    particle.style.left = Math.random() * 100 + 'vw';
    particle.style.animationDuration = (Math.random() * 3 + 2) + 's';
    particle.style.fontSize = (Math.random() * 20 + 15) + 'px';
    particle.style.opacity = '0';
    
    document.querySelector('.celebration').appendChild(particle);
    
    // Fade in quickly
    setTimeout(() => {
        particle.style.transition = 'opacity 0.3s';
        particle.style.opacity = '1';
    }, 100);
    
    setTimeout(() => {
        particle.remove();
    }, 5000);
}

// Navigate to passcode.html when nextButton is clicked
nextButton.addEventListener('click', () => {
    window.location.href = 'passcode.html';
});
