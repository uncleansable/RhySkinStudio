import Link from "next/link";

export const metadata = {
  title: "Contact - Rhythia Skin Studio",
  description: "Get in touch, report bugs, or join the community around Rhythia Skin Studio.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-black text-[#f5f5f7] px-6 py-16">
      <div className="mx-auto flex max-w-3xl flex-col gap-8 rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl">
        <div className="space-y-3">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#0071e3]">Contact</p>
          <h1 className="text-3xl font-semibold tracking-tight">Need help or want to share feedback?</h1>
          <p className="text-[#86868b] text-lg">
            Use the in-app feedback form for bugs and ideas, or reach out through the community links below.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <a
            href="/"
            className="rounded-2xl border border-white/10 bg-black/30 p-5 transition hover:border-[#0071e3]/40 hover:bg-[#0071e3]/10"
          >
            <h2 className="font-medium text-white">Open the studio</h2>
            <p className="mt-2 text-sm text-[#86868b]">Create and export a new Rhythia skin.</p>
          </a>
          <a
            href="https://discord.gg/zGeuaNThZZ"
            target="_blank"
            rel="noreferrer"
            className="rounded-2xl border border-white/10 bg-black/30 p-5 transition hover:border-[#0071e3]/40 hover:bg-[#0071e3]/10"
          >
            <h2 className="font-medium text-white">Community Discord</h2>
            <p className="mt-2 text-sm text-[#86868b]">Join the community for updates and support.</p>
          </a>
        </div>

        <div className="border-t border-white/10 pt-4 text-sm text-[#86868b]">
          <p>
            This project is fan-made and not affiliated with the official Rhythia developers. Please keep feedback respectful and relevant.
          </p>
          <Link href="/privacy" className="mt-3 inline-flex text-[#0071e3] hover:underline">
            Read the privacy policy
          </Link>
        </div>
      </div>
    </main>
  );
}
