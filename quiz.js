// IT 3203 Project
// Author: Aubrey Morning
// Topic: Understanding HTTP
// This script grades the self-assessment quiz and displays feedback.

document.addEventListener("DOMContentLoaded", function () {
    const submitButton = document.getElementById("submit-quiz");
    const resetButton = document.getElementById("reset-quiz");

    submitButton.addEventListener("click", gradeQuiz);
    resetButton.addEventListener("click", resetQuiz);
});

// Grades all five quiz questions
function gradeQuiz() {
    let score = 0;
    let feedback = "";

    // Question 1: Fill in the blank
    const question1 = document
        .getElementById("question1")
        .value
        .trim()
        .toLowerCase();

    const question1Correct =
        question1 === "hypertext transfer protocol" ||
        question1 === "hyper text transfer protocol";

    if (question1Correct) {
        score++;
        feedback += createFeedback(
            1,
            true,
            "Hypertext Transfer Protocol"
        );
    } else {
        feedback += createFeedback(
            1,
            false,
            "Hypertext Transfer Protocol"
        );
    }

    // Question 2: Standard HTTP port
    const question2 = getSelectedRadioValue("question2");
    const question2Correct = question2 === "80";

    if (question2Correct) {
        score++;
    }

    feedback += createFeedback(
        2,
        question2Correct,
        "Port 80"
    );

    // Question 3: Encrypted web communication
    const question3 = getSelectedRadioValue("question3");
    const question3Correct = question3 === "HTTPS";

    if (question3Correct) {
        score++;
    }

    feedback += createFeedback(
        3,
        question3Correct,
        "HTTPS"
    );

    // Question 4: Method used to retrieve data
    const question4 = getSelectedRadioValue("question4");
    const question4Correct = question4 === "GET";

    if (question4Correct) {
        score++;
    }

    feedback += createFeedback(
        4,
        question4Correct,
        "GET"
    );

    // Question 5: Multiple-selection question
    const selectedQuestion5 = Array.from(
        document.querySelectorAll(
            'input[name="question5"]:checked'
        )
    ).map(function (checkbox) {
        return checkbox.value;
    });

    const correctQuestion5 = ["GET", "POST", "PUT", "DELETE"];

    const question5Correct =
        selectedQuestion5.length === correctQuestion5.length &&
        correctQuestion5.every(function (answer) {
            return selectedQuestion5.includes(answer);
        });

    if (question5Correct) {
        score++;
    }

    feedback += createFeedback(
        5,
        question5Correct,
        "GET, POST, PUT, and DELETE"
    );

    displayResults(score, feedback);
}

// Gets the selected value from a radio-button group
function getSelectedRadioValue(questionName) {
    const selectedAnswer = document.querySelector(
        'input[name="' + questionName + '"]:checked'
    );

    if (selectedAnswer) {
        return selectedAnswer.value;
    }

    return "";
}

// Creates the score and feedback for one question
function createFeedback(questionNumber, isCorrect, correctAnswer) {
    const resultClass = isCorrect ? "correct" : "incorrect";
    const resultText = isCorrect ? "Correct" : "Incorrect";
    const questionScore = isCorrect ? "1/1 point" : "0/1 point";

    return `
        <div class="${resultClass}">
            <strong>
                Question ${questionNumber}: ${resultText}
                — ${questionScore}
            </strong>
            <br>
            Correct answer: ${correctAnswer}
        </div>
    `;
}

// Displays the overall result and individual question feedback
function displayResults(score, feedback) {
    const resultsArea = document.getElementById("quiz-results");
    const passed = score >= 4;
    const resultClass = passed ? "pass" : "fail";
    const resultText = passed ? "PASS" : "FAIL";

    resultsArea.innerHTML = `
        <h2>Quiz Results</h2>

        <p class="${resultClass}">
            ${resultText}
        </p>

        <p>
            <strong>Total Score:</strong> ${score} out of 5
        </p>

        <p>
            You answered ${score} of 5 questions correctly.
        </p>

        <h3>Question Feedback</h3>

        ${feedback}
    `;

    resultsArea.style.display = "block";

    resultsArea.scrollIntoView({
        behavior: "smooth"
    });
}

// Clears the quiz inputs and removes all displayed results
function resetQuiz() {
    const resultsArea = document.getElementById("quiz-results");

    resultsArea.innerHTML = "";
    resultsArea.style.display = "none";
}