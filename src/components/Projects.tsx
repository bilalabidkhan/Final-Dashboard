import React from 'react'
import { FaBell, FaChartLine, FaExternalLinkAlt, FaGithub, FaLaptop, FaMagic, FaPuzzlePiece, FaWpforms } from 'react-icons/fa'

const project = [
  {
   id: "Project 1",
   level: "Beginner",
   icon: <FaLaptop />,
   title: "Responsive Landing Page",
   discription: "Responsive landing page with hero section, features grid, testimonials, smooth scrolling, and modern UI design for all devices.",
   features: ["Hero Section", "Responsive Design", "Smooth Scroll", "Testimonials"],
   github: "https://github.com/bilalabidkhan/Landing_Page.git",
   live: "https://landing-page-one-ruby-77.vercel.app/",
  },
  {
   id: "Project 2",
   level: "Beginner",
   icon: <FaMagic />,
   title: "Animated UI Component",
   discription: "Interactive modal, sidebar, and accordion components with smooth animations using Framer Motion for a modern user experience.",
   features: ["Modal Popup", "Sidebar Drawer", "Accordion", "Framer Motion"],
   github: "https://github.com/bilalabidkhan/Animated_UI_Component.git",
   live: "https://animated-ui-component.vercel.app/",
  },
  {
   id: "Project 3",
   level: "Intermediate",
   icon: <FaChartLine />,
   title: "Admin Dashboard UI",
   discription: "Modern admin dashboard with sidebar navigation, charts, paginated tables, and dark/light mode support.",
   features: ["Sidebar Navigation", "Charts (Recharts)", "Dark/Light Mode", "Table with Pagination"],
   github: "https://github.com/bilalabidkhan/Admin_Dashboard.git",
   live: "https://admin-dashboard-chi-kohl-95.vercel.app/",
  },
  {
   id: "Project 4",
   level: "Intermediate",
   icon: <FaWpforms/>,
   title: "Multi-Step Form",
   discription: "Multi-step form with validation, step navigation, and localStorage support to save user progress automatically.",
   features: ["Step Navigation", "Form Validation", "LocalStorage Save", "Progress Indicator"],
   github: "https://github.com/bilalabidkhan/Multi_Step_Form.git",
   live: "https://multi-step-form-rosy-iota.vercel.app/",
  },
  {
   id: "Project 5",
   level: "Advanced",
   icon: <FaPuzzlePiece/>,
   title: "Component Library",
   discription: "Reusable UI component library featuring buttons, cards, inputs, toasts, and a clean documentation page.",
   features: ["Buttons", "Cards", "Inputs", "Toast Notifications"],
   github: "https://github.com/bilalabidkhan/Component-Library.git",
   live: "https://component-library-tau-two.vercel.app/",
  },
  {
   id: "Project 6",
   level: "Advanced",
   icon: <FaBell/>,
   title: "Real-Time UI",
   discription: "Real-time web application with WebSocket integration, live notifications, and auto-refresh updates without page reload.",
   features: ["Live Notifications", "Real-time Updates", "WebSocket Integration", "Auto Refresh"],
   github: "https://github.com/bilalabidkhan/Real_Time_UI.git",
   live: "https://youtu.be/jI0aEsUBYzc",
  },
]

const Projects = () => {
  return (
    <div>
     <div className='w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 p-4 md:p-20'>
      {project.map((projects, index) => (
        <div key={index} className='bg-gray-800/90 p-8 border border-gray-600 hover:border-cyan-400 active:border-cyan-400 cursor-point transition-all duration-300 rounded-2xl'>
         
         <div className='flex items-center justify-between mb-5'>
          
          <p className='text-sm md:text-base font-serif font-bold border border-gray-700 bg-cyan-400/10 text-cyan-400 px-3 py-1 rounded-full'>
           {projects.id}
          </p>

          <span className={`px-3 py-1 rounded-2xl text-sm md:text-base
            ${
            projects.level === "Beginner" 
            ? "bg-green-400/10 text-green-400"
             : projects.level === "Intermediate" 
             ? "bg-yellow-400/10 text-yellow-400"
            : "bg-purple-400/10 text-purple-400"}`}>
            {projects.level}
          </span>
         </div>

         
          <p className='w-fit text-2xl md:text-3xl p-4 rounded-lg bg-gray-90 bg-cyan-400/10 text-cyan-400 mb-4'>
           {projects.icon}
          </p>

          <p className='text-lg sm:text-4xl text-cyan-400 font-bold mb-4'>
           {projects.title}
          </p>
      

          <p className='text-gray-400 text-xs md:text-base mb-4'>
           {projects.discription}
          </p>

          <ul className='grid grid-cols-2 space-y-1 text-[10px] sm:text-sm text-gray-300 mb-4'>
           {projects.features.map((f, i) => (
            <li key={i} className='flex items-center gap-2'>
              <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
              {f}
            </li>
           ))}
          </ul>

          <div className="flex gap-3 mt-5">
  
           {/* Live Demo Button */}
            <a
             target="_blank"
             rel="noopener noreferrer"
             href={projects.live}
             className="w-full flex items-center text-xs md:text-base justify-center gap-2 py-3 rounded-lg bg-cyan-400 text-black font-semibold hover:bg-cyan-300 transition">
              <FaExternalLinkAlt size={15} />
             Live Demo
            </a>

           {/* GitHub Button */}
            <a
             target="_blank"
             rel="noopener noreferrer"
             href={projects.github}
             className="w-full flex items-center text-xs md:text-base justify-center gap-2 py-3 rounded-lg bg-gray-900 border border-gray-600 text-gray-300 font-semibold hover:border-cyan-400 hover:text-cyan-400 transition">
              <FaGithub size={15} />
             GitHub
            </a>

          </div>
        </div>
      ))}
     </div>
    
    {/* Footer */}
     <div className='flex flex-col md:flex-row justify-between text-center p-6 bg-gray-800/90 border-t border-gray-600'>
      <p className='text-xs md:text-sm font-serif'>All projects successfully completed.</p>
      <p className='text-xs md:text-sm font-serif'>© 2026 Muhammad Bilal Khan. Internship Dashboard by Nexe-Agent</p>
     </div>

    </div>
  )
}

export default Projects