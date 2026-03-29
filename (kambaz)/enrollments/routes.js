import EnrollmentsDao from "./dao.js";

export default function enrollmentRoutes(app, db) {
  const dao = EnrollmentsDao(db);

  app.get("/api/users/:userId/courses", (req, res) => {
    const { userId } = req.params;
    const courses = dao.findCoursesForUser(userId);
    res.json(courses);
  });

  app.get("/api/courses/:courseId/users", (req, res) => {
    const { courseId } = req.params;
    const users = dao.findUsersForCourse(courseId);
    res.json(users);
  });

  app.post("/api/users/:userId/courses/:courseId", (req, res) => {
    const { userId, courseId } = req.params;
    dao.enrollUserInCourse(userId, courseId);
    res.sendStatus(200);
  });

  app.delete("/api/users/:userId/courses/:courseId", (req, res) => {
    const { userId, courseId } = req.params;
    dao.unenrollUserFromCourse(userId, courseId);
    res.sendStatus(200);
  });

  app.get("/api/users/:userId/courses/:courseId", (req, res) => {
    const { userId, courseId } = req.params;
    const enrolled = dao.isUserEnrolledInCourse(userId, courseId);
    res.json({ enrolled });
  });
}