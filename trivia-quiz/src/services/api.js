const API_URL = "http://localhost:4000";

export async function getQuizzes() {
  const res = await fetch(`${API_URL}/quizzes`);
  if (!res.ok) {
    throw new Error("Failed to fetch quizzes");
  }
  return res.json();
}

export async function getQuizBySlug(slug) {
  const res = await fetch(`${API_URL}/quizzes?slug=${slug}`);
  if (!res.ok) {
    throw new Error("Failed to fetch quiz");
  }
  const data = await res.json();

  return data[0];
}
