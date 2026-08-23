import type { Metadata } from "next";
import { TalkView } from "@/components/app/TalkView";

export const metadata: Metadata = {
  title: "Talk to BETU",
  description: "Full-screen immersive conversation with your personal AI voice companion.",
};

export default function DiscussPage() {
  return <TalkView />;
}