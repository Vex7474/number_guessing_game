  let attempts=0;
  let randomNumber=Math.floor(Math.random()*100)+1;
  let gameover=false;

function checkGuess(){
    if(gameover){//if the game is over, disable the input field and display a message
    document.getElementById('guess-input').setAttribute('disabled', 'true');
    document.getElementById('message').innerHTML ="Game over! Please restart the game.";
    return ;
  }
    //validation for user input
    var userGuess=Number(document.getElementById('guess-input').value);
    if(isNaN(userGuess) || userGuess<1 || userGuess>100){
        document.getElementById('message').innerHTML="please enter a valid number between 1 and 100";
        return;
    }
    //attempt counter and game logic
    if(attempts<4){
        attempts++;
        console.log("Attempt "+attempts+": User guessed "+userGuess+", Random number is "+randomNumber);
        if(userGuess==randomNumber){//if user guessed the correct number
        let congrats=document.getElementById('message').innerHTML="congratulations! you guessed the correct number"+randomNumber;
        document.getElementById('guess-input').setAttribute('disabled', 'true');
        gameover=true;
        }
        else if(userGuess<randomNumber){//if user guessed the number too low
            document.getElementById('message').innerHTML="your guess is too low. Try again!";
        }
        else if(userGuess>randomNumber){//if user guessed the number too high
            document.getElementById('message').innerHTML="your guess is too high. Try again!";
        }       
    }
else{//if user has exceeded the maximum number of attempts
    document.getElementById('message').innerHTML="you have exceeded the maximum number of attempts. The correct number was "+randomNumber;
}
}
function restartGame(){//function to restart the game
    attempts=0;
    randomNumber=Math.floor(Math.random()*100)+1;
    document.getElementById('message').innerHTML="";
    document.getElementById('guess-input').value="";
    gameover = false;
}