// src/components/ProgressBar.jsx
function ProgressBar({ currentIndex, totalQuestions }) {
  const progress = ((currentIndex + 1) / totalQuestions) * 100;

  return (
    <div className="progress-wrapper">
      <div className="progress-labels">
        <span>Progress</span>
        <span>
          {currentIndex + 1} / {totalQuestions}
        </span>
      </div>

      <div className="progress-track">
        <div
          className="progress-fill"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}

export default ProgressBar;
