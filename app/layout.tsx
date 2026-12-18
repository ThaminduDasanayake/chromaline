import type { Metadata } from "next";
import { cookies } from "next/headers";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";
import {
  parseTheme,
  THEME_COOKIE_KEY,
  THEME_COOKIE_MAX_AGE,
  THEME_STORAGE_KEY,
} from "@/lib/theme";

export const metadata: Metadata = {
  title: "Chromaline · Line-Art Components for Modern React",
  description:
    "Vibrant line-art components and isometric figures with customizable colorways. Built for React, Next.js, and shadcn.",
  icons: {
    icon: {
      url: "/logo.svg",
      type: "image/svg+xml",
    },
    shortcut: "/logo.svg",
  },
};

const THEME_SCRIPT = `(function(){try{var k=${JSON.stringify(THEME_STORAGE_KEY)};var s=localStorage.getItem(k);if(s!=="dark"&&s!=="light")s=null;var p=window.matchMedia("(prefers-color-scheme: dark)").matches;var t=s||(p?"dark":"light");document.cookie=k+"="+t+"; path=/; max-age=${THEME_COOKIE_MAX_AGE}; samesite=lax";var r=document.documentElement;if(t==="dark"){r.classList.add("dark");r.classList.remove("light");r.style.colorScheme="dark";}else{r.classList.remove("dark");r.classList.add("light");r.style.colorScheme="light";}}catch(e){}})();`;

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const initialTheme = parseTheme(cookieStore.get(THEME_COOKIE_KEY)?.value) ?? "light";

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`h-full ${initialTheme}`}
      style={{ colorScheme: initialTheme }}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body
        suppressHydrationWarning
        className="flex min-h-full flex-col bg-white font-sans text-slate-900 antialiased transition-colors duration-200 selection:bg-slate-200 dark:bg-[#09090b] dark:text-zinc-100 dark:selection:bg-zinc-800"
      >
        <ThemeProvider initialTheme={initialTheme}>{children}</ThemeProvider>
      </body>
    </html>
  );
}
