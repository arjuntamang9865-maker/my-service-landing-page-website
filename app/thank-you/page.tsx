import type { Metadata } from "next";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "Thank You",
  description:
    "Your free AI marketing consultation has been booked successfully."
};

const whatsappHref = "#";
const videoHref = "https://www.youtube.com/watch?v=t1sShxxCuB8";

export default function ThankYouPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center rounded-full border border-brand-200 bg-white px-5 py-2 shadow-[0_10px_30px_rgba(30,128,223,0.08)]">
            <span className="font-[var(--font-fraunces)] text-lg font-semibold tracking-[0.18em] text-slate-900">
              Digital <span className="text-brand-600">Badri</span>
            </span>
          </div>

          <h1 className="mt-8 font-[var(--font-fraunces)] text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
            🎉 Your Free AI Marketing Consultation Is Booked!
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
            Thank you for taking the first step toward improving your business
            marketing. Your consultation request has been received.
          </p>
        </div>

        <div
          id="video"
          className="mx-auto mt-10 grid max-w-5xl gap-6 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_24px_90px_rgba(15,23,42,0.06)] lg:grid-cols-[1.08fr_0.92fr] lg:p-8"
        >
          <div className="overflow-hidden rounded-[1.5rem] border border-slate-200 bg-slate-950">
            <div className="aspect-video">
              <iframe
                className="h-full w-full"
                src={`${videoHref.replace("watch?v=", "embed/")}?rel=0`}
                title="AI marketing video"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>

          <div className="flex flex-col justify-between gap-6">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-600">
                What Happens Next?
              </p>
              <p className="mt-3 text-base leading-7 text-slate-600">
                This short video will help you understand what to expect from
                your consultation and how we’ll identify opportunities to
                improve your marketing using AI.
              </p>
              <ol className="mt-4 space-y-4">
                <li className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <p className="font-semibold text-slate-950">1. Watch the Video</p>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    Understand what to expect from your consultation.
                  </p>
                </li>
                <li className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <p className="font-semibold text-slate-950">
                    2. Save Your Consultation Details
                  </p>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    Keep your scheduled call information handy.
                  </p>
                </li>
                <li className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <p className="font-semibold text-slate-950">
                    3. Come Ready to Discuss Your Business
                  </p>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    We’ll focus on your business, your marketing challenges, and
                    your opportunities.
                  </p>
                </li>
              </ol>
            </div>

            <div className="rounded-3xl border border-brand-100 bg-brand-50/60 p-5">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-brand-700">
                Want to Talk to Us Directly?
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Have a question before the call? Or want to tell us more about
                your business?
              </p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <a
                  href={videoHref}
                  className="inline-flex flex-1 items-center justify-center rounded-full bg-slate-950 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-slate-800"
                >
                  ▶ Watch the Video
                </a>
                <a
                  href={whatsappHref}
                  className="inline-flex flex-1 items-center justify-center rounded-full border border-brand-200 bg-white px-5 py-3.5 text-sm font-semibold text-brand-700 transition hover:bg-brand-50"
                >
                  💬 WhatsApp Me Now
                </a>
              </div>
              <p className="mt-3 text-xs text-slate-500">
                Replace the WhatsApp link with your business number if needed.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
