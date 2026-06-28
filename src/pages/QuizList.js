import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Container, Button } from 'react-bootstrap';
import Question from '../components/Question';
import { quizQuestions } from '../data/quizData';

function QuizList() {
  const [answers, setAnswers] = useState({});

  const handleAnswerChange = (questionId, optionIndex) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: optionIndex,
    }));
  };

  const handleSubmit = () => {
    let score = 0;
    quizQuestions.forEach((q) => {
      if (answers[q.id] === q.answer) {
        score += 1;
      }
    });
    alert(`You scored ${score} out of ${quizQuestions.length}`);
  };

  return (
    <Container>
      <h2 className="mb-4">Food Quiz</h2>
      <p className="mb-3">
        <Link to="/">Back to Home</Link>
        {' | '}
        <Link to="/news">Read News</Link>
      </p>
      {quizQuestions.map((q) => (
        <Question
          key={q.id}
          question={q.question}
          options={q.options}
          selectedAnswer={answers[q.id]}
          onAnswerChange={(index) => handleAnswerChange(q.id, index)}
        />
      ))}
      <Button variant="primary" onClick={handleSubmit}>
        Submit Quiz
      </Button>
    </Container>
  );
}

export default QuizList;
