import Link from "next/link";
import { vars } from "@/lib/cssVars";
import { Icon } from "@/components/shared/Icon";
import { COFFEES } from "@/data/coffees";

const HELP: [string, string][] = [
  ["Track your order", "/orders"],
  ["Shipping and returns", "#"],
  ["Manage membership", "#"],
  ["Brew guides", "/#journal"],
  ["Contact us", "#"],
];
const PAY = ["VISA", "MC", "AMEX", "PayPal", "Apple Pay", "Shop Pay"];

export function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr-top">
          <div>
            <Link className="logo" href="/" style={{ fontSize: 48 }}>
              Alto
            </Link>
            <p>Specialty coffee grown above 1,800 meters. Roasted every Tuesday in Denver, a mile up, and shipped across the US within 48 hours.</p>
            <div className="social">
              <a href="#" aria-label="Instagram">
                <Icon name="instagram" />
              </a>
              <a href="#" aria-label="TikTok">
                <Icon name="tiktok" />
              </a>
              <a href="#" aria-label="YouTube">
                <Icon name="youtube" />
              </a>
            </div>
          </div>
          <div>
            <h5>Shop</h5>
            <ul>
              {COFFEES.map((c) => (
                <li key={c.id}>
                  <Link href={`/coffee/${c.id}`}>{c.name + (c.kind === "Single origin" ? `, ${c.country}` : ` · ${c.kind}`)}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h5>Help</h5>
            <ul>
              {HELP.map(([label, href]) => (
                <li key={label}>
                  <Link href={href}>{label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h5>Company</h5>
            <ul>
              <li>
                <Link href="/#range">Our farms</Link>
              </li>
              <li>
                <Link href="/#journal">Journal</Link>
              </li>
              <li>
                <a href="#">Wholesale</a>
              </li>
              <li>
                <a href="#">Careers</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="ftr-word mx-letters" aria-hidden="true" data-in>
          <span style={vars({ "--i": 0 })}>A</span>
          <span style={vars({ "--i": 1 })}>l</span>
          <i style={vars({ "--i": 2 })}>t</i>
          <span style={vars({ "--i": 3 })}>o</span>
        </div>
        <div className="ftr-bot">
          <span>© 2026 Alto Coffee</span>
          <nav aria-label="Legal">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Accessibility</a>
          </nav>
          <div className="pay" aria-label="Accepted payments">
            {PAY.map((p) => (
              <span key={p}>{p}</span>
            ))}
          </div>
        </div>
        <p className="concept">Design concept by Naxified. Alto is a fictional brand; products, prices and reviews are sample content.</p>
      </div>
    </footer>
  );
}
