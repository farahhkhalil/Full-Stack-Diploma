let num = Number(prompt("Please enter the number of questions you would like to be asked (From 1 to 50) ::"))
let Questions = [];
const ques = document.getElementById("ques");
const userAnswers = [];
const SubmitBtn = document.getElementById("btn");

SubmitBtn.addEventListener("click", function(){
    checkAns();
});
async function fetchQuestions() {
    try {
        const response = await fetch('https://opentdb.com/api.php?amount=10');
        if (!response.ok) {
            throw new Error(`Something went wrong!!
        Unable to fetch the data`);
        }
        const data = await response.json();
        Questions = data.results;
        if(num <= 50){Questions.length = num;}
        else{num=50;  Questions.length = num;}
        console.log(Questions)
    } catch (error) {
        console.log(error);
        ques.innerHTML = `<h5 style='color: red'>
        ${error}</h5>`;
    }
}
fetchQuestions();

let currQuestion = 0;
let score = 0;

if (Questions.length === 0) {
    ques.innerHTML = `<h5>Please Wait!! 
    Loading Questions...</h5>`
}

let timer = document.getElementById("timer");
let timeLeft = 30;
let timerInterval;

function startTimer() {
  timerInterval = setInterval(() => {
    if(timeLeft > 0){timeLeft--;}
    timer.innerHTML = `Time left: ${timeLeft}`;
    if (timeLeft <= 0) {
        clearInterval(timerInterval);
        nextQuestion();
        checkAns();
    }
  }, 1000);
}

function loadQues() {
  const opt = document.getElementById("opt");
  let currentQuestion = Questions[currQuestion].question;
  if (currentQuestion.indexOf('"') > -1) {
    currentQuestion = currentQuestion
    .replace(/"/g, '\"');
  }
  if (currentQuestion.indexOf("'") > -1) {
    currentQuestion = currentQuestion
    .replace(/&#039;/g, '\'');
  }
  ques.innerText = currentQuestion;
  opt.innerHTML = "";
  const correctAnswer = Questions[currQuestion].correct_answer;
  const incorrectAnswers = Questions[currQuestion].incorrect_answers;
  const options = [correctAnswer,...incorrectAnswers];
  options.sort(() => Math.random() - 0.5);
  options.forEach((option) => {
    if (option.indexOf('"') > -1) {
      option = option.replace(/"/g, '\"');
    }
    if (option.indexOf("'") > -1) {
      option = option.replace(/'/g, '\'');
    }
    const choicesdiv = document.createElement("div");
    const choice = document.createElement("input");
    const choiceLabel = document.createElement("label");
    choice.type = "radio";
    choice.name = "answer";
    choice.value = option;
    choiceLabel.textContent = option;
    choicesdiv.appendChild(choice);
    choicesdiv.appendChild(choiceLabel);
    opt.appendChild(choicesdiv);
  });
//   clearInterval(timerInterval)
//   startTimer();
}
clearInterval(timerInterval)
startTimer();
  timeLeft = 30;
  timer.innerHTML = `Time left: ${timeLeft}`;

setTimeout(() => {
    loadQues();
    if (Questions.length === 0) {
        ques.innerHTML = `<h5 style='color: red'>Unable 
        to fetch data, Please try again!!</h1>`
    }
}, 1000);

function loadScore() {
    timer.remove();
    const totalScore = document.getElementById("score");
    totalScore.textContent = `You got ${score} out 
    of ${Questions.length}`;
    
    totalScore.innerHTML += "<h3>Your Answers</h3>";
    userAnswers.forEach((ans, index) => {
        totalScore.innerHTML += `<p>${index + 1}.
        ${ans}</p>`
    });

    totalScore.innerHTML += "<h3>Correct Answers</h3>";
    Questions.forEach((el, index) => {
        totalScore.innerHTML += `<p>${index + 1}.
        ${el.correct_answer}</p>`
    });
}

function nextQuestion() {
    timeLeft = 30;
    clearInterval(timerInterval);
    timer.textContent = `Time Left: ${timeLeft}`;
    if (currQuestion < Questions.length - 1) {
        currQuestion++;
        loadQues();
    } else {
        document.getElementById("opt").remove();
        document.getElementById("ques").remove();
        document.getElementById("btn").remove();
        loadScore();
    }
    timerInterval = setInterval(() => {
        timer.textContent = `Time Left: ${timeLeft}`;
        if (timeLeft === 0) {
            clearInterval(timerInterval);
            nextQuestion();
            // checkAns();
        }
        else if(timeLeft>0){timeLeft--;}
    }, 1000);
}

function checkAns() {
    const selectedAns = document.querySelector('input[name="answer"]:checked').value;
    userAnswers.push(selectedAns);
    if (selectedAns === Questions[currQuestion].correct_answer) {
        score++;
    }
    nextQuestion();
}