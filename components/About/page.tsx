'use client'
import { transition } from "../Skills/page"
import { GraduationCap, LucideHandshake, MapPin, FileText } from "lucide-react"
import Image from "next/image"

export const About = () => {
    return (
        <section className="min-h-screen flex flex-col justify-center bg-zinc-50 dark:bg-black text-zinc-900 dark:text-white font-roboto pt-20 px-6 md:px-10 pb-10">
            <div className="pb-10 pt-10 md:pt-0">
                <h1 className={`tracking-widest text-3xl md:text-4xl font-roboto text-amber-600 dark:text-yellow-300 font-bold ${transition}`}>ABOUT ME</h1>
            </div>
            <div className="font-mono flex flex-col xl:flex-row items-center justify-center gap-10 xl:gap-16 w-full">
                <div className="flex items-stretch p-2 md:p-5 w-full xl:w-auto justify-center">
                    <div className="w-full max-w-xs sm:max-w-sm md:max-w-md aspect-[4/5] overflow-hidden rounded-l-md border border-zinc-200 dark:border-zinc-900 bg-zinc-200 dark:bg-zinc-900">
                        <Image
                            className="block h-full w-full object-cover object-top"
                            src="/professional-photo.jpeg"
                            alt="Portrait of Hemanth Atthuluri"
                            width={720}
                            height={1280}
                            sizes="(max-width: 640px) 100vw, (max-width: 768px) 384px, 448px"
                            quality={95}
                            priority
                        />
                    </div>
                    <a
                        href="/resume"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Open resume"
                        className="flex flex-col items-center justify-center gap-2 md:gap-3 bg-yellow-400 dark:bg-yellow-300 text-black py-2 px-1 md:py-3 md:px-2 rounded-r-md shadow-lg cursor-pointer hover:bg-yellow-500 dark:hover:bg-yellow-400 transition-colors self-stretch"
                    >
                        <span className="[writing-mode:vertical-lr] rotate-180 font-bold text-sm">RESUME</span>
                        <FileText className="rotate-270" size={20} />
                    </a>
                </div>
                <div className="flex flex-col justify-around items-center gap-6 md:gap-8 w-full xl:w-auto px-4 md:px-0">
                    <div className="w-full md:w-[80vw] xl:w-[50vw]">
                        <p className="text-lg sm:text-xl md:text-2xl text-center leading-relaxed text-zinc-700 dark:text-zinc-300">
                            I&apos;m pursuing Computer Science at NIAT, specializing in Data Science and Machine Learning, while also working toward a B.Sc. in Computer Science at BITS Pilani. I build full-stack products and explore applied AI.
                        </p>
                    </div>
                    <div className="grid w-full gap-3 sm:grid-cols-2">
                        <article className="rounded-xl border border-zinc-200 bg-white/70 p-4 dark:border-zinc-800 dark:bg-zinc-950/60">
                            <div className="mb-2 flex items-center gap-2 text-amber-600 dark:text-yellow-400">
                                <GraduationCap size={18} aria-hidden="true" />
                                <h2 className="text-xs font-bold uppercase tracking-wider">Current studies</h2>
                            </div>
                            <p className="text-sm font-bold text-zinc-900 dark:text-white">Computer Science</p>
                            <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                                Data Science &amp; Machine Learning specialization � NxtWave Institute of Advanced Technologies
                            </p>
                            <p className="mt-2 text-[11px] font-bold uppercase tracking-wide text-zinc-500">Hyderabad � Since 2024</p>
                        </article>
                        <article className="rounded-xl border border-zinc-200 bg-white/70 p-4 dark:border-zinc-800 dark:bg-zinc-950/60">
                            <div className="mb-2 flex items-center gap-2 text-amber-600 dark:text-yellow-400">
                                <GraduationCap size={18} aria-hidden="true" />
                                <h2 className="text-xs font-bold uppercase tracking-wider">Also pursuing</h2>
                            </div>
                            <p className="text-sm font-bold text-zinc-900 dark:text-white">B.Sc. Computer Science</p>
                            <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                                Birla Institute of Technology and Science, Pilani
                            </p>
                            <p className="mt-2 text-[11px] font-bold uppercase tracking-wide text-zinc-500">In progress</p>
                        </article>
                    </div>
                    <div className="flex flex-wrap justify-center gap-3">
                        <a
                            href="https://www.google.com/maps/search/?api=1&query=NxtWave+Institute+of+Advanced+Technologies+Hyderabad"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Open NIAT Hyderabad campus in Google Maps"
                            className="inline-flex items-center gap-2 rounded-full border border-amber-500/40 bg-amber-500/10 px-4 py-2 text-xs font-bold text-amber-700 transition-colors hover:bg-amber-500/20 dark:text-yellow-300"
                        >
                            <MapPin size={14} aria-hidden="true" />
                            NIAT campus � Open map
                        </a>
                        <a
                            href="https://www.google.com/maps/search/?api=1&query=Hyderabad%2C+Telangana%2C+India"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Open Hyderabad, Telangana in Google Maps"
                            className="inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-zinc-100 px-4 py-2 text-xs font-bold text-zinc-700 transition-colors hover:bg-zinc-200 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
                        >
                            <MapPin size={14} aria-hidden="true" />
                            Hyderabad, Telangana
                        </a>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3 justify-center w-full mt-2 max-w-xs sm:max-w-none">
                        <a href="https://www.linkedin.com/in/hemanth-atthuluri/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 p-3 bg-blue-600 hover:bg-blue-700 transition-colors cursor-pointer w-full sm:w-auto justify-center text-xs md:text-sm font-bold font-mono text-white">
                            <LucideHandshake size={18} className="shrink-0" />
                            <span>Connect Via <span className="font-bold text-yellow-500 dark:text-yellow-350 tracking-wider">LINKEDIN</span></span>
                        </a>
                        <a href="https://github.com/hemanth174" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 p-3 bg-blue-600 hover:bg-blue-700 transition-colors cursor-pointer w-full sm:w-auto justify-center text-xs md:text-sm font-bold font-mono text-white">
                            <LucideHandshake size={18} className="shrink-0" />
                            <span>Connect Via <span className="font-bold text-yellow-250 dark:text-yellow-500 tracking-wider">GITHUB</span></span>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    )
}

