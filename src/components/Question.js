import { Form } from 'react-bootstrap';

function Question({ question, options, selectedAnswer, onAnswerChange }) {
  return (
    <div className="mb-4 p-3 border rounded">
      <h5>{question}</h5>
      {options.map((option, index) => (
        <Form.Check
          key={index}
          type="radio"
          name={`question-${question}`}
          id={`${question}-${index}`}
          label={option}
          checked={selectedAnswer === index}
          onChange={() => onAnswerChange(index)}
          className="mb-2"
        />
      ))}
    </div>
  );
}

export default Question;
