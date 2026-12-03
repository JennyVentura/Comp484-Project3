const testWrapper = document.querySelector(".test-wrapper");
const testArea = document.querySelector("#test-area");
const originText = document.querySelector("#origin-text p").innerHTML;
const resetButton = document.querySelector("#reset");
const theTimer = document.querySelector(".timer");

var startTime = 0; // start time of timer
var elapsedTime = 0; // how much time has passed
var timerId = null; // stops timer
var timerRunning = false; // is the timer running


// Add leading zero to numbers 9 or below (purely for aesthetics):


// Run a standard minute/second/hundredths timer:
function runTimer() { // actual running / updating of the timer
    
}

// Match the text entered with the provided text on the page:
function matchText() {

}

// Start the timer:
function startTimer() { // starts timer
    let textEntered = testArea.value.length; // the testArea, which is the box, take the value inside, then take length of that value -- other ways to do this I found could be making this a boolean instead or only checking if timeRunning was false
    if(textEntered == 1 && !timerRunning) { // if they have started typing in the text area AND the timerRunning check is set to false, then... - using timerRunning, because if they hit backspace and ther length goes back to 0, then it would start a new timer each time, you don't want infinit timers
        timerRunning = true; // set the boolean value to true now, because we ARE starting the timer now
        startTime = Date.now(); // starts the timer using date object that is set for this moment
        timerId = setInterval(runTimer, 10); // sets the timerId (which starts the timer) to the setInterval method that can call runTimer and set a delay, which we have made as 10 milliseconds (the method works in milliseconds)
    }
}
testArea.addEventListener("input", startTimer); // starts startTimer when something actually enters the box

// Reset everything:
function reset() {

}

// Event listeners for keyboard input and the reset button:
