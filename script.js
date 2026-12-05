const testWrapper = document.querySelector(".test-wrapper"); // points to the div holding the textbox / testArea
const testArea = document.querySelector("#test-area"); // points to the textbox
const originText = document.querySelector("#origin-text p").innerHTML; // points to the text they are supposed to look at and match when typing
const resetButton = document.querySelector("#reset"); // points to the reset button so we can give it functionality 
const theTimer = document.querySelector(".timer"); // points to timer "00:00:00" text currently in HTML

var startTime = 0; // start time of timer
var elapsedTime = 0; // how much time has passed
var timerId = null; // holds the id of a timer can be used to start and stop a timer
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
    let textEntered = testArea.value; // any text entered into the testArea is stored here
    let spellCheckAndMatch = originText.substring(0, textEntered.length); // checks that each letter is correct (from 0 to the length entered if it matches the originText)

    if(textEntered == originText) { // it's all done / you win!
        clearInterval(timerId); // clear it because done
        testWrapper.style.borderColor = "green"; // change the border to green because you won
        testArea.disabled = true; // user can no longer type in the textbox / testArea after winning
    } else { // not done yet or failed / failing -- could have made this an else-if and else instead
        if(textEntered == spellCheckAndMatch) { // if the text entered matches the originText so far
            testWrapper.style.borderColor = "blue"; // as typing, if correct so far, border color will be blue
        } else { // testEntered is wrong / incorrect / doesn't match
            testWrapper.style.borderColor = "red"; // if the test doesn't match originText, border color will turn red
        }
    }
}

// Start the timer:
function startTimer() { // starts timer
    let textEntered = testArea.value.length; // the testArea, which is the box, take the value inside, then take length of that value -- other ways to do this I found could be making this a boolean instead or only checking if timeRunning was false
    if(textEntered == 1 && !timerRunning) { // if they have started typing in the text area AND the timerRunning check is set to false, then... - using timerRunning, because if they hit backspace and ther length goes back to 0, then it would start a new timer each time, you don't want infinit timers
        timerRunning = true; // set the boolean value to true now, because we ARE starting the timer now
        startTime = Date.now(); // starts the timer using date object that is set for this moment
        timerId = setInterval(runTimer, 10); // sets the timerId to the setInterval() method (which starts the timer and gives back an id that timerId stores / holds) that causes repeated calls to the runTimer() function with a delay, which we have made to be 10 milliseconds (the method works in milliseconds and 10 ms is a hundredth of a second, which is the lowest value in our timer that shows / is supposed to change / be updated)
    }
}

// Reset everything:
function reset() {
    clearInterval(timerId); // clear the current timer using clearInterval() method (cancels the timed, repeated action caused by setInterval()) using the timerId as the argument (since that was what held the setInterval() calls) -- this is what prevents infinite timers
    timerId = null; // setting it back to null to clear it, remember this held the ID returned by setInterval(), once cleared, the timer id is erased and a new one can be entered if you start again
    startTime = 0; // setting startTime back to 0 = nothing started
    elapsedTime = 0; // setting the amount of time that has passed back to 0 = no timer has been counting
    timerRunning = false; // the timer is no longer / not runnning

    testArea.value = ""; // clear out the textbox, length is now = 0
    testArea.disabled = false; // unlocks textbox / testArea so user can start typing again to start again
    theTimer.innerHTML = "00:00:00"; // resets timer text to beginning / as though never started

    testWrapper.style.borderColor = "grey"; // return the border back to it's original color
}

// Event listeners for keyboard input and the reset button:
testArea.addEventListener("input", startTimer); // starts startTimer() when something actually enters the box
testArea.addEventListener("keyup", matchText); // starts to check the text that comes into the textBox to see if it's correct or not
resetButton.addEventListener("click", reset); // resets the timer when the reset button is clicked
