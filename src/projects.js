import Amazon from "./assets/projects/Amazon.png"
import Crud from "./assets/projects/Crud.png"
import Weather from "./assets/projects/Weather.png"
import Portfolio from "./assets/projects/Portfolio.png"
// Using Portfolio as placeholder for missing images
const Flixcom = Portfolio;
const Expense = Portfolio;

const projects = [
    {
        id: "1",
        Name: "Amazon Clone",
        Technologies: "ReactJS, NodeJS, Express, MangoDB , Tailwind CSS",
        Description: "Developed a listing site with dynamic content & responsive design. Implemented user auth for secure interactions & integrated a seamless shopping cart system for enhanced UX & efficient transactions.",
        Image: { Amazon },
        Link: "https://amazon-ui-nine.vercel.app/",
    },
    {
        id: "2",
        Name: "CRUD System With Login",
        Technologies: "ReactJS, NodeJS, Express, MangoDB, Bootstrap",
        Description: "Hosted frontend on Vercel & backend on Render for scalability & reliable data management. Developed feature-rich CRUD app with robust user auth, ensuring secure ops & smooth user interactions.",
        Image: { Crud },
        Link: "https://crud-mern-blue.vercel.app/",
    },
      {
        id: "3",
        Name: "Flixcom TV & Movies (Angular)",
        Technologies: "Angular, NodeJS, Express, Bootstrap,API",
        Description: "Flixcom TV & Movies is a web application built with Angular for the front-end, and Node.js with Express.js for the back-end. It allows users to browse and view movies and TV shows.",
        Image: { Flixcom },
        Link: "https://flixcomshow.netlify.app/",
    },
      {
        id: "4",
        Name: "Expense Management (PHP)",
        Technologies: "PHP,HTML,CSS,JS, Bootstrap",
        Description: "Expense Management System using PHP, HTML, CSS, JavaScript, MySQL, and JWT",
        Image: { Expense },
        Link: "",
    },
]

export default projects;
