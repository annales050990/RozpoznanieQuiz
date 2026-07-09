let currentQuestion = 0;
let score = 0;


// losowanie pytań
let shuffledQuestions = [...questions].sort(() => Math.random() - 0.5);


const image = document.getElementById("vehicleImage");
const buttons = document.querySelectorAll(".answer");
const result = document.getElementById("result");
const progress = document.getElementById("progress");
const scoreDisplay = document.getElementById("score");
const progressFill = document.getElementById("progressFill");



function loadQuestion(){

    const question = shuffledQuestions[currentQuestion];


    progress.textContent =
    "Pytanie " + (currentQuestion + 1) + " / " + shuffledQuestions.length;


    progressFill.style.width =
    ((currentQuestion) / shuffledQuestions.length * 100) + "%";


    scoreDisplay.textContent =
    "Wynik: " + score;



    // czyszczenie starego obrazu
    image.src = "";


    // ładowanie nowego obrazu
    setTimeout(() => {

        image.src = question.image;

    }, 50);



    image.onerror = function(){

        console.log("Nie znaleziono obrazu:", question.image);

    };



    result.textContent = "";



    buttons.forEach(button => {

        button.style.background = "#555";

        button.disabled = false;

    });

}




buttons.forEach(button => {


    button.addEventListener("click", () => {


        const selectedAnswer = button.textContent.trim();


        const correctAnswer =
        shuffledQuestions[currentQuestion].answer.trim();



        // blokujemy wszystkie przyciski
        buttons.forEach(btn => {

            btn.disabled = true;

        });



        if(selectedAnswer === correctAnswer){


            button.style.background = "green";


            result.textContent =
            "✅ Poprawna odpowiedź!";


            result.style.color = "lime";


            score++;


        } 
        else {


            button.style.background = "red";


            result.textContent =
            "❌ Zła odpowiedź";


            result.style.color = "red";



            // podświetlenie poprawnej odpowiedzi

            buttons.forEach(btn => {


                if(btn.textContent.trim() === correctAnswer){

                    btn.style.background = "green";

                }


            });


        }



        scoreDisplay.textContent =
        "Wynik: " + score;



        // automatyczne przejście dalej

        setTimeout(() => {


            currentQuestion++;



            if(currentQuestion >= shuffledQuestions.length){


                document.querySelector(".answers").style.display = "none";


                image.style.display = "none";



                result.textContent =
                "🏁 Koniec quizu! Wynik: "
                + score + "/" 
                + shuffledQuestions.length;



                progress.textContent =
                "Quiz zakończony";



                progressFill.style.width = "100%";



                return;

            }



            loadQuestion();



        }, 1200);



    });


});



// start quizu

loadQuestion();