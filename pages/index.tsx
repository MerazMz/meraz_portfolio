// Copyright Ayush Singh 2021,2022. All Rights Reserved.
// Project: folio
// Author contact: https://www.linkedin.com/in/alphaayush/
// This file is licensed under the MIT License.
// License text available at https://opensource.org/licenses/MIT

import { Analytics } from "@vercel/analytics/next";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

import Layout from "@/components/common/layout";
import Header from "@/components/common/header";
import ProgressIndicator from "@/components/common/progress-indicator";
import Footer from "@/components/common/footer";
import Hero2 from "@/components/home/hero2";
import AboutSection from "@/components/home/about";
import GridLayout from "@/components/home/main";
import ProjectsSection from "@/components/home/projects";
import QuoteSection from "@/components/home/quote";
import SkillsSection from "@/components/home/skills";
import TimelineSection from "@/components/home/timeline";
import CollaborationSection from "@/components/home/collaboration";
import ConnectRow from "@/components/home/connect-row";
import LetsCreateSection from "@/components/home/lets-create";
import { PaytmPopup } from "@/components/common/paytm-popup";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  gsap.config({ nullTargetWarn: false });
}

export default function Home() {
  return (
    <Layout>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-fg focus:px-4 focus:py-2 focus:text-sm focus:text-black"
      >
        Skip to content
      </a>
      <ProgressIndicator />
      <Header />
      <main id="main" className="flex min-h-screen flex-col bg-bg">
        <Hero2 />
        <AboutSection />
        <GridLayout />
        <ProjectsSection />
        <QuoteSection />
        <SkillsSection />
        <TimelineSection />
        <CollaborationSection />
        <ConnectRow />
        <LetsCreateSection />
      </main>
      <Footer />
      <PaytmPopup />
      <Analytics />
    </Layout>
  );
}
