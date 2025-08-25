const getJokeBtn = document.querySelector('#getJoke');

// Event listeners
getJokeBtn.addEventListener('click', getNewJoke);
document.addEventListener("DOMContentLoaded", getJoke)

// Get new joke on Button click
function getNewJoke() {
    getJoke();
}

//Get joke on document load.
function getJoke() {
    fetch('https://v2.jokeapi.dev/joke/Any?amount=10').then( function (response) {
        return response.json();
    }).then(function(data) {
        let found = data.jokes;
    
        let filteredJokes = found.filter(function (item) {
           return item.type === 'twopart';
        });
    
        let random = Math.floor(Math.random() * 6 + 1);
    
        let randomJoke = filteredJokes[random];
    
        let setup = document.getElementById('setup');
        let delivery = document.getElementById('delivery');
    
        setup.textContent = randomJoke.setup;
        delivery.textContent = randomJoke.delivery;
    
    
    }).catch(function (err) {
        console.log(err);
    });
}