import { v4 as uuidv4 } from "uuid";
export default function EnrollmentsDao(db) {
  function enrollUserInCourse(userId, courseId) {
    const { enrollments } = db;
    enrollments.push({ _id: uuidv4(), user: userId, course: courseId });
  }

  function unenrollUserFromCourse(userId, courseId) {
    db.enrollments = db.enrollments.filter(
      (e) => !(e.user === userId && e.course === courseId)
    );
  }

  function findCoursesForUser(userId) {
    const { enrollments, courses } = db;
    return enrollments
      .filter((e) => e.user === userId)
      .map((e) => courses.find((c) => c._id === e.course))
      .filter(Boolean);
  }

  function findUsersForCourse(courseId) {
    const { enrollments, users } = db;
    return enrollments
      .filter((e) => e.course === courseId)
      .map((e) => users.find((u) => u._id === e.user))
      .filter(Boolean);
  }

  function isUserEnrolledInCourse(userId, courseId) {
    return db.enrollments.some(
      (e) => e.user === userId && e.course === courseId
    );
  }

  return {
    enrollUserInCourse,
    unenrollUserFromCourse,
    findCoursesForUser,
    findUsersForCourse,
    isUserEnrolledInCourse,
  };
}