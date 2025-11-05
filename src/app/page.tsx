import { VirtualAssistantPage } from "@/components/virtual-assistant-page";
import { Suspense } from "react";

export default function Home() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <VirtualAssistantPage />
    </Suspense>
  );
}
