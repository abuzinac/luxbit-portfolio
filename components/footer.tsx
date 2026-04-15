import { BriefcaseBusiness, CirclePlay, SquareTerminal } from "lucide-react";
import type { Messages } from "@/lib/messages";

type FooterProps = {
  footer: Messages["footer"];
};

export default function Footer({ footer }: FooterProps) {
  return (
    <footer className="border-t border-white/10 py-8">
      <div className="container-luxbit flex flex-col items-center justify-between gap-4 text-sm text-zinc-400 md:flex-row">
        <p>{footer.copyright}</p>

        <div className="flex items-center gap-4">
          <a
            href="#"
            aria-label={footer.ariaGithub}
            className="transition-colors hover:text-cyan-300"
          >
            <SquareTerminal className="h-4 w-4" />
          </a>
          <a
            href="#"
            aria-label={footer.ariaLinkedin}
            className="transition-colors hover:text-cyan-300"
          >
            <BriefcaseBusiness className="h-4 w-4" />
          </a>
          <a
            href="#"
            aria-label={footer.ariaYoutube}
            className="transition-colors hover:text-cyan-300"
          >
            <CirclePlay className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
