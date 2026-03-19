import { useState } from 'react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Send to Cloudflare Pages form handler or mailto fallback
    const name = data.get('name') as string;
    const email = data.get('email') as string;
    const company = data.get('company') as string;
    const message = data.get('message') as string;

    const subject = encodeURIComponent(`Inquiry from ${name} at ${company}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nCompany: ${company}\n\n${message}`);
    window.location.href = `mailto:kyle.peterson@legion-automata.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 md:py-32 border-t border-navy-800/40">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
          {/* Left */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="glow-line w-12" />
              <span className="text-xs font-semibold tracking-widest uppercase text-accent">
                Contact
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-navy-100 tracking-tight">
              Let's build something.
            </h2>
            <p className="mt-4 text-navy-400 leading-relaxed">
              Whether you have a specific automation challenge or want to explore 
              what's possible, we're ready to talk. Initial consultations are free.
            </p>

            <div className="mt-10 space-y-6">
              <div className="flex items-start gap-4">
                <svg className="h-5 w-5 text-accent mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <div>
                  <div className="text-sm font-medium text-navy-300">Email</div>
                  <a href="mailto:kyle.peterson@legion-automata.com" className="text-accent hover:text-accent-dark transition-colors">
                    kyle.peterson@legion-automata.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <svg className="h-5 w-5 text-accent mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <div>
                  <div className="text-sm font-medium text-navy-300">Location</div>
                  <div className="text-navy-400">Salt Lake City Metro, Utah</div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <svg className="h-5 w-5 text-accent mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                </svg>
                <div>
                  <div className="text-sm font-medium text-navy-300">LinkedIn</div>
                  <a href="https://www.linkedin.com/company/legion-automata" target="_blank" rel="noopener noreferrer" className="text-accent hover:text-accent-dark transition-colors">
                    linkedin.com/company/legion-automata
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right — Form */}
          <div>
            {submitted ? (
              <div className="rounded-lg border border-accent/30 bg-accent/5 p-8 text-center">
                <svg className="mx-auto h-12 w-12 text-accent mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h3 className="text-lg font-semibold text-navy-100">Opening your email client</h3>
                <p className="mt-2 text-sm text-navy-400">
                  If it didn't open automatically, email us directly at{' '}
                  <a href="mailto:kyle.peterson@legion-automata.com" className="text-accent">
                    kyle.peterson@legion-automata.com
                  </a>
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-navy-300 mb-1.5">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      className="w-full rounded-md border border-navy-700 bg-navy-900/60 px-4 py-2.5 text-sm text-navy-100 placeholder-navy-600 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent/50 transition-colors"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-navy-300 mb-1.5">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      className="w-full rounded-md border border-navy-700 bg-navy-900/60 px-4 py-2.5 text-sm text-navy-100 placeholder-navy-600 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent/50 transition-colors"
                      placeholder="you@company.com"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-navy-300 mb-1.5">
                    Company
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    className="w-full rounded-md border border-navy-700 bg-navy-900/60 px-4 py-2.5 text-sm text-navy-100 placeholder-navy-600 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent/50 transition-colors"
                    placeholder="Company name"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-navy-300 mb-1.5">
                    How can we help?
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    className="w-full rounded-md border border-navy-700 bg-navy-900/60 px-4 py-2.5 text-sm text-navy-100 placeholder-navy-600 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent/50 transition-colors resize-none"
                    placeholder="Tell us about your automation challenge..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-md bg-accent px-6 py-3 text-sm font-semibold text-navy-950 hover:bg-accent-dark transition-colors"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
