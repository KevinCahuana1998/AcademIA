export const users = [
    { username: 'student', password: 'password', name: 'Juan Perez', role: 'student' },
    { username: 'admin', password: 'admin', name: 'Admin User', role: 'admin' }
];

export const materials = [
    { id: 1, title: 'Introducción a Matemáticas', description: 'Conceptos básicos de álgebra y aritmética.', url: '#' },
    { id: 2, title: 'Historia Universal', description: 'Resumen de la historia del siglo XX.', url: '#' },
    { id: 3, title: 'Física Fundamental', description: 'Leyes de Newton y movimiento.', url: '#' }
];

export const exams = [
    {
        id: 1,
        title: 'Examen de Matemáticas',
        questions: [
            {
                id: 1,
                text: '¿Cuánto es 2 + 2?',
                options: ['3', '4', '5', '6', '7'],
                correctAnswer: '4'
            },
            {
                id: 2,
                text: '¿Cuál es la raíz cuadrada de 9?',
                options: ['2', '3', '4', '5', '6'],
                correctAnswer: '3'
            },
            {
                id: 3,
                text: '¿Cuánto es 5 x 5?',
                options: ['10', '20', '25', '30', '35'],
                correctAnswer: '25'
            }
        ]
    },
    {
        id: 2,
        title: 'Examen de Historia',
        questions: [
            {
                id: 1,
                text: '¿En qué año llegó Colón a América?',
                options: ['1490', '1491', '1492', '1493', '1494'],
                correctAnswer: '1492'
            },
            {
                id: 2,
                text: '¿Quién fue el primer presidente de EEUU?',
                options: ['Lincoln', 'Washington', 'Jefferson', 'Adams', 'Franklin'],
                correctAnswer: 'Washington'
            }
        ]
    }
];

export const results = [];
