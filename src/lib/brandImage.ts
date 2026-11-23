import { readFile } from "node:fs/promises";
import { join } from "node:path";

/** Logo SVG from public/brand as a data URI, for ImageResponse routes. */
export async function brandDataUri(file: "gbingo-mark.svg" | "gbingo-mark-reversed.svg") {
  const svg = await readFile(join(process.cwd(), "public/brand", file));
  return `data:image/svg+xml;base64,${svg.toString("base64")}`;
}
