import { NextResponse } from "next/server";
import registry from "@/registry.json";

type RegistryItem = {
  name?: string;
  title?: string;
  description?: string;
  addedAt?: string;
};

const items = registry.items as RegistryItem[];
const BASE_URL = (process.env.NEXT_PUBLIC_APP_URL ?? "https://chromaline.vercel.app").replace(
  /\/+$/,
  ""
);

function sortNewestFirst(entries: RegistryItem[]): RegistryItem[] {
  return entries
    .map((item, index) => {
      const parsed = item.addedAt ? Date.parse(item.addedAt) : NaN;
      return {
        item,
        index,
        time: Number.isFinite(parsed) ? parsed : -Infinity,
      };
    })
    .sort((a, b) => {
      if (b.time !== a.time) return b.time - a.time;
      return b.index - a.index;
    })
    .map(({ item }) => item);
}

export async function GET() {
  const sortedItems = sortNewestFirst(items);

  const toApiItem = (item: RegistryItem) => {
    const slug = item.name ?? "";
    return {
      title: item.title ?? "",
      slug,
      description: item.description ?? "",
      url: `${BASE_URL}/components/${slug}`,
      embedUrl: `${BASE_URL}/embed/${slug}`,
      date: item.addedAt ?? null,
    };
  };

  const latest = sortedItems[0] ? toApiItem(sortedItems[0]) : null;

  return NextResponse.json(
    {
      project: "Chromaline",
      latest,
      items: sortedItems.map(toApiItem),
      total: items.length,
    },
    {
      headers: {
        "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
      },
    }
  );
}
