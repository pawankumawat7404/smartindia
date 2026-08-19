import type { Metadata } from "next";
import { ImageToSvgClient } from "@/components/tools/ImageToSvgClient";

export const metadata: Metadata = {
  title: "Image to SVG",
  description: "Convert an image into an SVG file for scalable, vector-friendly output.",
};

export default function ImageToSvgPage() {
  return <ImageToSvgClient />;
}
