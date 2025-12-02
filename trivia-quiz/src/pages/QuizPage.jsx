
import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getQuizBySlug } from "../services/api";
import QuestionCard from "../components/QuestionCard.jsx";
import ProgressBar from "../components/ProgressBar.jsx";


function QuizPage() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const [quiz, setQuiz] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOptionIndex, setSelectedOptionIndex] = useState(null);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState([]); 

  useEffect(() => {
    async function loadQuiz() {
      try {
        const data = await getQuizBySlug(slug);
        if (!data) {
          setError("Quiz not found");
        } else {
          setQuiz(data);
        }
      } catch (err) {
        setError("Failed to load quiz");
      } finally {
        setLoading(false);
      }
    }
    loadQuiz();
  }, [slug]);

  if (loading) return <main>Loading quiz...</main>;
  if (error) return <main>{error}</main>;
  if (!quiz) return null;

  const questions = quiz.questions;
  const totalQuestions = questions.length;

  const handleSelectOption = (index) => {
    setSelectedOptionIndex(index);
  };

  const handleNext = () => {
    const currentQuestion = questions[currentIndex];

    const isCorrect = selectedOptionIndex === currentQuestion.correctOptionIndex;

    
    if (isCorrect) {
      setScore((prev) => prev + 1);
    }

   
    setAnswers((prev) => [
      ...prev,
      {
        questionId: currentQuestion.id,
        question: currentQuestion.question,
        options: currentQuestion.options,
        correctOptionIndex: currentQuestion.correctOptionIndex,
        selectedOptionIndex,
        difficulty: currentQuestion.difficulty,
      },
    ]);

    if (currentIndex === totalQuestions - 1) {
      navigate("/result", {
        state: {
          quizTitle: quiz.title,
          quizSlug: quiz.slug,
          score: isCorrect ? score + 1 : score, 
          totalQuestions,
          answers: [
            ...answers,
            {
              questionId: currentQuestion.id,
              question: currentQuestion.question,
              options: currentQuestion.options,
              correctOptionIndex: currentQuestion.correctOptionIndex,
              selectedOptionIndex,
              difficulty: currentQuestion.difficulty,
            },
          ],
        },
      });
      return;
    }

   
    setCurrentIndex((prev) => prev + 1);
    setSelectedOptionIndex(null);
  };

  const currentQuestion = questions[currentIndex];

  return (
    <main>
      <h1>{quiz.title}</h1>
      <p>{quiz.description}</p>


      <ProgressBar
      currentIndex={currentIndex}
      totalQuestions={totalQuestions}
      />

      
      <QuestionCard
        question={currentQuestion}
        currentIndex={currentIndex}
        totalQuestions={totalQuestions}
        selectedOptionIndex={selectedOptionIndex}
        onSelectOption={handleSelectOption}
        onNext={handleNext}
        isLastQuestion={currentIndex === totalQuestions - 1}
      />
    </main>
  );
}

export default QuizPage;
