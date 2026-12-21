import PropTypes from "prop-types";
import CourseTag from "./CourseTag";
import StatBadge from "./StatBadge";

export default function StudentCard({
  name,
  id,
  avatar,
  gpa,
  major,
  courses,
}) {
  return (
    <article className="studentCard">
      <div className="studentInfo">
        <span className="studentAvatar">{avatar}</span>

        <div>
          <h2>{name}</h2>
          <p>{major}</p>
          <p>Student ID: {id}</p>
        </div>
      </div>

      <StatBadge label="GPA" value={gpa} />

      <div className="courseList">
        {courses.map((course) => (
          <CourseTag
            key={course.courseName}
            courseName={course.courseName}
            color={course.color}
          />
        ))}
      </div>
    </article>
  );
}

StudentCard.propTypes = {
  name: PropTypes.string.isRequired,
  id: PropTypes.string.isRequired,
  avatar: PropTypes.string.isRequired,
  gpa: PropTypes.number.isRequired,
  major: PropTypes.string.isRequired,
  courses: PropTypes.arrayOf(
    PropTypes.shape({
      courseName: PropTypes.string.isRequired,
      color: PropTypes.string.isRequired,
    }),
  ).isRequired,
};