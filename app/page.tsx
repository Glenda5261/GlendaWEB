import Link from "next/link";

const formatsnum = (num: number) => new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 2 }).format(num);


const pillars = [
  {
    title: "Program A",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    version: "v1.0.0",
    loadcount: 1190000, //test
  },
  {
    title: "Program B",
    description:
      "lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    version: "v1.0.0",
    loadcount: 100000,
  },
  {
    title: "Program C",
    description:
      "lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    version: "v1.0.0",
    loadcount: 0,
  },
];

import { programdata } from "./programs/programdata";

const whatItDoes = [
  {
    name: "GlendaOS Playbook",
    tag: "Core",
    description:
      "A custom AME Wizard playbook that transforms standard Windows into a clean, responsive OS — debloat, privacy hardening, and performance tuning in one pass.",
    href: "/playbook",
    link: "Explore the Playbook",
  },
  {
    name: "Glenda Programs",
    tag: "Extras",
    description:
      "A hand-picked set of lightweight, open-source tools installed alongside the OS — from utilities to media — so a fresh system is useful from minute one.",
    href: "/programs",
    link: "Browse Programs",
  },
];

const steps = [
  {
    step: "01",
    title: "Install AME Wizard",
    description:
      "Grab the free AME Wizard tool — the framework that safely applies playbook modifications to Windows.",
  },
  {
    step: "02",
    title: "Apply the Playbook",
    description:
      "Drag the GlendaOS playbook into AME Wizard, pick your options, and let it run. Takes just a few minutes.",
  },
  {
    step: "03",
    title: "Reboot & Enjoy",
    description:
      "One restart later, you're on a debloated, private, tuned Windows — with every change documented.",
  },
];

export default function Home() {
  return (
    <div className="px-6 py-16 text-white">
      {/* Hero */}
      <section className="text-center">
        <h1 className="text-8xl sm:text-9xl font-bold ">
          Glenda
        </h1>
        <div className="flex gap-3 justify-center pt-6 text-sm font-medium tracking-widest uppercase">
          <span className="text-red-400 border border-red-700/50 rounded-full px-4 py-1">
            Non-Profit Project
          </span>
          <span className="text-slate-300 border border-slate-600/50 rounded-full px-4 py-1">
            Free & Open Source
          </span>
        </div>
        <p className="text-xl sm:text-2xl text-slate-300 max-w-2xl mx-auto font-light pt-10 leading-relaxed">
          Discover Windows optimizer programs through our open-source platform built for the community.
        </p>
        <div className="flex gap-4 justify-center pt-10">
          <Link
            href="/playbook"
            className="bg-red-700 hover:bg-red-600 transition-colors font-semibold px-8 py-3 rounded-lg"
          >
            Discover programs
          </Link>
          <Link
            href="https://github.com/Sapphxre5261/GlendaOS"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-slate-500 hover:border-white transition-colors px-8 py-3 rounded-lg text-slate-200"
          >
            GitHub
          </Link>
        </div>
      </section>

      {/* Pillars */}
      <section className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto pt-20">
        {programdata.map((p) => (
          <div
            key={p.name}
            className="bg-black/40 backdrop-blur-md border border-slate-800/60 rounded-xl p-6 hover:border-red-800/60 transition-colors"
          >
            <h3 className="flex items-center justify-between text-xl font-bold text-red-400">{p.name}
              <span className="inline-flex items-center text-xs font-bold text-slate-400">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" strokeWidth="3" stroke="currentColor" className="w-4 h-4 mr-2">
                      <path d="M12 3v12m0 0l-4-4m4 4l4-4M4 17v2a2 2 0 002 2h12a2 2 0 002-2v-2" />
                </svg>
                {formatsnum(p.downloadcount)}
              </span>
            </h3>
            <span className="text-xs font-bold text-slate-400">
              {p.version}
            </span>
            <p className="text-sm text-slate-400 pt-3 leading-relaxed">
              {p.description}
            </p>
          </div>
        ))}
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-14 max-w-6xl mx-auto py-24">
        <div className="">
          <h2 className="text-4xl lg:text-5xl font-bold leading-[1.2] py-6">Meet our Discord community</h2>
          <p className="text-slate-200 text-xl pb-6">
            Get help, share your feedback, and stay updated on the latest releases with developers
          </p>
          <a 
            href="https://discord.gg/24teYVRrcC" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-red-700 hover:bg-red-600 transition-colors font-semibold px-8 py-3 rounded-lg mt-4 inline-block"
          >
            Join our Discord
          </a>
        </div>
        <div className="flex flex-col justify-center">
          <div className="border-t-2 border-white/20 py-8">
            <p className="font-bold text-2xl text-red-400 pb-2">
              ‣ Get Support
            </p>
            <p className="text-slate-300">
              Feel free to ask questions and get help from the community.
            </p>
          </div>
          <div className="border-t-2 border-white/20 py-8">
             <p className="font-bold text-2xl text-red-400 pb-2">
              ‣ Stay Updated
            </p>
            <p className="text-slate-300">
              Be the first to hear about new versions.
            </p>
          </div>
          <div className="border-t-2 border-white/20 py-8">
            <p className="font-bold text-2xl text-red-400 pb-2">
              ‣ Contribute
            </p>
            <p className="text-slate-300">
              Suggest programs, report bugs, and help shape Glenda.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
