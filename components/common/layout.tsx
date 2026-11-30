// Copyright Ayush Singh 2021,2022. All Rights Reserved.
// Project: folio
// Author contact: https://www.linkedin.com/in/alphaayush/
// This file is licensed under the MIT License.
// License text available at https://opensource.org/licenses/MIT

import Head from "next/head";
import { METADATA, SOCIAL_LINKS } from "../../constants";

const ogImage = new URL(METADATA.ogImage, METADATA.siteUrl).toString();

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: METADATA.name,
  jobTitle: METADATA.role,
  url: METADATA.siteUrl,
  image: ogImage,
  worksFor: { "@type": "Organization", name: "Paytm", url: "https://paytm.com" },
  address: { "@type": "PostalAddress", addressLocality: "Noida", addressRegion: "Uttar Pradesh", addressCountry: "IN" },
  sameAs: Object.values(SOCIAL_LINKS),
};

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <Head>
        <title>{METADATA.title}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="description" content={METADATA.description} />
        <meta name="author" content={METADATA.name} />
        <link rel="canonical" href={METADATA.siteUrl} />
        <link rel="icon" type="image/x-icon" href="/favicon.ico" />

        <meta property="og:locale" content="en_US" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={METADATA.title} />
        <meta property="og:description" content={METADATA.description} />
        <meta property="og:url" content={METADATA.siteUrl} />
        <meta property="og:site_name" content={METADATA.name} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:image:width" content="1440" />
        <meta property="og:image:height" content="800" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={METADATA.title} />
        <meta name="twitter:description" content={METADATA.description} />
        <meta name="twitter:image" content={ogImage} />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </Head>
      {children}
    </>
  );
};

export default Layout;
