
import { useLocation, Link, useNavigate } from "react-router-dom";

function ResultPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state;

 
  if (!state) {
    return (
      <main>
        <p>No result data. Please take a quiz first.</p>
        <Link to="/">Back to categories</Link>
      </main>
    );
  }

  const { quizTitle, quizSlug, score, totalQuestions, answers } = state;
  const percentage = Math.round((score / totalQuestions) * 100);

  const correctAnswers = answers.filter(
    (a) => a.selectedOptionIndex === a.correctOptionIndex
  ).length;
  const wrongAnswers = totalQuestions - correctAnswers;

  return (
    <main>
      <h1>Results: {quizTitle}</h1>

      <section className="result-card">
        <h2>Your performance</h2>
        <p>
          Score: <strong>{score}</strong> / <strong>{totalQuestions}</strong>
        </p>
        <p>Correct answers: {correctAnswers}</p>
        <p>Wrong answers: {wrongAnswers}</p>
        <p>Accuracy: {percentage}%</p>

        <div className="result-actions">
          <button
            type="button"
            onClick={() => {
              
              navigate(`/quiz/${quizSlug}`);
            }}
          >
            Retry this quiz
          </button>

          <Link to="/" className="back-home-btn">
            Try another category
          </Link>
        </div>
      </section>

      <section className="review-section">
        <h2>Review your answers</h2>
        <ul className="review-list">
          {answers.map((item, index) => {
            const correctText = item.options[item.correctOptionIndex];
            const userText =
              item.selectedOptionIndex != null
                ? item.options[item.selectedOptionIndex]
                : "No answer";

            const isCorrect =
              item.selectedOptionIndex === item.correctOptionIndex;

            return (
              <li key={item.questionId} className="review-item">
                <div className="review-header">
                  <span className="review-number">
                    Question {index + 1}
                  </span>
                  <span
                    className={`difficulty difficulty-${item.difficulty}`}
                  >
                    {item.difficulty}
                  </span>
                  <span
                    className={`answer-status ${
                      isCorrect ? "correct" : "wrong"
                    }`}
                  >
                    {isCorrect ? "Correct" : "Wrong"}
                  </span>
                </div>

                <p className="review-question">{item.question}</p>

                <p className="review-line">
                  <strong>Your answer:</strong> {userText}
                </p>
                <p className="review-line">
                  <strong>Correct answer:</strong> {correctText}
                </p>
              </li>
            );
          })}
        </ul>
      </section>
    </main>
  );
}

export default ResultPage;
