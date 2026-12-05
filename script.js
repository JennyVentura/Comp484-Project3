const testWrapper = document.querySelector(".test-wrapper"); // points to the div holding the textbox / testArea
const testArea = document.querySelector("#test-area"); // points to the textbox
const originText = document.querySelector("#origin-text p"); // points to the element that holds the text they are supposed to look at and match when typing -- had to get rid of .innerHTML here for the shuffle
const resetButton = document.querySelector("#reset"); // points to the reset button so we can give it functionality 
const wpmDisplay = document.querySelector("#wpm"); // points to the wpm paragraph in the HTML
const errorDisplay = document.querySelector("#errors"); // points to the error display in the HTML
const theTimer = document.querySelector(".timer"); // points to timer "00:00:00" text currently in HTML
const highScores = document.querySelector("#high-scores"); // points to the high scores display in the HTML

var startTime = 0; // start time of timer
var elapsedTime = 0; // how much time has passed
var timerId = null; // holds the id of a timer can be used to start and stop a timer
var timerRunning = false; // is the timer running

var errorCount = 0; // counts erros
var previousLength = 0; // so backspaces won't count as errors

const fiveTextParagraphs = [
    "After the end of the Outside world, the Plain folk survived. At the time, I didn\'t know that the end of Outside had happened. None of us really did. We knew that something was wrong, of course. That knowledge trickled in slowly, like a leak in a roof. The signs accumulated, and the there was no denying the dark stain spreading over the pale ceiling of our world. - The Hallowed Ones by Laura Bickle, chapter 1 page 1, 2012",
    //"\"That\'s what I wanted to ask you. You were in perfect health, so how did you suddenly come down with a high fever? I know that with the Immortal Alliance Conference approaching, you\'ve been training your disciples and are anxious to see results. But with Cang Qiong Mountain being such a well-established and renowned sect, even if one of our own didn\'t attend this time, no one would dare question us. Why concern yourself with empty words?\" - Scum Villain's Self-Saving System by Mo Xiang Tong Xiu, vol 1 chapter 1, page 10, 2014",
    // OR
    "Shen Qingqiu was an easy going person... since he\'d already kicked the bucket in his orginal world, he figured he might as well try making it work here. He\'d arrived in a cultivation setting, received a body with decent martial ability and swordsmanship for free, and was also part of a famous righteous sect. If he wanted to stand out, he could stand out, and if he wanted to lie low, he could hole up on Cang Qiong Mountain Sect's Qing Jing Peak and be a recluse. What was there to complain about? - Scum Villain's Self-Saving System by Mo Xiang Tong Xiu, vol 1 chapter 1, page 25, 2014",
    "\"Rejoice, Wei Wuxian is dead!\" It hadn\'t been a day since the Siege of the Burial Mounds, and the news had already flown accross the entire cultivation world as if it had sprouted wings. The speed was only comparable to how fast the flames of war had spread back then, if not faster. Suddenly everyone, whether they were prominant clans or rogue cultivators, was discussing this operation of vanquishment that had been led by the four great clans and attended by hundreds of sects both big and small. \"Fantastic, fantastic indeed! Who was the hero who killed the Yiling Patriarch?\" \"Who else could it be? Ain\'t it his shidi, the little sect leader Jiang Cheng? The four major clans fronted the attack: the Jiang Clan of Yunmeng, the Jin Clan of Lanling, the Lan Clan of Gusu, and the Nie Clan of Qinghe.\" - GrandMaster of Demonic Cultivation by Mo Xiang Tong Xiu, vol 1 chapter 1, Page 1, 2015",
    "No one in the SPIRITUAL communication array paid any attention to Xie Lian\'s urgent announcement. The chatter in the general array was deafening-it seemed something huge had happened. - Heaven Official\'s Blessing by Mo Xiang Tong Xiu, vol 5 chapter 73, page 1, 2017",
    "Sally sold sea shells by the sea shore and Peter Piper picked a peck of pickled peppers, but this text is a little difficult to type. Which witch is which? If you don\'t know which it\'s best to quit while you\'re ahead. But quit, quite, and quiet are all very similar too. Well, that\'s it."
]; // array of 5 text paragraphs that we will cycle through for the user to copy and type out

let originTexts = originText.innerHTML; // variable that can change so we can change the texts around -- with an s at end because plural now

// Shuffle the texts
function shuffleTexts() {
    let randomText = Math.floor(Math.random() * fiveTextParagraphs.length); // using math.random() method and multiplying by the length of the array so that it will pick a random index each time, the floor function gets rid of the decimals

    originTexts = fiveTextParagraphs[randomText]; // random paragraph gets picked and is stored in the variable that will be used to change the text
    originText.innerHTML = originTexts; // changing the text to the selected paragraph
}

// Show top 3 scores from LocalStorage
function displayHighScores() {
    let scores = JSON.parse(localStorage.getItem("typingHighScores")) || []; // reads through and finds the top 3 high scores in the LocalStorage or gets set to empty if there is none (if you haven't started yet)
    highScores.innerHTML = ""; // change display to nothing / clear old tags so no duplicates

    scores.forEach(function(score) { // loops through for each of the saved scores
        let li = document.createElement("li"); // create a <li> tag / element
        li.textContent = `${score.display} (${score.wpm} WPM)`; // puts a score into the <li> element
        highScores.appendChild(li); // puts the finished <li> element into the <ol> element
    });
}

function saveHighScore(timeMs, timerTime, finalWpm) { // called from win case
    let savedScores = JSON.parse(localStorage.getItem("typingHighScores")) || []; // checks browser storage for saved high scores or sets = to empty, using JSON to convert any strings back into array
    savedScores.push({ timeMs: timeMs, display: timerTime, wpm: finalWpm }); // adds a new score to the array

    savedScores.sort((a, b) => a.timeMs - b.timeMs); // sorts array from fastest to slowest
    savedScores = savedScores.slice(0, 3); // array gets cut down to the indices, but only top 3

    localStorage.setItem("typingHighScores", JSON.stringify(savedScores)); // converts array back into Strings for LocalStorage 
    displayHighScores(); // calls displayHighScores() function to put the high scores into the ordered lists
}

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

    let totalSeconds = elapsedTime / 1000; // find the total amount of seconds since elapsed time began
    if(totalSeconds > 0) { // if the total amount of seconds is greater than 0, it means you've been typing, so...
        let wpm = Math.round((testArea.value.length / 5) / (totalSeconds / 60)); // because we want words per minute, divide each length entered by 5 (appearently 5 characters is seen as the standard amount for 1 word), then divide that by seconds divided by 60 to get 1 min, which gives words per min
        wpmDisplay.innerHTML = wpm; // wpm display changes as typing happens
    }
}

// Match the text entered with the provided text on the page:
function matchText() {
    let textEntered = testArea.value; // any text entered into the testArea is stored here
    let spellCheckAndMatch = originTexts.substring(0, textEntered.length); // checks that each letter is correct (from 0 to the length entered if it matches the originText)

    if(textEntered == originTexts) { // it's all done / you win!
        clearInterval(timerId); // clear it because done
        testWrapper.style.borderColor = "green"; // change the border to green because you won
        testArea.disabled = true; // user can no longer type in the textbox / testArea after winning
        
        let finalSeconds = elapsedTime / 1000; // again finding total seconds in the elapsed time
        let finalWpm = finalSeconds > 0 ? Math.round((textEntered.length / 5) / (finalSeconds / 60)) : 0; // the final wpm if finalSeconds is greater than 0 is calculated same as before, if it is 0, then the answer is 0
        wpmDisplay.innerHTML = finalWpm; // updated wpm display for the final time

        saveHighScore(elapsedTime, theTimer.innerHTML, finalWpm); // calls saveHighScore() function using these arguments since you won

    } else { // not done yet or failed / failing -- could have made this an else-if and else instead
        if(textEntered == spellCheckAndMatch) { // if the text entered matches the originText so far
            testWrapper.style.borderColor = "blue"; // as typing, if correct so far, border color will be blue
        } else { // testEntered is wrong / incorrect / doesn't match
            testWrapper.style.borderColor = "red"; // if the test doesn't match originText, border color will turn red

            if(textEntered.length > previousLength) { // goes in here because text was wrong = if the textEntered is greater than the previous length (so backspace doesn't affect it)...
                errorCount++; // increment errorCount by 1
                errorDisplay.innerHTML = errorCount; // error siplay changes / updates / gets modified
            }
        }
        previousLength = textEntered.length; // so backspaces don't count as errors, it will = as same amount as the text entered 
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

    errorCount = 0; // error count returns to zero during of reset
    previousLength = 0; // previousLength also returns to zero because there is nothing in the textbox now
    errorDisplay.innerHTML = "0"; // reset the error display back to 0
    wpmDisplay.innerHTML = "0"; // reset wpm display back to 0

    testArea.value = ""; // clear out the textbox, length is now = 0
    testArea.disabled = false; // unlocks textbox / testArea so user can start typing again to start again
    theTimer.innerHTML = "00:00:00"; // resets timer text to beginning / as though never started

    testWrapper.style.borderColor = "grey"; // return the border back to it's original color

    shuffleTexts(); // call shuffle method to change the text so next time it's something else
}

shuffleTexts(); // so that when they first click on site or refresh, it won't always start with the same paragraph
displayHighScores(); // initialized / called here so it will display the high scores

// Event listeners for keyboard input and the reset button:
testArea.addEventListener("input", startTimer); // starts startTimer() when something actually enters the box
testArea.addEventListener("keyup", matchText); // starts to check the text that comes into the textBox to see if it's correct or not
resetButton.addEventListener("click", reset); // resets the timer when the reset button is clicked
