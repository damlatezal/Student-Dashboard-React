import { useState } from "react";

export default function StudentForm({ onAdd }) {
  const [name, setName] = useState("");
  const [grade, setGrade] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    setError("");

    const trimmed = name.trim();
    const g = Number(grade);

    if (!trimmed) return setError("Name cannot be empty.");
    if (!Number.isFinite(g) || g < 0 || g > 100)
      return setError("Grade must be between 0 and 100.");

    const res = onAdd?.({ id: Date.now(), name: trimmed, grade: g });
    if (!res?.ok) return setError(res.error);

    setName("");
    setGrade("");
  }

  return (
    <form className="student-form" onSubmit={handleSubmit}>
      <input
        className="input"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        className="input"
        placeholder="Grade (0–100)"
        value={grade}
        onChange={(e) => setGrade(e.target.value)}
      />
      <button className="btn" type="submit">
        Add
      </button>
      {error && <div className="form-error">{error}</div>}
    </form>
  );
}
