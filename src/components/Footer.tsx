import Link from "next/link";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-sq-charcoal">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="flex flex-col gap-10 sm:flex-row sm:justify-between">
          <div>
            <Logo />
            <p className="mt-3 max-w-xs text-sm text-sq-silver">
              Founded at UC Riverside. Expanding campus by campus.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <div>
              <h3 className="font-display text-sm tracking-wide text-sq-white">Explore</h3>
              <ul className="mt-3 space-y-2 text-sm text-sq-silver">
                <li><Link href="/events" className="hover:text-sq-white">Events</Link></li>
                <li><Link href="/chapters" className="hover:text-sq-white">Chapters</Link></li>
                <li><Link href="/gallery" className="hover:text-sq-white">Gallery</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-display text-sm tracking-wide text-sq-white">Get Involved</h3>
              <ul className="mt-3 space-y-2 text-sm text-sq-silver">
                <li><Link href="/join" className="hover:text-sq-white">Join the Team</Link></li>
                <li><Link href="/sponsors" className="hover:text-sq-white">Sponsors</Link></li>
                <li><Link href="/about" className="hover:text-sq-white">About</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-display text-sm tracking-wide text-sq-white">Contact</h3>
              <ul className="mt-3 space-y-2 text-sm text-sq-silver">
                <li><Link href="/contact" className="hover:text-sq-white">Contact Us</Link></li>
                <li>
                  <a href="https://instagram.com/sidequest.ucr" className="hover:text-sq-white" target="_blank" rel="noreferrer">
                    @sidequest.ucr
                  </a>
                </li>
                <li>
                  <a href="mailto:hello@sidequest.com" className="hover:text-sq-white">hello@sidequest.com</a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <p className="mt-10 text-xs text-sq-silver/60">
          © {new Date().getFullYear()} SideQuest. Built by students, powered by campuses.
        </p>
      </div>
    </footer>
  );
}
