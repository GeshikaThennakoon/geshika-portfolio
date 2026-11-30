
import { ArrowUpRight, Code2 } from "lucide-react";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6">

      <div className="bento-card grid-background w-full max-w-3xl p-10 md:p-16">

        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#c5fa45]/20 px-4 py-2">

          <span className="h-2 w-2 rounded-full bg-[#c5fa45]" />

          <span className="text-xs tracking-widest text-[#c5fa45]">
            SOFTWARE ENGINEER
          </span>

        </div>

        <h1 className="text-5xl font-bold tracking-tight md:text-7xl">

          Hello, I&apos;m

          <span className="gradient-text block">
            Geshika.
          </span>

        </h1>

        <p className="mt-6 text-xl text-zinc-400">
          Creative by nature. Engineer by choice.
        </p>

        <p className="mt-4 max-w-lg leading-relaxed text-zinc-500">
          Building meaningful digital experiences
          through clean code, creativity and
          modern technologies.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">

          <a
            href="https://github.com/GeshikaThennakoon"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-full bg-[#c5fa45] px-6 py-3 font-semibold text-black transition hover:bg-white"
          >
            View GitHub
            <ArrowUpRight size={18} />
          </a>

          <div className="flex items-center justify-center rounded-full border border-white/10 px-5 py-3 text-[#c5fa45]">
            <Code2 size={20} />
          </div>

        </div>

      </div>

    </main>
  );
}
