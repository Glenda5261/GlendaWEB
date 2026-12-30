"use client";

import Link from "next/link";
import path from "path/win32";
import { useState } from "react";

const sortoptions = ["Relevance", "Downloads", "Date updated"];

export default function ProgramsPage() {
  const [open, setOpen] = useState(false);
  const [sort, setSort] = useState(sortoptions[0]);


  return (
    <div className="px-4 py-10 md:px-6 md:py-16 text-white text-center">

      <span className="inline-block text-sm font-medium tracking-widest uppercase text-red-400 border border-red-700/50 rounded-full px-4 py-1">
        Glenda Programs
      </span>
      <div className="flex flex-wrap md:flex-nowrap items-center justify-between max-w-3xl mx-auto gap-3 pt-6">
        <div className="group relative w-full max-w-xl">

          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
            className="pointer-events-none absolute left-4 top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-slate-500 transition-colors group-focus-within:text-slate-300"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-4-4" />
          </svg>
          
          <input type="text" placeholder="Search programs..." className="text-slate-300 w-full bg-black/40 backdrop-blur-md border border-slate-800/60 rounded-xl pl-9 pr-4 py-2 placeholder:text-slate-500 text-sm focus:outline-none focus:border-red-700/50" />
        </div>
        
        <div className="group relative w-53 shrink-0">
          <button onClick={() => setOpen(!open)} aria-expanded={open} className="flex items-center text-left w-full whitespace-nowrap px-4 py-2 text-slate-400 text-sm bg-black/40 backdrop-blur-md border border-slate-800/60 rounded-xl hover:border-red-700/50 transition-colors">
            Sort by:
            <span className="ml-1 text-slate-300">{sort}</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              className={`size-4 ml-auto shrink-0 inline-block transition-transform ${open ? "rotate-90" : "-rotate-90"}`}
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>

          {open && (
            <ul className="absolute top-full overflow-hidden left-0 w-full bg-black/40 backdrop-blur-md border border-slate-800/60 rounded-xl mt-2 ">
              {sortoptions.map((option) => (
                <li key={option}>
                  <button
                    onClick={() => {
                      setSort(option);
                      setOpen(false);
                    }}
                    className={`block w-full text-left px-4 py-2 text-sm ${sort === option ? "bg-red-700/50 text-red-200" : "hover:bg-slate-800/50 text-slate-300"}`}
                  >
                    {option}
                  </button>
                </li>
              ))}
            </ul>
          )} 
        </div>
        
      </div>
      
    </div>
  );
}
