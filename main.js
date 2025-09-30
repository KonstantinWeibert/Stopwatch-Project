// DOM-Elemente abrufen
const getTimer = document.querySelector('.js-time-count');

let timerTens = 0;
let timerSeconds = 0;
let timerMinutes = 0;

const startButton = document.querySelector('.js-button-start');
const pauseButton = document.querySelector('.js-button-pause');
const resetButton = document.querySelector('.js-button-reset');

let intervalId;      // ID für das Intervall, um es später zu stoppen
let runningTimer;    // Status, ob Timer läuft
let startTime;       // Zeitpunkt des Starts

// Lade gespeicherte Zeit aus localStorage
let elapsedTime = localStorage.getItem('elapsedTime');
elapsedTime = elapsedTime ? parseFloat(elapsedTime) : 0;

const timerBox = document.querySelector('.js-saved-time');
const removeTimeBtn = document.querySelector('.js-remove-time-button');

let savedTimeHTML = '';  // HTML für gespeicherte Zeiten
let count = 0;           // Anzahl gespeicherter Zeiten

// Zeige gespeicherte Zeit oder Standardwert
getTimer.innerHTML = localStorage.getItem('elapsedTimeHTML') || '00:00:00';


// Button-Events
startButton.addEventListener('click', start);
pauseButton.addEventListener('click', pause);
resetButton.addEventListener('click', reset);
removeTimeBtn.addEventListener('click', removeTime);


// Tastatursteuerung
document.body.addEventListener('keydown', (event) => {
  if (event.key === 's') {
    start();
  } else if (event.key === 'p') {
    pause();
  } else if (event.key === 'r') {
    reset();
  } else if (event.key === 't') {
    removeTime();
  }
});


// Timer-Funktion, wird alle 10ms aufgerufen
function runTimer() {
  intervalId = setInterval(() => {
    runningTimer = true;

    elapsedTime = Date.now() - startTime;

    let m = elapsedTime / (1000 * 60);
    timerMinutes = Math.floor(m);

    let s = (m - timerMinutes) * 60;
    timerSeconds = Math.floor(s);

    let ms = (s - timerSeconds) * 100
    timerTens = Math.floor(ms);
    
    // Formatierung auf doppelze Ziffern
    timerMinutes = doubleDigit(timerMinutes);
    timerSeconds = doubleDigit(timerSeconds);
    timerTens = doubleDigit(timerTens);

    getTimer.innerHTML = `${timerMinutes}:${timerSeconds}:${timerTens}`;

  }, 10);
}

// Hilfsfunktion für doppelte Ziffern
function doubleDigit(unit) {
  return (('0') + unit).length > 2 ? unit : '0' + unit;
}

// Startet den Timer oder speichert die aktuelle Zeit
function start() {
  if (pauseButton.innerHTML !== 'Continue' && !runningTimer) {
    startTime = Date.now() - elapsedTime;
    runTimer();
    
    startButton.classList.add('save-button');
    startButton.innerHTML = 'Save';

    } else if (runningTimer) { // everything for the save button
      timerBox.classList.add('saved-time');
      count++;

      if (count <= 15) {
        savedTimeHTML += `<p class="saved-time-para">${pad(count)}.${getTimer.innerHTML}</p>`;
      } else {
        alert('Maximale Anzahl von gespeicherten Zeiten erreicht.');
      }
      
      timerBox.innerHTML = savedTimeHTML;
      removeTimeBtn.style.display = 'block';
   }
}

// Pausiert oder setzt den Timer fort
function pause() {
  if (pauseButton.innerHTML === 'Pause' && runningTimer){
    clearInterval(intervalId);
    intervalId = null;
    
    elapsedTime = Date.now() - startTime;

    pauseButton.innerHTML = 'Continue';
    pauseButton.classList.add('continue-button');
    
    localStorage.setItem('elapsedTime', elapsedTime);
    localStorage.setItem('elapsedTimeHTML', getTimer.innerHTML);
    
  } else if (runningTimer) {
    startTime = Date.now() - elapsedTime;
    runTimer();
    changePauseButton();
  } 
}

// Setzt den Timer und alle gespeicherten Zeiten zurück
function reset() {
  if (!intervalId) {
    runningTimer = false;

    changePauseButton();
    startButton.classList.remove('save-button');
    startButton.innerHTML = 'Start';

    elapsedTime = 0;
    startTime = 0;

    // Zurücksetzen der gespeicherten Zeiten
    timerBox.classList.remove('saved-time');
    timerBox.innerHTML = '';
    savedTimeHTML = '';
    count = 0;
    removeTimeBtn.style.display = 'none';

    timerTens = 0;
    timerSeconds = 0;
    timerMinutes = 0;
    getTimer.innerHTML = '00:00:00';

    localStorage.removeItem('elapsedTime');
    localStorage.removeItem('elapsedTimeHTML');
  }
}
 
// Entfernt alle gespeicherten Zeiten
function removeTime() {
  timerBox.classList.remove('saved-time');
  timerBox.innerHTML = '';
  savedTimeHTML = '';
  count = 0;
  removeTimeBtn.style.display = 'none';
}

// Setzt den Pause-Button zurück
function changePauseButton() {
  pauseButton.innerHTML = 'Pause';
  pauseButton.classList.remove('continue-button');
}

// Hilfsfunktion für doppelte Ziffern bei gespeicherten Zeiten
function pad(count) {
  return (("0") + count).length > 2 ? count : '0' + count;
}