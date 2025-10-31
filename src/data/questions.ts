export const mockQuestions = {
  'C++': [
    { q: 'What is the difference between malloc() and new?', difficulty: 'medium', answer: 'new is an operator, malloc is a function. new calls constructors, malloc does not.' },
    { q: 'Explain virtual functions and polymorphism', difficulty: 'hard', answer: 'Virtual functions enable runtime polymorphism through dynamic binding.' },
    { q: 'What is RAII?', difficulty: 'medium', answer: 'Resource Acquisition Is Initialization - managing resources via object lifetime.' }
  ],
  'Python': [
    { q: 'What are decorators in Python?', difficulty: 'medium', answer: 'Functions that modify the behavior of other functions or methods.' },
    { q: 'Explain list comprehension with example', difficulty: 'easy', answer: '[x**2 for x in range(10)] creates a list of squares.' },
    { q: 'What is the GIL?', difficulty: 'hard', answer: 'Global Interpreter Lock - prevents multiple threads from executing Python bytecode simultaneously.' }
  ],
  'Data Science': [
    { q: 'What is overfitting and how to prevent it?', difficulty: 'medium', answer: 'Model learns training data too well. Prevent with regularization, cross-validation, more data.' },
    { q: 'Explain bias-variance tradeoff', difficulty: 'hard', answer: 'Balance between model simplicity (bias) and flexibility (variance).' }
  ]
};
