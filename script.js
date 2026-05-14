const actions = document.querySelector('.actions');
const children = actions.children;

Array.from(children).forEach((child) => {
    child.addEventListener('click', handleClick);
});

const choices = ["rock", "paper", "scissors"];

function handleClick(e) {
    const userPick = (e.target.id);

    const { winner, computerPicked } = result(userPick);

    const { message, color } = (() => {
        if (winner === "tie")
            return { message: "You tie", color: "blue" };
        if (winner === "user")
            return { message: "You Won", color: "green" };
        return { message: "Computer Won", color: "red" };
    })();

    document.querySelector(
        '.user-pick'
    ).textContent = `You Picked:${userPick.toUpperCase()}`;
    document.querySelector(
        '.computer-pick'
    ).textContent = `Computer Picked:${computerPicked.toUpperCase()}`;
    document.querySelector('.display').textContent = message;
    document.querySelector('.card').style.borderColor = color;

}
function result(userPick) {
    const computerPicked = choices[getRandom()];
    let winner;

    switch (computerPicked) {
        case "rock": {
            if (userPick === "rock") {
                winner = "tie";
            } else if (userPick === "paper") {
                winner = "user";
            } else {
                winner = "computer";
            }
            break;
        }
        case "paper": {
            if (userPick === "rock") {
                winner = "computer";
            } else if (userPick === "paper") {
                winner = "tie";
            } else {
                winner = "user";
            }
            break;
        }
        case "scissors": {
            if (userPick === "rock") {
                winner = "user";
            } else if (userPick === "paper") {
                winner = "computer";
            } else {
                winner = "tie";
            }
            break;
        }

    }
    return { winner, computerPicked };
}

function getRandom() {
    return Math.floor(Math.random() * 3);
}