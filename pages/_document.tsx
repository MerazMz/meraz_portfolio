import { Head, Html, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en" className="bg-bg">
      <Head>
        <meta name="theme-color" content="#000000" />
        <link
          rel="preload"
          href="/fonts/WEB/NyghtSerif-RegularItalic.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </Head>
      <body className="bg-bg text-fg">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
