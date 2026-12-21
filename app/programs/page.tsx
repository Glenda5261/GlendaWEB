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

          <div className="mx-auto my-5 max-w-3xl bg-black/40 backdrop-blur-md border border-slate-800/60 rounded-sm m-5 overflow-hidden">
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
            <div className="flex flex-col md:flex-row">
              <div className="flex-1 p-4">Files</div>
              <div className="flex-1 p-4">Files</div>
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
