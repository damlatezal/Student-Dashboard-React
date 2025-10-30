import StudentItem from "./StudentItem.jsx";

export default function StudentList({ students, onDelete, query }) {
  if (students.length === 0) {
    if (query.trim()) {
      return (
        <p className="no-data">
          No students match “<em>{query}</em>”
        </p>
      );
    }
    return <p className="no-data">No students yet — use the form above.</p>;
  }

  return (
    <ul className="student-list">
      {students.map((s) => (
        <StudentItem key={s.id} student={s} onDelete={onDelete} />
      ))}
    </ul>
  );
}
