import { ArrowRight } from "lucide-react";
import { navLinks, PRIMARY_ACTION } from "@/lib/data";

export default function Footer() {
  return (
    <footer
      className="closing ground-inverse"
      id="contact"
      aria-labelledby="close-title"
    >
      <div className="wrap">
        <div className="close-top">
          <div className="close-head">
            <div>
              <h2 id="close-title" className="h2" style={{ maxWidth: "16ch" }}>
                Your next product starts with one call
              </h2>
              <p className="lead">
                Websites, apps, software, AI and automation for every kind of business.
              </p>
            </div>
            <a href={PRIMARY_ACTION.href} className="btn btn--primary">
              {PRIMARY_ACTION.label}
              <ArrowRight size={18} aria-hidden />
            </a>
          </div>

          <p className="close-word" aria-hidden>
            Varietic
          </p>
        </div>

        <div className="foot">
          <div className="foot__cols">
            <div
              className="foot__brand"
              style={{ display: "grid", gap: 8, alignContent: "start" }}
            >
              <a
                href="#top"
                className="brand"
                aria-label="Varietic Solutions, back to top"
              >
                <img src="/brand/varietic-mark-reversed.svg" alt="" width={32} height={32} />
                <span>Varietic<span className="brand__sub"> Solutions</span></span>
              </a>
              <p className="body-s">
                One team for websites, apps, software, AI and automation.
              </p>
            </div>
            <div>
              <h3>Services</h3>
              <ul>
                <li><a className="link" href="#services">Websites</a></li>
                <li><a className="link" href="#services">Mobile apps</a></li>
                <li><a className="link" href="#services">Custom software</a></li>
                <li><a className="link" href="#ai">AI integration</a></li>
                <li><a className="link" href="#ai">Automation</a></li>
              </ul>
            </div>
            <div>
              <h3>Studio</h3>
              <ul>
                {navLinks.slice(2).map((l) => (
                  <li key={l.href}>
                    <a className="link" href={l.href}>
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Recent work</h3>
              <ul>
                <li>
                  <a
                    className="link"
                    href="https://ceyloncurrypot.lk"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Ceylon Curry Pot
                  </a>
                </li>
                <li>
                  <a
                    className="link"
                    href="https://lidanmusic.com"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    DJ Lidan
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="foot__legal">
            <span>
              © {new Date().getFullYear()} Varietic Solutions.
            </span>
            <span>Product names and logos are trademarks of their owners.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
