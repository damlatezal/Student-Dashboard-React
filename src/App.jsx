import { useState, useMemo } from "react";
import "./styles/lab-styles.css";
import StudentList from "./components/StudentList.jsx";
import StudentForm from "./components/StudentForm.jsx";
import StudentControls from "./components/StudentControls.jsx";

const initialStudents = [
  { id: 1, name: "Sevval", grade: 85 },
  { id: 2, name: "Damla", grade: 72 },
  { id: 3, name: "Eren", grade: 55 },
];

export default function App() {
  const [students, setStudents] = useState(initialStudents);
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [sortDir, setSortDir] = useState("desc");

  function addStudent(newStudent) {
    const exists = students.some(
      (s) => s.name.trim().toLowerCase() === newStudent.name.trim().toLowerCase()
    );
    if (exists) return { ok: false, error: "This name already exists." };
    setStudents((prev) => [...prev, newStudent]);
    return { ok: true };
  }

  function deleteStudent(id) {
    setStudents((prev) => prev.filter((s) => s.id !== id));
  }

  const visibleStudents = useMemo(() => {
    let list = [...students];
    if (filter !== "all") {
      const passWanted = filter === "pass";
      list = list.filter((s) => (s.grade >= 60) === passWanted);
    }
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter((s) => s.name.toLowerCase().includes(q));
    }
    list.sort((a, b) =>
      sortDir === "desc" ? b.grade - a.grade : a.grade - b.grade
    );
    return list;
  }, [students, filter, query, sortDir]);

  return (
    <div className="app">
      <header className="header">Student Dashboard</header>
      <StudentForm onAdd={addStudent} />
      <StudentControls
        filter={filter}
        onFilterChange={setFilter}
        query={query}
        onQueryChange={setQuery}
        sortDir={sortDir}
        onToggleSort={() => setSortDir((d) => (d === "desc" ? "asc" : "desc"))}
      />
      <StudentList
        students={visibleStudents}
        onDelete={deleteStudent}
        query={query}
      />
    </div>
  );
}
