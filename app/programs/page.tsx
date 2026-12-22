import Link from "next/link";

export default function ProgramsPage() {
  return (
    <div className="px-4 py-10 md:px-6 md:py-16 text-white text-center">
      <div>
      <span className="inline-block text-sm font-medium tracking-widest uppercase text-red-400 border border-red-700/50 rounded-full px-4 py-1">
        Glenda Programs
      </span>
      </div>
        <div className="m-2">
          <span className='text-slate-400 text-sm'>
            Unlock your PC's full potential with our Windows playbook
            </span>
        </div>
          <div className="group mx-auto my-5 max-w-3xl bg-black/40 backdrop-blur-md border border-slate-800/60 rounded-sm overflow-hidden">
            <div className="p-5 md:p-6 text-left bg-linear-to-r from-red-800/70 to-black/40">
            <div className="flex flex-wrap items-baseline gap-3 pb-1">
              <h1 className="text-xl md:text-2xl">GlendaOS Playbook</h1>
              <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm md:text-base">Compatible with </span>
              {["Win11"].map((win) => (<span key={win} className="rounded-xl border border-red-400 bg-black/40 px-1 py-0.5 text-xs ">{win}</span>))}
              </div>
            </div>
            
            
            <span className="block text-slate-300 text-base ">v1.0.0 Released</span>
            </div> 

            <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-out">
              <div className="overflow-hidden">
                <div className="flex flex-wrap items-center   justify-between gap-3 px-5 py-2 md:px-5 py-3">
                  <span className="text-slate-300 text-xs md:text-sm">Fresh Windows installation is recommended</span>
                  <div className="flex flex-wrap items-center gap-3">

                    <a href="#" className="inline-flex items-center text-xs md:text-sm bg-red-700 hover:bg-red-600 transition-colors font-semibold px-3 py-2 rounded-lg">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" strokeWidth="2.5" stroke="currentColor" className="w-4 h-4 mr-2">
                      <path d="M12 3v12m0 0l-4-4m4 4l4-4M4 17v2a2 2 0 002 2h12a2 2 0 002-2v-2" />
                      </svg>
                      Download GlendaOS
                    </a>
                    <a href="#" className="inline-flex items-center text-xs md:text-sm border border-slate-500 hover:border-white transition-colors px-3 py-2 rounded-lg text-slate-200">
                     <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" strokeWidth="2.5" stroke="currentColor" className="w-4 h-4 mr-2">
                      <path d="M15 3h6v6 M10 14 21 3 M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                      </svg> 
                      Get AME Wizard
                    </a>
                  </div>
                </div>
              </div>
            </div>

            
          </div>
      <Link
        href="/"
        className="inline-block border border-slate-500 hover:border-white transition-colors px-8 py-3 rounded-lg mt-10 text-slate-200"
      >
        Back to Home
      </Link>
    </div>
  );
}
