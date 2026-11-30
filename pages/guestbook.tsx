import Head from "next/head";
import { motion } from "framer-motion";
import { SessionProvider, useSession } from "next-auth/react";
import Footer from "@/components/common/footer";
import Header from "@/components/common/header";
import Layout from "@/components/common/layout";
import { EntryCard } from "@/components/guestbook/entry-card";
import { SignPanel } from "@/components/guestbook/sign-panel";
import { Reveal } from "@/components/ui/reveal";
import { useGuestbook } from "@/hooks/useGuestbook";
import { motionTokens } from "@/lib/motion";
import { METADATA } from "../constants";

function GuestbookContent() {
  const { data: session } = useSession();
  const { entries, loading, sign, remove } = useGuestbook();
  const myId = session?.user?.id;
  const mine = myId ? entries.find((e) => e.id === myId) : undefined;
  const ease = motionTokens.ease.enter;

  return (
    <main id="main" className="min-h-screen bg-bg pb-20 pt-28 sm:pt-36">
      <section className="section-container grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-12 xl:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="min-w-0 lg:pl-[4%]">
          <motion.p
            className="font-outfit text-[11px] uppercase tracking-[0.32em] text-fg-3"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
          >
            Leave your signature
          </motion.p>
          <h1 className="mt-5 select-none" style={{ fontSize: "clamp(4.75rem, 14vw, 11.5rem)" }}>
            <span className="block overflow-hidden pb-[0.02em]">
              <motion.span
                className="block font-outfit font-black leading-[0.86] tracking-[-0.05em] text-fg"
                initial={{ y: "102%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, ease, delay: 0.05 }}
              >
                GUEST
              </motion.span>
            </span>
            <span className="-mt-[0.12em] block overflow-hidden pb-[0.12em] pl-[0.04em]">
              <motion.span
                className="block font-nyght font-normal italic leading-[0.95] tracking-[-0.03em] text-[#6f6f6f]"
                initial={{ y: "102%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, ease, delay: 0.15 }}
              >
                book
              </motion.span>
            </span>
          </h1>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease, delay: 0.25 }}
        >
          <SignPanel mine={mine} onSign={sign} onRemove={remove} />
        </motion.div>
      </section>

      <section aria-labelledby="signatures-title" className="mt-16 sm:mt-20">
        <div className="section-container flex items-center gap-5 sm:gap-8">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent via-white/15 to-white/25" aria-hidden="true" />
          <h2 id="signatures-title" className="font-outfit text-[11px] uppercase tracking-[0.3em] text-fg-3">
            Recent signatures
          </h2>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent via-white/15 to-white/25" aria-hidden="true" />
        </div>

        <ul className="section-container mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
          {entries.map((entry, i) => (
            <li key={entry.id} className="min-w-0">
              <Reveal delay={(i % 4) * 0.05} className="h-full">
                <EntryCard entry={entry} mine={entry.id === myId} />
              </Reveal>
            </li>
          ))}
          {loading
            ? Array.from({ length: 3 }, (_, i) => (
                <li key={`skeleton-${i}`} aria-hidden="true">
                  <div className="h-[9.5rem] animate-pulse rounded-[16px] border border-white/[0.06] bg-white/[0.02]" />
                </li>
              ))
            : null}
        </ul>
      </section>
    </main>
  );
}

export default function GuestbookPage() {
  return (
    <Layout>
      <Head>
        <title>{`Guestbook | ${METADATA.name}`}</title>
        <meta name="description" content="Leave a signature and let Meraj know you stopped by." />
      </Head>
      <SessionProvider>
        <Header />
        <GuestbookContent />
        <Footer />
      </SessionProvider>
    </Layout>
  );
}
