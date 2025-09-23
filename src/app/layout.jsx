import { Poppins, Rubik_Glitch } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
    variable: "--font-poppins",
    subsets: ["latin"],
    weight: ["400", "600", "700"],
});

const rubikGlitch = Rubik_Glitch({
    variable: "--font-rubik-glitch",
    subsets: ["latin"],
    weight: ["400"],
});

export const metadata = {
    title: "Firme",
    description: "Firmes e diversões",
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body className={`${poppins.variable} ${rubikGlitch.variable}`}>
                {children}
            </body>
        </html>
    );
}
