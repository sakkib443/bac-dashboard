import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Root from "./Layout/Root";
import Dashbourd from "./Page/Dahbourd/Dashbourd";
import Students from "./Page/UserManagement/Students";
import Mentors from "./Page/MentorManagement/Mentors";
import Admin from "./Page/UserManagement/Admin";

import AddMentors from "./Page/MentorManagement/AddMentors";
import Courses from "./Page/CourseManagement/Courses";
import AddCourse from "./Page/CourseManagement/AddCourse";
import AddCourseCategory from "./Page/CourseManagement/AddCourseCategory";
import CoorseCategory from "./Page/CourseManagement/CoorseCategory";




// --- Router ---
const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,   
    children: [
      { index: true, element: <Dashbourd></Dashbourd> },

      // Users
      { path: "/students", element: <Students></Students>},
      { path: "/teachers", element: <Mentors></Mentors>},
      { path: "/admin", element: <Admin></Admin>},

      // Course Management
      { path: "courses", element: <Courses></Courses>},
      { path: "addCourses", element: <AddCourse></AddCourse>},
      { path: "courseCategories", element: <CoorseCategory></CoorseCategory> },
      { path: "addCourseCategories", element: <AddCourseCategory></AddCourseCategory>},
  

      // Mentors
      { path: "mentors", element: <Mentors></Mentors> },
      { path: "addMentor", element: <AddMentors></AddMentors>},


    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
