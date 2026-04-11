import model from "./model.js";
import CourseModel from "../courses/model.js";

export default function EnrollmentsDao() {
  async function findCoursesForUser(userId) {
    const enrollments = await model.find({ user: userId });
    const courseIds = enrollments.map((e) => e.course);
    const courses = await CourseModel.find(
      { _id: { $in: courseIds } },
      { name: 1, description: 1 } 
    );
    return courses.filter(Boolean);
  }
 async function findUsersForCourse(courseId) {
   const enrollments = await model.find({ course: courseId }).populate("user");
   return enrollments.map((enrollment) => enrollment.user);
 }
 function unenrollAllUsersFromCourse(courseId) {
   return model.deleteMany({ course: courseId });
 }


function enrollUserInCourse(userId, courseId) {
  return model.create({
    user: userId,
    course: courseId,
    _id: `${userId}-${courseId}`,
  });
}
function unenrollUserFromCourse(user, course) {
  return model.deleteOne({ user, course });
}

 function unenrollUserFromCourse(user, course) {
   return model.deleteOne({ user, course });
 }


 return {
   findCoursesForUser,
   findUsersForCourse,
   enrollUserInCourse,
   unenrollUserFromCourse,
   unenrollAllUsersFromCourse,
 };
}
