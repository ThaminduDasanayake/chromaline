import type { Metadata } from "next";
import { notFound } from "next/navigation";
import registry from "@/registry.json";
import { parseTheme } from "@/lib/theme";
import { EmbedPreview } from "./embed-preview";

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
};

type RegistryItem = { name?: string };
type EmbedParams = Promise<{ slug: string }>;
type EmbedSearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

const items = registry.items as RegistryItem[];
const slugs = new Set(
  items.map((item) => item.name).filter((name): name is string => Boolean(name))
);

export function generateStaticParams() {
  return [...slugs].map((slug) => ({ slug }));
}

export default async function EmbedPage({
  params,
  searchParams,
}: {
  params: EmbedParams;
  searchParams: EmbedSearchParams;
}) {
  const { slug } = await params;
  if (!slugs.has(slug)) notFound();

  const query = await searchParams;
  const requestedTheme = Array.isArray(query.theme) ? query.theme[0] : query.theme;
  const theme = parseTheme(requestedTheme) ?? "dark";
  const dark = theme === "dark";

  return (
    <main
      data-theme={theme}
      className={`relative flex h-dvh min-h-dvh w-full items-center justify-center overflow-hidden ${
        dark ? "bg-[#09090b] text-zinc-100" : "bg-white text-slate-900"
      }`}
    >
      <EmbedPreview slug={slug} theme={theme} />
    </main>
  );
}
