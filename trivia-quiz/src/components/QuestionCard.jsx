// src/components/QuestionCard.jsx
function QuestionCard({
  question,
  currentIndex,
  totalQuestions,
  selectedOptionIndex,
  onSelectOption,
  onNext,
  isLastQuestion
}) {
  return (
    <div className="question-card">
      <div className="question-header">
        <span>
          Question {currentIndex + 1} / {totalQuestions}
        </span>
        <span className={`difficulty difficulty-${question.difficulty}`}>
          {question.difficulty}
        </span>
      </div>

      <h2 className="question-text">{question.question}</h2>

      <div className="options-list">
        {question.options.map((option, index) => {
          const isSelected = selectedOptionIndex === index;

          return (
            <button
              key={index}
              type="button"
              className={`option-btn ${isSelected ? "selected" : ""}`}
              onClick={() => onSelectOption(index)}
            >
              {option}
            </button>
          );
        })}
      </div>

      <div className="question-footer">
        <button
          type="button"
          className="next-btn"
          onClick={onNext}
          disabled={selectedOptionIndex === null}
        >
          {isLastQuestion ? "Finish quiz" : "Next question"}
        </button>
      </div>
    </div>
  );
}

export default QuestionCard;
