"use client";

import dynamic from "next/dynamic";

const DynamicFurChatbot = dynamic(
  () => import("./fur-chatbot").then((mod) => mod.FurChatbot),
  { ssr: false }
);

export function FurChatbotLoader() {
  return <DynamicFurChatbot />;
}
