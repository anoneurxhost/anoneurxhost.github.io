import React, { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import PageTransition from "@/components/PageTransition";
import LegalBackground from '@/components/legal/LegalBackground';

interface Section {
  id: string;
  title: string;
  content: React.ReactNode;
}

interface LegalPageLayoutProps {
  title: string;
  lastUpdated: string;
  sections: Section[];
}

const focus = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60';
/** Same glass as the cookie pop-up: see-through, blurred, 5px corners, no border. */
const glass = 'rounded-[5px] bg-black/20 backdrop-blur-2xl';

/** "3. Data Retention" -> ["3", "Data Retention"] */
const splitTitle = (title: string): [string, string] => {
  const m = title.match(/^(\d+)\.\s*(.*)$/);
  return m ? [m[1], m[2]] : ['', title];
};

const LegalPageLayout: React.FC<LegalPageLayoutProps> = ({ title, lastUpdated, sections }) => {
  const [activeSection, setActiveSection] = useState<string>(sections[0]?.id || '');

  useEffect(() => {
    // Several sections can be in view at once: highlight the first one, in page order.
    const inView = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) inView.add(entry.target.id);
          else inView.delete(entry.target.id);
        });
        const first = sections.find((section) => inView.has(section.id));
        if (first) setActiveSection(first.id);
      },
      { rootMargin: '-120px 0px -60% 0px', threshold: 0 }
    );

    sections.forEach((section) => {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sections]);

  const contents = (
    <ul className="space-y-0.5">
      {sections.map((section) => {
        const [number, label] = splitTitle(section.title);
        const active = activeSection === section.id;
        return (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              aria-current={active ? 'true' : undefined}
              className={`flex gap-3 rounded-[5px] px-3 py-2 text-sm leading-5 transition-colors ${focus} ${
                active ? 'bg-white/10 font-medium text-white' : 'text-white/65 hover:bg-white/5 hover:text-white'
              }`}
            >
              <span className="w-5 shrink-0 whitespace-nowrap text-right tabular-nums text-white/50">{number}</span>
              {label}
            </a>
          </li>
        );
      })}
    </ul>
  );

  return (
    <PageTransition>
      <LegalBackground />

      <div className="relative mx-auto max-w-6xl px-4 pb-8 pt-16 text-white sm:px-6 sm:pt-20 lg:px-8">
        <header>
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">{title}</h1>
          <p className="mt-4 text-sm text-white/65">Last updated: {lastUpdated}</p>
        </header>

        <div className="mt-10 grid gap-6 lg:grid-cols-[17rem_minmax(0,1fr)] lg:items-start">
          <aside className={`hidden max-h-[calc(100vh-7.5rem)] overflow-y-auto p-3 lg:sticky lg:top-24 lg:block ${glass}`}>
            <p className="px-3 pb-2 pt-1 text-sm font-semibold text-white">On this page</p>
            <nav aria-label="On this page">{contents}</nav>
          </aside>

          <details className={`group lg:hidden ${glass}`}>
            <summary className={`flex cursor-pointer list-none items-center justify-between rounded-[5px] px-4 py-3.5 text-sm font-semibold text-white [&::-webkit-details-marker]:hidden ${focus}`}>
              On this page
              <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
            </summary>
            <nav aria-label="On this page" className="px-2 pb-3">{contents}</nav>
          </details>

          <div className={`min-w-0 px-5 py-8 sm:px-10 sm:py-10 ${glass}`}>
            {sections.map((section) => {
              const [number, label] = splitTitle(section.title);
              return (
                <section key={section.id} id={section.id} className="scroll-mt-28 border-t border-white/10 py-9 first:border-t-0 first:pt-0 last:pb-0">
                  <h2 className="flex gap-3 text-xl font-semibold tracking-tight text-white sm:text-2xl">
                    {number && <span className="tabular-nums text-white/45">{number}</span>}
                    {label}
                  </h2>
                  <div className="mt-4 max-w-[68ch] space-y-4 text-base leading-relaxed text-gray-300">{section.content}</div>
                </section>
              );
            })}
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

export default LegalPageLayout;
