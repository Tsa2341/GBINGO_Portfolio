import { ImageResponse } from "next/og";
import { brandDataUri } from "@/lib/brandImage";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default async function AppleIcon() {
  const mark = await brandDataUri("gbingo-mark-reversed.svg");
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0b1324",
        }}
      >
        <img src={mark} width={158} height={88} alt="" />
      </div>
    ),
    size,
  );
}
