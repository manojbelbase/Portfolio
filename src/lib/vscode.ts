type GalleryResponse = {
  results?: {
    extensions?: {
      publisher?: { publisherName?: string };
      extensionName?: string;
      statistics?: { statisticName: string; value: number }[];
    }[];
  }[];
};

export type VsCodeInstalls = Record<string, number>;

export async function getVsCodeInstalls(ids: readonly string[]): Promise<VsCodeInstalls> {
  if (ids.length === 0) return {};
  try {
    const response = await fetch(
      "https://marketplace.visualstudio.com/_apis/public/gallery/extensionquery",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json;api-version=3.0-preview.1",
        },
        body: JSON.stringify({
          filters: [{ criteria: ids.map((value) => ({ filterType: 7, value })) }],
          flags: 256, // IncludeStatistics
        }),
        next: { revalidate: 60 * 60 * 6 },
        signal: AbortSignal.timeout(2500),
      },
    );
    if (!response.ok) return {};

    const data = (await response.json()) as GalleryResponse;
    const installs: VsCodeInstalls = {};
    for (const ext of data.results?.[0]?.extensions ?? []) {
      const id = `${ext.publisher?.publisherName}.${ext.extensionName}`;
      const match = ids.find((wanted) => wanted.toLowerCase() === id.toLowerCase());
      const count = ext.statistics?.find((s) => s.statisticName === "install")?.value;
      if (match && typeof count === "number") installs[match] = count;
    }
    return installs;
  } catch {
    return {};
  }
}

export type OpenVsxDownloads = Record<string, number>;

export function openVsxIdFromHref(href: string) {
  const match = href.match(/open-vsx\.org\/extension\/([^/?#]+\/[^/?#]+)/);
  return match?.[1] ?? null;
}

export async function getOpenVsxDownloads(hrefs: readonly string[]): Promise<OpenVsxDownloads> {
  const results = await Promise.all(
    hrefs.map(async (href) => {
      const id = openVsxIdFromHref(href);
      if (!id) return null;
      try {
        const response = await fetch(`https://open-vsx.org/api/${id}`, {
          next: { revalidate: 60 * 60 * 6 },
          signal: AbortSignal.timeout(2500),
        });
        if (!response.ok) return null;
        const data = (await response.json()) as { downloadCount?: number };
        return typeof data.downloadCount === "number" ? ([href, data.downloadCount] as const) : null;
      } catch {
        return null;
      }
    }),
  );

  return Object.fromEntries(
    results.filter((result): result is readonly [string, number] => result !== null),
  );
}
