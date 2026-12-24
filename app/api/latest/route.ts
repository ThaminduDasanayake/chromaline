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

function findLatest(entries: RegistryItem[]): RegistryItem | null {
  if (entries.length === 0) return null;

  let latest: RegistryItem | null = null;
  let latestTime = -Infinity;

  for (const item of entries) {
    const time = item.addedAt ? Date.parse(item.addedAt) : NaN;
    if (Number.isFinite(time) && time >= latestTime) {
      latest = item;
      latestTime = time;
    }
  }

  // Fallback to the last item in registry order when dates are missing.
  return latest ?? entries[entries.length - 1];
}

export async function GET() {
  const latestItem = findLatest(items);

  const latest = latestItem
    ? {
        title: latestItem.title ?? "",
        slug: latestItem.name ?? "",
        description: latestItem.description ?? "",
        url: `${BASE_URL}/components/${latestItem.name ?? ""}`,
        embedUrl: `${BASE_URL}/embed/${latestItem.name ?? ""}`,
        date: latestItem.addedAt ?? null,
      }
    : null;

  return NextResponse.json(
    {
      project: "Chromaline",
      latest,
      total: items.length,
    },
    {
      headers: {
        "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
      },
    }
  );
}
