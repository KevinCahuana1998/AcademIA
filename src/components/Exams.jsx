import React, { useState } from 'react';
import { exams, results } from '../data/mockData';

const Exams = ({ user }) => {
    const [selectedExam, setSelectedExam] = useState(null);
    const [answers, setAnswers] = useState({});
    const [score, setScore] = useState(null);
    const [isReviewing, setIsReviewing] = useState(false);

    const getPreviousResult = (examId) => {
        return results.find(r => r.userId === user.username && r.examId === examId);
    };

    const handleStartExam = (exam) => {
        setSelectedExam(exam);
        setAnswers({});
        setScore(null);
        setIsReviewing(false);
    };

    const handleReviewExam = (exam, result) => {
        setSelectedExam(exam);
        setAnswers(result.answers || {}); // Fallback if answers weren't saved previously
        setScore(result.score);
        setIsReviewing(true);
    };

    const handleOptionSelect = (questionId, option) => {
        if (!isReviewing) {
            setAnswers({ ...answers, [questionId]: option });
        }
    };

    const handleSubmit = () => {
        let correctCount = 0;
        selectedExam.questions.forEach((q) => {
            if (answers[q.id] === q.correctAnswer) {
                correctCount++;
            }
        });

        const finalScore = (correctCount / selectedExam.questions.length) * 100;
        setScore(finalScore);

        // Save result with answers
        results.push({
            userId: user.username,
            examId: selectedExam.id,
            score: finalScore,
            answers: answers,
            date: new Date().toISOString()
        });
    };

    const getOptionClass = (q, opt) => {
        if (!isReviewing) {
            return answers[q.id] === opt ? 'selected' : '';
        }

        if (q.correctAnswer === opt) {
            return 'correct'; // Green
        }

        if (answers[q.id] === opt && answers[q.id] !== q.correctAnswer) {
            return 'incorrect'; // Red
        }

        return '';
    };

    if (selectedExam) {
        if (score !== null && !isReviewing) {
            return (
                <div className="content-section fade-in">
                    <div className="result-card glass">
                        <h2>Resultados</h2>
                        <p>Tu nota es: {score.toFixed(0)}%</p>
                        <p>{score >= 60 ? '¡Felicidades! Aprobaste.' : 'Necesitas estudiar más.'}</p>
                        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                            <button onClick={() => setIsReviewing(true)} className="btn-secondary">Ver Respuestas</button>
                            <button onClick={() => setSelectedExam(null)} className="btn-primary">Volver a Exámenes</button>
                        </div>
                    </div>
                </div>
            );
        }

        return (
            <div className="content-section fade-in">
                <button onClick={() => setSelectedExam(null)} className="btn-text">← Volver</button>
                <h2>{selectedExam.title} {isReviewing && '(Revisión)'}</h2>
                {selectedExam.questions.map((q) => (
                    <div key={q.id} className="question-card glass">
                        <p className="question-text">{q.text}</p>
                        <div className="options-list">
                            {q.options.map((opt) => (
                                <label key={opt} className={`option-item ${getOptionClass(q, opt)}`}>
                                    <input
                                        type="radio"
                                        name={`q-${q.id}`}
                                        value={opt}
                                        checked={answers[q.id] === opt}
                                        onChange={() => handleOptionSelect(q.id, opt)}
                                        disabled={isReviewing}
                                    />
                                    {opt}
                                </label>
                            ))}
                        </div>
                    </div>
                ))}
                {!isReviewing && (
                    <button onClick={handleSubmit} className="btn-primary" disabled={Object.keys(answers).length < selectedExam.questions.length}>
                        Enviar Examen
                    </button>
                )}
            </div>
        );
    }

    return (
        <div className="content-section fade-in">
            <h1>Exámenes Disponibles</h1>
            <div className="exams-list">
                {exams.map((exam) => {
                    const result = getPreviousResult(exam.id);
                    return (
                        <div key={exam.id} className="exam-card glass">
                            <h3>{exam.title}</h3>
                            <p>{exam.questions.length} preguntas</p>
                            {result ? (
                                <div>
                                    <p style={{ color: result.score >= 60 ? '#4ade80' : '#f87171', fontWeight: 'bold', marginBottom: '1rem' }}>
                                        Nota: {result.score.toFixed(0)}%
                                    </p>
                                    <button onClick={() => handleReviewExam(exam, result)} className="btn-secondary">Ver Respuestas</button>
                                </div>
                            ) : (
                                <button onClick={() => handleStartExam(exam)} className="btn-primary">Comenzar</button>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Exams;
