import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { HeatWord } from "@/components/ui/heat-word";
import { Wordmark } from "./brand";

export function SiteFooter({ className = "" }: { className?: string }) {
  return (
    <footer
      className={cn(
        "mt-auto border-t border-black/8 bg-white transition-colors duration-200 dark:border-white/10 dark:bg-[#000000]",
        className
      )}
    >
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-6 sm:px-8">
        <Link href="/" className="flex items-center transition-opacity" aria-label="Chromaline">
          <Wordmark />
        </Link>

        <div className="flex items-center gap-6 font-mono text-xs text-slate-400 dark:text-zinc-500">
          <a
            href="/r/index.json"
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-slate-900 dark:hover:text-white"
          >
            Registry
          </a>
          <span>
            By{" "}
            <a
              href="https://thamindu.runs-on.dev"
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-slate-900 dark:hover:text-white"
            >
              Thamindu Dasanayake
            </a>
          </span>
          <span>© 2026</span>
        </div>
      </div>

      <div className="w-full overflow-hidden px-2 pb-2 sm:px-4 sm:pb-3">
        <HeatWord
          word="CHROMALINE"
          shape="Word"
          fluid
          bare
          width={1600}
          height={300}
          area={70}
          soft={45}
        />
      </div>
    </footer>
  );
}
