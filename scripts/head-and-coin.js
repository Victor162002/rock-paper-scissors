 let score =  {
            wins: 0,
            losses: 0
          }

         
                // Get the previous score when the page loads
        const savedScore = localStorage.getItem('score');

        if (savedScore) {
          score = JSON.parse(savedScore);
        }
          

         

        function playGame (guess) {

         
          const randomNumber = Math.random();
          let computerResult = '';

          let result = '';
          if (randomNumber <= 1/2) {
           computerResult = 'heads';
          } else  {
            computerResult ='tails';
          }

          if (computerResult === guess) {

            score.wins += 1
            result ='You win.';

          } else {

            score.losses += 1
            result ='You lose.';
          }

        // Save the updated score
          localStorage.setItem('score', JSON.stringify(score));

           

          document.querySelector('.js-score-display')
          .innerHTML = `wins: ${score.wins}. losses: ${score.losses}`;

          document.querySelector('.js-player-display')
          .innerHTML = `You choose: ${guess}, computer choose: ${computerResult} `;

          document.querySelector('.js-lose-win-display')
          .innerHTML = `${result}`;
          
        }

        function resetScore () {
          score.wins = 0;
          score.losses = 0;

          localStorage.setItem('score', JSON.stringify(score));

          document.querySelector('.js-score-display')
            .innerHTML = ` wins: ${score.wins}. losses: ${score.losses}`;

            
        }

        function searchButton () {
         const searchText = document.querySelector('.js-search-box').value
          searchText.innerHTML = `Your name is: ${searchText}`
        }
         

       
