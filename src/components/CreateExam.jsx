import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { exams } from '../data/mockData';
import { Plus, Trash, Save } from 'lucide-react';

const CreateExam = () => {
    const navigate = useNavigate();
    const [title, setTitle] = useState('');
    const [questions, setQuestions] = useState([
        { id: 1, text: '', options: ['', '', '', '', ''], correctAnswer: '' }
    ]);

    const handleAddQuestion = () => {
        setQuestions([
            ...questions,
            { id: Date.now(), text: '', options: ['', '', '', '', ''], correctAnswer: '' }
        ]);
    };

    const handleRemoveQuestion = (id) => {
        if (questions.length > 1) {
            setQuestions(questions.filter(q => q.id !== id));
        }
    };

    const handleQuestionChange = (id, field, value) => {
        setQuestions(questions.map(q =>
            q.id === id ? { ...q, [field]: value } : q
        ));
    };

    const handleOptionChange = (qId, index, value) => {
        setQuestions(questions.map(q => {
            if (q.id === qId) {
                const newOptions = [...q.options];
                newOptions[index] = value;
                return { ...q, options: newOptions };
            }
            return q;
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Basic validation
        if (!title.trim()) return alert('El título es obligatorio');
        for (const q of questions) {
            if (!q.text.trim()) return alert('Todas las preguntas deben tener texto');
            if (q.options.some(opt => !opt.trim())) return alert('Todas las opciones deben estar completas');
            if (!q.correctAnswer.trim()) return alert('Debes seleccionar una respuesta correcta para cada pregunta');
        }

        const newExam = {
            id: Date.now(),
            title,
            questions
        };

        exams.push(newExam);
        alert('Examen creado exitosamente');
        navigate('/dashboard/exams');
    };

    return (
        <div className="content-section fade-in">
            <h1>Crear Nuevo Examen</h1>
            <form onSubmit={handleSubmit} className="create-exam-form">
                <div className="form-group glass" style={{ padding: '1.5rem' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem' }}>Título del Examen</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="input-field"
                        style={{ width: '100%', padding: '0.8rem', background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white', borderRadius: '8px' }}
                        placeholder="Ej: Examen de Biología"
                    />
                </div>

                {questions.map((q, qIndex) => (
                    <div key={q.id} className="question-card glass" style={{ position: 'relative' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                            <h3>Pregunta {qIndex + 1}</h3>
                            {questions.length > 1 && (
                                <button type="button" onClick={() => handleRemoveQuestion(q.id)} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }}>
                                    <Trash size={20} />
                                </button>
                            )}
                        </div>

                        <input
                            type="text"
                            value={q.text}
                            onChange={(e) => handleQuestionChange(q.id, 'text', e.target.value)}
                            placeholder="Escribe la pregunta aquí..."
                            style={{ width: '100%', padding: '0.8rem', background: 'rgba(255,255,255,0.05)', border: 'none', color: 'white', borderRadius: '8px', marginBottom: '1rem' }}
                        />

                        <div className="options-grid" style={{ display: 'grid', gap: '0.5rem' }}>
                            {q.options.map((opt, optIndex) => (
                                <div key={optIndex} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <input
                                        type="radio"
                                        name={`correct-${q.id}`}
                                        checked={q.correctAnswer === opt && opt !== ''}
                                        onChange={() => handleQuestionChange(q.id, 'correctAnswer', opt)}
                                        disabled={!opt}
                                    />
                                    <input
                                        type="text"
                                        value={opt}
                                        onChange={(e) => handleOptionChange(q.id, optIndex, e.target.value)}
                                        placeholder={`Opción ${optIndex + 1}`}
                                        style={{ flex: 1, padding: '0.5rem', background: 'rgba(255,255,255,0.05)', border: 'none', color: 'white', borderRadius: '4px' }}
                                    />
                                </div>
                            ))}
                        </div>
                        <p style={{ fontSize: '0.8rem', color: '#94a3b8', marginTop: '0.5rem' }}>* Selecciona el radio button de la respuesta correcta.</p>
                    </div>
                ))}

                <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                    <button type="button" onClick={handleAddQuestion} className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Plus size={20} /> Agregar Pregunta
                    </button>
                    <button type="submit" className="btn-primary" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                        <Save size={20} /> Guardar Examen
                    </button>
                </div>
            </form>
        </div>
    );
};

export default CreateExam;
