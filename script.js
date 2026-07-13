const gameItems = document.querySelectorAll('.game-items')
const compItems = ['rock', 'paper', 'scissor']
let gameMessage = document.querySelector('.game-mess')
let userPoints=document.querySelector('.user-points')
let computerPoints=document.querySelector('.computer-points')
let userCount=0
let compCount=0





for (let val of gameItems) {
    val.addEventListener('click', () => {
        let compChoice = Math.floor(Math.random() * compItems.length)

        let userChoice = val.getAttribute('id')

        // ----Draw
        if ((userChoice === 'rock' && compItems[compChoice] === 'rock') ||
            (userChoice === 'scissor' && compItems[compChoice] === 'scissor') ||
            (userChoice === 'paper' && compItems[compChoice] === 'paper')) {
            console.log('User=', userChoice, 'and', 'comp=', compItems[compChoice])
            gameMessage.innerText = `Draw! ${userChoice} & ${compItems[compChoice]}`
        }
        // ----User-Win
        else if ((userChoice === 'rock' && compItems[compChoice] === 'scissor') ||
            (userChoice === 'paper' && compItems[compChoice] === 'rock') ||
            (userChoice === 'scissor' && compItems[compChoice] === 'paper')) {
            gameMessage.innerText = `User Wins! ${userChoice} beats ${compItems[compChoice]}`
            console.log('User=', userChoice, 'and', 'comp=', compItems[compChoice])
            userCount++
            userPoints.innerText=`${userCount}`
        }
        // ----Computer-Win
        else if ((userChoice === 'rock' && compItems[compChoice] === 'paper') ||
            (userChoice === 'paper' && compItems[compChoice] === 'scissor') ||
            (userChoice === 'scissor' && compItems[compChoice] === 'rock')) {
                gameMessage.innerText = `Computer Wins! ${compItems[compChoice]} beats ${userChoice}`
            console.log('User=', userChoice, 'and', 'comp=', compItems[compChoice])
            compCount++
            computerPoints.innerText=`${compCount}`
        }
    })


}


// if(userChoice==='rock'&& compItems[compChoice]==='rock'){
//             console.log('User=', userChoice, 'and', 'comp=',compItems[compChoice])
//              gameMessage.innerText=`Draw ${userChoice} & ${compItems[compChoice]}`
//         }
//         else if(userChoice==='rock'&& compItems[compChoice]==='scissor'){
//             gameMessage.innerText=`User Wins ${userChoice} beats ${compItems[compChoice]}`
//              console.log('User=', userChoice, 'and', 'comp=',compItems[compChoice])
//         }









