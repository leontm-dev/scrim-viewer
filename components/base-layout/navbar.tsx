import Link from "next/link";
import ScrimViewerLogo from "../ui/logo";
import { Button } from "../ui/button";
import { Star } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

export function Navbar() {
  return (
    <nav className="w-full p-2 flex flex-row justify-between gap-4 items-center">
      <ScrimViewerLogo />
      <div className="flex flex-row items-center gap-2">
        <Link href={"https://github.com/leontm-dev/scrim-viewer"}>
          <Button variant={"link"}>
            <HugeiconsIcon icon={Star} />
          </Button>
        </Link>
        <Link href={"/local"}>
          <Button>Start locally</Button>
        </Link>
      </div>
    </nav>
  );
}
