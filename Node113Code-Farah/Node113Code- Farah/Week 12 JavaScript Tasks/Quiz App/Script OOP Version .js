class Quiz {
    constructor() {
        this.questions = [];
        this.currentQuestion = 0;
        this.score = 0;
        this.userAnswers = [];
        this.ques = document.getElementById("ques");
        this.SubmitBtn = document.getElementById("btn");
        this.timer = document.getElementById("timer");
        this.timeLeft = 30;
        this.timerInterval = setInterval(() => {
            this.timeLeft--;
            this.timer.textContent = `Time Left: ${this.timeLeft}`;
            if (this.timeLeft === 0) {
                clearInterval(this.timerInterval);
                this.nextQuestion();
                this.checkAns();
            }
        }, 1000);
        if (this.questions.length === 0) {
            ques.innerHTML = `<h5>Please Wait!! 
            Loading Questions...</h5>`
        }
        this.SubmitBtn.addEventListener("click", () => {
            this.checkAns();
        });
    }
    
    async fetchQuestions() {
        try {
            let num = Number(prompt("Please enter the number of questions you would like to be asked (From 1 to 50) ::"))
            const response = await fetch('https://opentdb.com/api.php?amount=50');
            if (!response.ok) {
                throw new Error(`Something went wrong!!
                Unable to fetch the data`);
            }
            const data = await response.json();
            this.questions = data.results;

            if(num <= 50){this.questions.length = num;}
            else{num=50;  this.questions.length = num;}
            this.loadQues();
            console.log(this.questions)
        } catch (error) {
            console.log(error);
            ques.innerHTML = `<h5 style='color: red'>
            ${error}</h5>`;
        }
    }

    loadQues() {
        const opt = document.getElementById("opt");
        let currentQuestion = this.questions[this.currentQuestion].question;
        if (currentQuestion.indexOf('"') > -1) {
            currentQuestion = currentQuestion
             .replace(/"/g, '\"');
        }
        if (currentQuestion.indexOf("'") > -1) {
            currentQuestion = currentQuestion
             .replace(/&#039;/g, '\'');
        }
        console.log("Current question:", this.currentQuestion);
        console.log("Question text:", currentQuestion);
        this.ques.innerText = currentQuestion;
        opt.innerHTML = "";
        const correctAnswer = this.questions[this.currentQuestion].correct_answer;
        const incorrectAnswers = this.questions[this.currentQuestion].incorrect_answers;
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
    }

    loadScore() {
        this.timer.remove();
        const totalScore = document.getElementById("score");
        totalScore.textContent = `You got ${this.score} out 
        of ${this.questions.length}`;

        totalScore.innerHTML += "<h3>Your Answers</h3>";
        this.userAnswers.forEach((ans, index) => {
            totalScore.innerHTML += `<p>${index + 1}.
            ${ans}</p>`
        });

        totalScore.innerHTML += "<h3>The Correct Answers</h3>";
        this.questions.forEach((el, index) => {
            totalScore.innerHTML += `<p>${index + 1}.
            ${el.correct_answer}</p>`
        });
    }

    nextQuestion() {
        if (this.currentQuestion < this.questions.length - 1) {
            this.currentQuestion++;
            this.loadQues();
        } else {
            document.getElementById("opt").remove();
            document.getElementById("ques").remove();
            document.getElementById("btn").remove();
            this.loadScore();
        }
        this.timeLeft = 30;
        clearInterval(this.timerInterval); // Clear the existing interval
        this.timer.textContent = `Time Left: ${this.timeLeft}`;
        this.timerInterval = setInterval(() => {
            this.timer.textContent = `Time Left: ${this.timeLeft}`;
            if (this.timeLeft === 0) {
                clearInterval(this.timerInterval);
                this.nextQuestion();
                // this.checkAns();
            }
            else if(this.timeLeft>0){this.timeLeft--;}
        }, 1000);
    }

    checkAns() {
        const selectedAns = document.querySelector('input[name="answer"]:checked').value;
        this.userAnswers.push(selectedAns);
        if (selectedAns === this.questions[this.currentQuestion].correct_answer) {
            this.score++;
        }
        this.nextQuestion();
        // this.loadScore();
    }
}

const quiz = new Quiz([]);
quiz.fetchQuestions();