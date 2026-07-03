import Link from "next/link";

export const metadata = {
  title: "Privacy Policy - Rhythia Skin Studio",
  description: "How Rhythia Skin Studio handles your data and feedback.",
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-black text-[#f5f5f7] px-6 py-16">
      <div className="mx-auto flex max-w-3xl flex-col gap-8 rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl">
        <div className="space-y-3">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#0071e3]">Privacy</p>
          <h1 className="text-3xl font-semibold tracking-tight">Privacy policy</h1>
          <p className="text-[#86868b] text-lg">
            Rhythia Skin Studio is a fan-made tool that runs mostly in your browser.
          </p>
        </div>

        <div className="space-y-4 text-sm leading-7 text-[#86868b]">
          <p>
            We do not collect your skins by default. The app generates and downloads files locally in your browser.
          </p>
          <p>
            If you submit feedback, the message may be sent to a configured webhook for moderation and support. The content is processed only to handle your request.
          </p>
          <p>
            Basic anonymous counters may be stored to estimate how many skins are created. This is limited to aggregate usage information.
          </p>
          <p>
            If you want to avoid sending feedback, you can simply close the form. No data is sent unless you submit it.
          </p>
        </div>

        <div className="border-t border-white/10 pt-4 text-sm text-[#86868b]">
          <Link href="/contact" className="inline-flex text-[#0071e3] hover:underline">
            Contact us
          </Link>
        </div>
      </div>
    </main>
  );
}
