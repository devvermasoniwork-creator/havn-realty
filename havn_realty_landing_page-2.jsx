export default function HavnRealtyLandingPage() {
  const properties = [
    {
      title: "City Homes",
      text: "Modern apartments and family homes in the most connected neighborhoods.",
    },
    {
      title: "Premium Listings",
      text: "Curated residences with strong long-term value and elevated design.",
    },
    {
      title: "Investor Support",
      text: "Clear guidance for buyers looking at yield, growth, and strategy.",
    },
  ];

  const steps = [
    "Tell us what you're looking for",
    "Receive a tailored shortlist",
    "Visit, compare, and close with confidence",
  ];

  return (
    <div className="min-h-screen bg-white text-zinc-900">
      <section className="relative overflow-hidden border-b border-zinc-200">
        <div className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32">
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <div>
              <div className="mb-6 inline-flex items-center rounded-full border border-zinc-200 px-4 py-2 text-sm text-zinc-600">
                HAVN REALTY
              </div>
              <h1 className="max-w-xl text-5xl font-semibold tracking-tight md:text-7xl">
                Find real estate that feels right.
              </h1>
              <p className="mt-6 max-w-lg text-lg leading-8 text-zinc-600">
                Havn Realty helps buyers, sellers, and investors move with clarity.
                Modern guidance, curated listings, and a calm experience from first
                call to final signature.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <a
                  href="#contact"
                  className="rounded-2xl bg-zinc-900 px-6 py-3 text-center text-sm font-medium text-white shadow-sm transition hover:-translate-y-0.5"
                >
                  Book a Consultation
                </a>
                <a
                  href="#listings"
                  className="rounded-2xl border border-zinc-300 px-6 py-3 text-center text-sm font-medium text-zinc-900 transition hover:bg-zinc-50"
                >
                  Explore Listings
                </a>
              </div>
            </div>

            <div className="grid gap-4">
              <div className="rounded-[2rem] border border-zinc-200 bg-zinc-50 p-4 shadow-sm">
                <div className="aspect-[4/5] rounded-[1.5rem] bg-[linear-gradient(135deg,#f4f4f5,white,#e4e4e7)] p-8">
                  <div className="flex h-full flex-col justify-between rounded-[1.5rem] border border-white/80 bg-white/70 p-6 backdrop-blur">
                    <div>
                      <p className="text-sm uppercase tracking-[0.2em] text-zinc-500">
                        Featured
                      </p>
                      <h2 className="mt-3 text-3xl font-semibold">Harbor View Residences</h2>
                      <p className="mt-3 max-w-sm text-zinc-600">
                        Clean architecture, premium finishes, and a location chosen for
                        both lifestyle and value.
                      </p>
                    </div>
                    <div className="grid grid-cols-3 gap-3 text-sm text-zinc-700">
                      <div className="rounded-2xl bg-white p-3 shadow-sm">
                        <div className="font-semibold">3 Bed</div>
                        <div className="text-zinc-500">Layout</div>
                      </div>
                      <div className="rounded-2xl bg-white p-3 shadow-sm">
                        <div className="font-semibold">2 Bath</div>
                        <div className="text-zinc-500">Comfort</div>
                      </div>
                      <div className="rounded-2xl bg-white p-3 shadow-sm">
                        <div className="font-semibold">Sea View</div>
                        <div className="text-zinc-500">Outlook</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="listings" className="mx-auto max-w-7xl px-6 py-20 md:px-10">
        <div className="mb-10 flex items-end justify-between gap-6">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-zinc-500">What we do</p>
            <h2 className="mt-3 text-3xl font-semibold md:text-4xl">Simple, focused, high-trust service.</h2>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {properties.map((item) => (
            <div key={item.title} className="rounded-[2rem] border border-zinc-200 p-8 shadow-sm">
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="mt-3 leading-7 text-zinc-600">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-zinc-200 bg-zinc-50">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-zinc-500">Why Havn Realty</p>
              <h2 className="mt-3 max-w-2xl text-3xl font-semibold md:text-4xl">
                A more modern real estate experience, without the noise.
              </h2>
            </div>
            <div className="space-y-4">
              {steps.map((step, index) => (
                <div key={step} className="flex items-start gap-4 rounded-2xl bg-white p-5 shadow-sm">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 font-semibold">
                    {index + 1}
                  </div>
                  <p className="pt-2 text-zinc-700">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-6 py-20 md:px-10">
        <div className="grid gap-8 rounded-[2rem] border border-zinc-200 p-8 md:grid-cols-2 md:p-10">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-zinc-500">Get started</p>
            <h2 className="mt-3 text-3xl font-semibold">Ready to make your next move?</h2>
            <p className="mt-4 max-w-md leading-7 text-zinc-600">
              Share what you need and Havn Realty will get back to you with next steps,
              listings, or a personalized consultation.
            </p>
          </div>

          <form className="grid gap-4">
            <input className="rounded-2xl border border-zinc-300 px-4 py-3 outline-none" placeholder="Full name" />
            <input className="rounded-2xl border border-zinc-300 px-4 py-3 outline-none" placeholder="Email address" />
            <input className="rounded-2xl border border-zinc-300 px-4 py-3 outline-none" placeholder="Phone number" />
            <textarea className="min-h-[120px] rounded-2xl border border-zinc-300 px-4 py-3 outline-none" placeholder="What are you looking for?" />
            <button type="button" className="rounded-2xl bg-zinc-900 px-6 py-3 text-sm font-medium text-white shadow-sm transition hover:-translate-y-0.5">
              Send Inquiry
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
