const assignment = {
  id: 1, title: "NodeJS Assignment",
  description: "Create a NodeJS server with ExpressJS",
  due: "2021-10-10", completed: false, score: 0,
};
const module = {
  id: 1, name: "Working With Objects",
  description: "Create a NodeJS server with ExpressJS",
  course: "Web Development"
};
export default function WorkingWithObjects(app) {
  const getAssignment = (req, res) => {
    res.json(assignment);
  };
  const getAssignmentTitle = (req, res) => {
    res.json(assignment.title);
  };
const getModule = (req, res) => {
    res.json(module);
  };
  const getModuleName = (req, res) => {
    res.json(module.name);
  };
  app.get("/lab5/assignment/title", getAssignmentTitle);
  app.get("/lab5/assignment", getAssignment);
  app.get("/lab5/module", getModule);
  app.get("/lab5/module/name", getModuleName);
  const setAssignmentTitle = (req, res) => {
   const { newTitle } = req.params;
   assignment.title = newTitle;
   res.json(assignment);
 };
   const setAssignmentScore = (req, res) => {
   const { newScore } = req.params;
   assignment.score = newScore;
   res.json(assignment);
 };
    const setAssignmentCompleted = (req, res) => {
   const { newCompleted } = req.params;
   assignment.completed = newCompleted;
   res.json(assignment);
 };
   const setModuleName = (req, res) => {
   const { newName } = req.params;
   module.name = newName;
   res.json(module);
 };
 app.get("/lab5/assignment/title/:newTitle", setAssignmentTitle);
    app.get("/lab5/assignment/score/:newScore", setAssignmentScore);
    app.get("/lab5/assignment/completed/:newCompleted", setAssignmentCompleted);
 app.get("/lab5/module/name/:newName", setModuleName);

};
