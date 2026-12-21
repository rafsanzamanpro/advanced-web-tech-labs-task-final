import DashboardHeader from "./components/DashboardHeader";
import StudentCard from "./components/StudentCard";
import StatBadge from "./components/StatBadge";
import students from "./data/students";
import "./App.css";

export default function App() {
  const navLinks = [
    { label: "Dashboard", href: "#dashboard" },
    { label: "Students", href: "#students" },
  ];

  return (
    <div className="app">
      <DashboardHeader
        title="Student Dashboard"
        tagline="Track students, courses, and academic progress."
        navLinks={navLinks}
      />

      <main id="dashboard" className="dashboard">
        <section className="welcomeSection">
          <h2>Welcome to your dashboard</h2>
          <p>Here is a quick overview of your students.</p>
        </section>

        <section className="statsSection">
          <StatBadge label="Total Students" value={students.length} />
          <StatBadge label="Average GPA" value="3.6" />
        </section>

        <section id="students" className="studentsSection">
          <h2>Students</h2>

          <div className="studentGrid">
            {students.map((student) => (
              <StudentCard
                key={student.id}
                name={student.name}
                id={student.id}
                avatar={student.avatar}
                gpa={student.gpa}
                major={student.major}
                courses={student.courses}
              />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}