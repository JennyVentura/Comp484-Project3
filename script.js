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
function leadingZero(time) { // takes in an input; this whole function is so that if you have numbers below 10, they will still come out as 2 digits, so 01, 02, ..., 09
    if (time <= 9) { // if the numbers are less than or equal to 9...
        time = "0" + time; // put / add a 0 before it
    }
    return time; // return the change back to whatever called this function - it will be runTimer() calling it
}

// Run a standard minute/second/hundredths timer:
function runTimer() { // actual running / updating of the timer
    elapsedTime = Date.now() - startTime; // the amount of time that has passed between right now and when the timer started

    let minutes = Math.floor(elapsedTime / 60000); // found there are 60,000 milliseconds (ms) in a minute (doing ms since Date.now() and setInterval use ms), using the floor function to drop the decimal to get exactly 1 minute
    let seconds = Math.floor((elapsedTime % 60000) / 1000); // using mod (%) to get the ms remainder from the above minutes, then dividing by 1,000 to get what the seconds are instead of leaving it in ms, floor again drops decimal
    let hundredths =  Math.floor((elapsedTime % 1000) / 10); // using mod (%) to get the ms remainder from the above seconds, then dividing by 10 to get what the hundredths of a second are instead of leaving it in ms, floor again drops decimal

    theTimer.innerHTML = leadingZero(minutes) + ":" + leadingZero(seconds) + ":" + leadingZero(hundredths); // changing the text using the above variables, the 00:00:00 as time goes up on timer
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
