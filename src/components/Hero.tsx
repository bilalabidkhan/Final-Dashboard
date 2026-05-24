import React from 'react'
import { FaCircleUser } from 'react-icons/fa6'

const Hero = () => {
  return (
    <div className="w-full flex items-center justify-center px-4 pt-10 sm:pt-16 lg:pt-20">
     <div className="flex w-full max-w-2xl flex-col items-center justify-center text-center">

      {/* CARD */}
       <div className="w-full max-w-lg border border-gray-700 rounded-xl p-4 sm:p-6 bg-gray-800/90 shadow-lg">

        <h2 className="text-lg sm:text-xl font-serif font-bold text-cyan-400 mb-6">
          Nexe-Agent Internship
        </h2>

        <div className="flex flex-col space-y-4 text-gray-300">

         {/* Row */}
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-gray-700 pb-2 gap-1 sm:gap-0">
           <p className="text-cyan-400 text-sm">Name</p>
           <p className="text-sm sm:text-lg font-medium break-words">
            Mohammad Bilal Khan
           </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-gray-700 pb-2 gap-1 sm:gap-0">
          <p className="text-cyan-400 text-sm">Student ID</p>
          <p className="text-sm sm:text-lg font-medium">NXAB100240</p>
        </div>

        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-gray-700 pb-2 gap-1 sm:gap-0">
          <p className="text-cyan-400 text-sm">Email</p>
          <p className="text-sm sm:text-lg font-medium break-all">
            bilalabid6578@gmail.com
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-gray-700 pb-2 gap-1 sm:gap-0">
          <p className="text-cyan-400 text-sm">Position</p>
          <p className="text-sm sm:text-lg font-medium">
            Frontend Developer Intern
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-gray-700 pb-2 gap-1 sm:gap-0">
          <p className="text-cyan-400 text-sm">Company</p>
          <p className="text-sm sm:text-lg font-medium">Nexe-Agent</p>
        </div>

        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center">
          <p className="text-cyan-400 text-sm">Duration</p>
          <p className="text-sm sm:text-lg font-medium">
            1 May - 31 May 2026
          </p>
        </div>

      </div>
    </div>

  </div>
</div>
  )
}

export default Hero
