import { Navbar } from "@/components/base-layout/navbar";
import RippleGrid from "@/components/RippleGrid";
import { Button } from "@/components/ui/button";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Scrim-Viewer",
  description: "View your scrims with spotlight, synced controls and more...",
};

export default async function Homepage_Server() {
  return (
    <div className="flex flex-col gap-4 w-screen">
      <main className="flex flex-col h-screen w-full">
        <Navbar />
        <div className="flex flex-col items-center justify-center h-full">
          <RippleGrid
            color="#ffffff"
            cellSize={48}
            rippleStrength={1}
            autoRipple="none"
            variant="lines"
            lineWidth={1}
            glow={0.6}
            rippleSpeed={1}
            rippleSize={1}
            rippleInterval={1.6}
            tilt={62}
            rotation={0}
            fade={0.35}
            opacity={1}
            mouseInteraction={false}
            clickRipple={false}
            intro
            lightMode={false}
          />
          <div className="flex flex-col gap-2 absolute">
            <h1 className="text-center text-7xl">
              Viewing{" "}
              <span className="text-primary font-extrabold">Scrims</span>, with{" "}
              <span className="text-primary font-extrabold">POVS</span>
            </h1>
            <p className="text-md text-muted-foreground text-center">
              <span className="text-secondary font-bold">Synchronize</span>{" "}
              viewing of multiple YouTube videos,{" "}
              <span className="font-bold text-secondary">spotlight</span>{" "}
              important moments and compare footages
            </p>
            <div className="flex flex-row  justify-center items-center gap-4">
              <Button disabled>Start online (under development)</Button>
              <Link href={"/local"}>
                <Button variant={"secondary"}>Offline session</Button>
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
