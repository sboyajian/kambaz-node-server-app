import EnrollmentsDao from "./dao.js";

export default function enrollmentRoutes(app, db) {
  const dao = EnrollmentsDao(db);

  app.get("/api/users/:userId/courses", async (req, res) => {
    const { userId } = req.params;
    const courses = await dao.findCoursesForUser(userId);
    res.json(courses);
  });

  app.get("/api/courses/:courseId/users", async (req, res) => {
    const { courseId } = req.params;
    const users = await dao.findUsersForCourse(courseId);
    res.json(users);
  });

  app.post("/api/users/:userId/courses/:courseId", async (req, res) => {
    const { userId, courseId } = req.params;
    await dao.enrollUserInCourse(userId, courseId);
    res.sendStatus(200);
  });

  app.delete("/api/users/:userId/courses/:courseId", async (req, res) => {
    const { userId, courseId } = req.params;
    await dao.unenrollUserFromCourse(userId, courseId);
    res.sendStatus(200);
  });

  app.get("/api/users/:userId/courses/:courseId", async (req, res) => {
    const { userId, courseId } = req.params;
    const enrolled = await dao.isUserEnrolledInCourse(userId, courseId);
    res.json({ enrolled });
  });
}