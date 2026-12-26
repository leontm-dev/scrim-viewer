import { Suspense } from "react";
import Wall from "@/components/wall";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Local session | Scrim Viewer",
  description:
    "Local, shareable and unsaved session easy for quick setup and fast usage.",
};
export default async function LocalPage_Server() {
  return (
    <Suspense>
      <Wall />
    </Suspense>
  );
}
