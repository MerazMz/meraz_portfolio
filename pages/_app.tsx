// Copyright Ayush Singh 2021,2022. All Rights Reserved.
// Project: folio
// Author contact: https://www.linkedin.com/in/alphaayush/
// This file is licensed under the MIT License.
// License text available at https://opensource.org/licenses/MIT

import "lenis/dist/lenis.css";
import "../styles/globals.scss";
import type { AppProps } from "next/app";
import { Krona_One, Outfit } from "next/font/google";
import { MotionConfig } from "framer-motion";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import Cursor from "@/components/common/cursor";

const outfit = Outfit({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-outfit",
});

const display = Krona_One({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-display",
});

function MyApp({ Component, pageProps }: AppProps) {
  useSmoothScroll();

  return (
    <>
      <style jsx global>{`
        :root {
          --font-outfit: ${outfit.style.fontFamily};
          --font-display: ${display.style.fontFamily};
        }
      `}</style>
      <MotionConfig reducedMotion="user">
        <Cursor />
        <Component {...pageProps} />
      </MotionConfig>
    </>
  );
}

export default MyApp;
