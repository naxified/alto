import { Bricolage_Grotesque, Instrument_Serif, Inter_Tight } from "next/font/google";

/** Body and interface text. */
export const sans = Inter_Tight({ variable: "--font-inter-tight", subsets: ["latin"], weight: ["400", "500", "600", "700"] });

/** The wordmark and quiet editorial headings. */
export const serif = Instrument_Serif({ variable: "--font-instrument", subsets: ["latin"], weight: "400", style: ["normal", "italic"] });

/** Bold display headings on the store pages. */
export const display = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"], weight: ["500", "600", "700", "800"] });
