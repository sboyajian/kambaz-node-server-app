import AssignmentsDao from "./dao.js";

export default function assignmentRoutes(app) {
  const dao = AssignmentsDao();

  app.get("/api/courses/:courseId/assignments", async (req, res) => {
    const { courseId } = req.params;
    const assignments = await dao.findAssignmentsForCourse(courseId);
    res.json(assignments);
  });

  app.get("/api/courses/:courseId/assignments/:assignmentId", async (req, res) => {
    const { assignmentId } = req.params;
    const assignment = await dao.findAssignmentById(assignmentId);
    if (!assignment) return res.status(404).json({ error: "Not found" });
    res.json(assignment);
  });

  app.post("/api/courses/:courseId/assignments", async (req, res) => {
    const { courseId } = req.params;
    const assignment = { ...req.body, course: courseId };
    const newAssignment = await dao.createAssignment(assignment);
    res.status(201).json(newAssignment);
  });

  app.put("/api/courses/:courseId/assignments/:assignmentId", async (req, res) => {
    const { assignmentId } = req.params;
    const updated = await dao.updateAssignment(assignmentId, req.body);
    if (!updated) return res.status(404).json({ error: "Not found" });
    res.json(updated);
  });

app.delete("/api/assignments/:assignmentId", async (req, res) => {
  const { assignmentId } = req.params;
  const status = await dao.deleteAssignment(assignmentId);
  res.sendStatus(204);
});
}