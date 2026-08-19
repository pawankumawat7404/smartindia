import type { Metadata } from "next";
import { VideoCompressorClient } from "@/components/tools/VideoCompressorClient";

export const metadata: Metadata = {
  title: "Video Compressor",
  description: "Compress MP4, MOV, and WEBM video files while protecting browser-friendly output settings.",
};

export default function VideoCompressorPage() {
  return <VideoCompressorClient />;
}
