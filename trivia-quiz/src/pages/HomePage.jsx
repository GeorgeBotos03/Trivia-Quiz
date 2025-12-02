// src/pages/HomePage.jsx
import { useEffect, useState } from "react";
import { getQuizzes } from "../services/api";
import { Link } from "react-router-dom";

function HomePage() {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadQuizzes() {
      try {
        const data = await getQuizzes();
        setQuizzes(data);
      } catch (err) {
        setError("Failed to load quizzes");
      } finally {
        setLoading(false);
      }
    }

    loadQuizzes();
  }, []);

  if (loading) {
    return (
      <main className="home">
        <div className="home-inner">
          <p className="home-loading">Loading quizzes...</p>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="home">
        <div className="home-inner">
          <p className="home-error">{error}</p>
        </div>
      </main>
    );
  }

  return (
    <main className="home">
      <div className="home-inner">
        <header className="home-header">
          <p className="home-badge">🎮 Trivia Time</p>
          <h1 className="home-title">Boost your knowledge with quick quizzes</h1>
          <p className="home-subtitle">
            Choose a category and see how many correct answers you can give.
            Each quiz has questions of varying difficulty – easy, medium, hard.
          </p>
        </header>

        <section className="home-grid">
          {quizzes.map((quiz) => (
            <Link
              key={quiz.id}
              to={`/quiz/${quiz.slug}`}
              className="quiz-card"
            >
              <div className="quiz-card-top">
                <div className="quiz-icon">
                  {quiz.slug === "history" && "📜"}
                  {quiz.slug === "geography" && "🌍"}
                  {quiz.slug === "general-knowledge" && "💡"}
                  {quiz.slug === "science" && "🔬"}
                  {!["history","geography","general-knowledge","science"].includes(quiz.slug) && "❓"}
                </div>
                <div>
                  <h2 className="quiz-title">{quiz.title}</h2>
                  <p className="quiz-description">{quiz.description}</p>
                </div>
              </div>

              <div className="quiz-card-bottom">
                <span className="quiz-meta">
                  {quiz.questions.length} questions
                </span>
                <span className="quiz-cta">Start quiz →</span>
              </div>
            </Link>
          ))}
        </section>
      </div>
    </main>
  );
}

export default HomePage;
