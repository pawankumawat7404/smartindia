export async function urlToFile(url: string, filename?: string): Promise<File> {
  const res = await fetch(url);
  const blob = await res.blob();
  const name = filename ?? url.split("/").pop() ?? "file";
  return new File([blob], name, { type: blob.type });
}

export async function urlsToFiles(urls: string[]): Promise<File[]> {
  return Promise.all(urls.map(async (u) => urlToFile(u)));
}
