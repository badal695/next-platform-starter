'use client';

import { useState, useEffect, useCallback } from 'react';

export default function QuizPage() {
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [answers, setAnswers] = useState(new Array(questions.length).fill(-1));
    const [timeLeft, setTimeLeft] = useState(30 * 60);
    const [showResults, setShowResults] = useState(false);
    const [score, setScore] = useState(0);

    const submitTest = useCallback(() => {
        let calculated = 0;
        questions.forEach((q, index) => {
            if (answers[index] === q.correct) {
                calculated++;
            }
        });
        setScore(calculated);
        setShowResults(true);
    }, [answers]);

    useEffect(() => {
        if (showResults) return;
        const interval = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    clearInterval(interval);
                    submitTest();
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
        return () => clearInterval(interval);
    }, [showResults, submitTest]);

    function selectOption(index) {
        const newAnswers = [...answers];
        newAnswers[currentQuestion] = index;
        setAnswers(newAnswers);
    }

    function restartTest() {
        setCurrentQuestion(0);
        setScore(0);
        setTimeLeft(30 * 60);
        setAnswers(new Array(questions.length).fill(-1));
        setShowResults(false);
    }

    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    const timerDisplay = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    const q = questions[currentQuestion];
    const percentage = (score / questions.length) * 100;

    let scoreMessage = '';
    let scoreClass = '';
    if (percentage === 100) {
        scoreMessage = 'Perfect! You\'re a genius!';
        scoreClass = 'text-green-500';
    } else if (percentage >= 80) {
        scoreMessage = 'Excellent! Great job!';
        scoreClass = 'text-blue-500';
    } else if (percentage >= 60) {
        scoreMessage = 'Good work! Keep it up!';
        scoreClass = 'text-yellow-500';
    } else {
        scoreMessage = 'Keep practicing! You\'ll get there!';
        scoreClass = 'text-red-500';
    }

    return (
        <>
            <style>{quizStyles}</style>
            <div className="quiz-container">
                <div className="quiz-header">
                    <h1 className="quiz-title">Online Question Paper</h1>
                    <div className="quiz-timer">{timerDisplay}</div>
                    <p className="quiz-subtitle">Attempt all questions. Good Luck!</p>
                </div>

                <div className="quiz-controls">
                    <div className="quiz-progress">
                        Question <strong>{currentQuestion + 1}</strong> of <strong>{questions.length}</strong>
                    </div>
                    <div className="quiz-nav">
                        {questions.map((_, index) => (
                            <button
                                key={index}
                                className={`quiz-nav-btn ${currentQuestion === index ? 'current' : ''} ${answers[index] !== -1 ? 'answered' : ''}`}
                                onClick={() => setCurrentQuestion(index)}
                            >
                                {index + 1}
                            </button>
                        ))}
                    </div>
                    <div className="quiz-prev-next">
                        <button
                            className="quiz-nav-btn"
                            onClick={() => setCurrentQuestion((prev) => Math.max(0, prev - 1))}
                            style={{ opacity: currentQuestion > 0 ? 1 : 0.5 }}
                        >
                            Previous
                        </button>
                        <button
                            className="quiz-nav-btn"
                            onClick={() => setCurrentQuestion((prev) => Math.min(questions.length - 1, prev + 1))}
                            style={{ opacity: currentQuestion < questions.length - 1 ? 1 : 0.5 }}
                        >
                            Next
                        </button>
                    </div>
                </div>

                <div className="quiz-body">
                    <div className="quiz-question">
                        <span className="quiz-question-number">{currentQuestion + 1}</span>
                        {q.question}
                    </div>
                    <div className="quiz-options">
                        {q.options.map((option, index) => (
                            <div
                                key={index}
                                className={`quiz-option ${answers[currentQuestion] === index ? 'selected' : ''}`}
                                onClick={() => selectOption(index)}
                            >
                                <input
                                    type="radio"
                                    name="answer"
                                    checked={answers[currentQuestion] === index}
                                    onChange={() => selectOption(index)}
                                />
                                <label>{String.fromCharCode(65 + index)}. {option}</label>
                            </div>
                        ))}
                    </div>
                    <button className="quiz-submit-btn" onClick={submitTest}>
                        Submit Test
                    </button>
                </div>
            </div>

            {showResults && (
                <div className="quiz-modal-overlay">
                    <div className="quiz-modal">
                        <h2 className="quiz-modal-title">Test Completed!</h2>
                        <div className={`quiz-score ${scoreClass}`}>
                            {score}/{questions.length}
                        </div>
                        <p className="quiz-score-message">{scoreMessage}</p>
                        <button className="quiz-submit-btn" onClick={restartTest}>
                            Take Test Again
                        </button>
                    </div>
                </div>
            )}
        </>
    );
}

const questions = [
    {
        question: 'What is the capital of France?',
        options: ['London', 'Berlin', 'Paris', 'Madrid'],
        correct: 2
    },
    {
        question: 'Which planet is known as the Red Planet?',
        options: ['Venus', 'Mars', 'Jupiter', 'Saturn'],
        correct: 1
    },
    {
        question: 'What is 15 × 4?',
        options: ['50', '60', '70', '45'],
        correct: 1
    },
    {
        question: "Who wrote 'Romeo and Juliet'?",
        options: ['Charles Dickens', 'William Shakespeare', 'Jane Austen', 'Mark Twain'],
        correct: 1
    },
    {
        question: 'What is the largest mammal in the world?',
        options: ['Elephant', 'Blue Whale', 'Giraffe', 'Hippopotamus'],
        correct: 1
    },
    {
        question: "Which element has the chemical symbol 'O'?",
        options: ['Gold', 'Oxygen', 'Osmium', 'Oganesson'],
        correct: 1
    },
    {
        question: 'What is the square root of 64?',
        options: ['6', '7', '8', '9'],
        correct: 2
    },
    {
        question: 'Which country hosted the 2016 Summer Olympics?',
        options: ['China', 'Brazil', 'UK', 'USA'],
        correct: 1
    },
    {
        question: 'What is the longest river in the world?',
        options: ['Amazon', 'Nile', 'Yangtze', 'Mississippi'],
        correct: 1
    },
    {
        question: 'How many sides does a hexagon have?',
        options: ['5', '6', '7', '8'],
        correct: 1
    }
];

const quizStyles = `
    .quiz-container {
        max-width: 900px;
        margin: 0 auto;
        background: white;
        border-radius: 15px;
        box-shadow: 0 20px 40px rgba(0,0,0,0.1);
        overflow: hidden;
        color: #333;
    }

    .quiz-header {
        background: linear-gradient(45deg, #ff6b6b, #feca57);
        color: white;
        padding: 20px;
        text-align: center;
    }

    .quiz-title {
        font-size: 2.2em;
        margin-bottom: 10px;
        color: white;
    }

    .quiz-timer {
        font-size: 1.5em;
        font-weight: bold;
        background: rgba(255,255,255,0.2);
        padding: 10px 20px;
        border-radius: 25px;
        display: inline-block;
        margin-top: 10px;
    }

    .quiz-subtitle {
        margin-top: 10px;
        color: white;
    }

    .quiz-controls {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        align-items: center;
        padding: 20px;
        background: #f8f9fa;
        border-bottom: 1px solid #dee2e6;
        gap: 12px;
    }

    .quiz-progress {
        color: #333;
    }

    .quiz-nav {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
    }

    .quiz-prev-next {
        display: flex;
        gap: 8px;
    }

    .quiz-nav-btn {
        padding: 8px 16px;
        border: 2px solid #007bff;
        background: white;
        color: #007bff;
        border-radius: 20px;
        cursor: pointer;
        transition: all 0.3s;
        font-size: 14px;
    }

    .quiz-nav-btn:hover,
    .quiz-nav-btn.current {
        background: #007bff;
        color: white;
    }

    .quiz-nav-btn.answered {
        background: #28a745;
        border-color: #28a745;
        color: white;
    }

    .quiz-body {
        padding: 30px;
        min-height: 400px;
    }

    .quiz-question {
        font-size: 1.3em;
        margin-bottom: 25px;
        line-height: 1.6;
        color: #333;
    }

    .quiz-question-number {
        background: #007bff;
        color: white;
        padding: 5px 12px;
        border-radius: 50%;
        font-weight: bold;
        display: inline-block;
        margin-right: 15px;
        font-size: 0.85em;
    }

    .quiz-options {
        display: flex;
        flex-direction: column;
        gap: 15px;
    }

    .quiz-option {
        display: flex;
        align-items: center;
        padding: 15px;
        border: 2px solid #e9ecef;
        border-radius: 10px;
        cursor: pointer;
        transition: all 0.3s;
        background: white;
    }

    .quiz-option:hover {
        border-color: #007bff;
        background: #f8f9ff;
    }

    .quiz-option.selected {
        border-color: #28a745;
        background: #d4edda;
    }

    .quiz-option input[type="radio"] {
        margin-right: 15px;
        transform: scale(1.3);
        accent-color: #28a745;
    }

    .quiz-option label {
        cursor: pointer;
        color: #333;
    }

    .quiz-submit-btn {
        background: linear-gradient(45deg, #28a745, #20c997);
        color: white;
        border: none;
        padding: 15px 40px;
        font-size: 1.2em;
        border-radius: 25px;
        cursor: pointer;
        margin: 30px auto 0;
        display: block;
        transition: transform 0.3s;
    }

    .quiz-submit-btn:hover {
        transform: translateY(-2px);
    }

    .quiz-modal-overlay {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.8);
        z-index: 1000;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .quiz-modal {
        background: white;
        padding: 40px;
        border-radius: 20px;
        text-align: center;
        max-width: 500px;
        box-shadow: 0 20px 60px rgba(0,0,0,0.3);
    }

    .quiz-modal-title {
        font-size: 1.8em;
        color: #333;
        margin-bottom: 10px;
    }

    .quiz-score {
        font-size: 3em;
        font-weight: bold;
        margin: 20px 0;
    }

    .quiz-score-message {
        color: #666;
        margin-bottom: 10px;
        font-size: 1.1em;
    }

    @media (max-width: 768px) {
        .quiz-controls {
            flex-direction: column;
        }

        .quiz-body {
            padding: 20px;
        }
    }
`;
