import { ArrowRight, BookOpen, Clock, Tag } from 'lucide-react';
import { BUSINESS, absoluteUrl } from '@/config/business';
import { PageHeader } from '@/components/PageHeader';
import { PhoneButton } from '@/components/PhoneButton';
import { CallBand } from '@/components/CallBand';
import { Link } from '@/lib/router';
import { useSeo } from '@/lib/seo';
import { ARTICLES, type Article } from '@/data/articles';
import { useEffect } from 'react';

export function BlogListPage() {
  const crumbs = [{ label: 'Home', to: '/' }, { label: 'HVAC Learning Center' }];

  useSeo({
    title: `HVAC Learning Center & Guides | ${BUSINESS.name}`,
    description: `Practical heating and air conditioning troubleshooting guides, maintenance checklists, and energy-saving tips for Lawrenceville and Gwinnett County homeowners. Call ${BUSINESS.phoneDisplay}.`,
    path: '/blog',
    breadcrumbs: crumbs,
  });

  return (
    <>
      <PageHeader
        eyebrow="HVAC Learning Center"
        title="Heating & Air Conditioning Guides for Georgia Homeowners"
        description="Straightforward diagnostic guides, seasonal maintenance checklists, and repair-vs-replacement advice from our Lawrenceville HVAC technicians."
        crumbs={crumbs}
        actions={<PhoneButton label="Call for HVAC Service" variant="primary" className="px-8 py-4 text-base" />}
      />

      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {ARTICLES.map((article) => (
              <article
                key={article.slug}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-7 shadow-xs transition hover:-translate-y-1 hover:border-sky-300 hover:shadow-md"
              >
                <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-3 py-1 text-sky-700">
                    <Tag className="h-3 w-3" />
                    {article.category}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {article.readTime}
                  </span>
                </div>
                <h2 className="mt-4 text-xl font-bold leading-snug text-navy-900">
                  <Link to={`/blog/${article.slug}`} className="hover:text-sky-600">
                    {article.title}
                  </Link>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{article.excerpt}</p>
                <div className="mt-auto pt-6">
                  <Link
                    to={`/blog/${article.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-sky-700 hover:text-navy-900"
                  >
                    Read Guide
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CallBand
        headline="Need hands-on HVAC diagnostics in Lawrenceville, GA?"
        label="Call for HVAC Service"
      />
    </>
  );
}

export function BlogDetailPage({ article }: { article: Article }) {
  const crumbs = [
    { label: 'Home', to: '/' },
    { label: 'HVAC Learning Center', to: '/blog' },
    { label: article.title },
  ];

  useSeo({
    title: article.seoTitle,
    description: article.seoDescription,
    path: `/blog/${article.slug}`,
    breadcrumbs: crumbs,
  });

  useEffect(() => {
    const scriptId = 'article-jsonld';
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: article.title,
      description: article.seoDescription,
      datePublished: article.publishedDate,
      dateModified: article.publishedDate,
      author: {
        '@type': 'Organization',
        name: BUSINESS.name,
        url: absoluteUrl('/'),
      },
      publisher: {
        '@type': 'Organization',
        name: BUSINESS.name,
        url: absoluteUrl('/'),
      },
      mainEntityOfPage: absoluteUrl(`/blog/${article.slug}`),
    });

    return () => {
      const existing = document.getElementById(scriptId);
      if (existing?.parentNode) existing.parentNode.removeChild(existing);
    };
  }, [article]);

  return (
    <>
      <PageHeader
        eyebrow={`${article.category} Guide • ${article.readTime}`}
        title={article.title}
        description={article.excerpt}
        crumbs={crumbs}
        actions={<PhoneButton label="Call for HVAC Service" variant="primary" className="px-8 py-4 text-base" />}
      />

      <article className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-3">
          <div className="space-y-8 lg:col-span-2">
            <p className="text-lg leading-relaxed text-slate-700">{article.intro}</p>

            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-4 border-t border-slate-100 pt-6">
                <h2 className="text-2xl font-bold text-navy-900">{section.heading}</h2>
                {section.paragraphs.map((p) => (
                  <p key={p} className="text-base leading-relaxed text-slate-600">
                    {p}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="space-y-2.5 rounded-xl border border-slate-200 bg-slate-50 p-5 text-sm text-slate-700">
                    {section.bullets.map((b) => (
                      <li key={b} className="flex gap-2.5">
                        <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-sky-600" aria-hidden="true" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <aside className="space-y-6">
            <div className="rounded-2xl border border-sky-200 bg-sky-50/70 p-6">
              <div className="flex items-center gap-2 text-sm font-bold text-navy-900">
                <BookOpen className="h-4 w-4 text-sky-600" />
                <span>Related HVAC Services</span>
              </div>
              <p className="mt-2 text-xs text-slate-600">
                Need professional help with this issue in Lawrenceville or Gwinnett County?
              </p>
              <ul className="mt-4 space-y-2.5">
                {article.relatedLinks.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="flex items-center justify-between rounded-xl border border-sky-100 bg-white px-4 py-3 text-xs font-bold text-navy-900 transition hover:border-sky-300 hover:text-sky-700"
                    >
                      <span>{link.label}</span>
                      <ArrowRight className="h-3.5 w-3.5 text-sky-600" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <h3 className="text-base font-bold text-navy-900">Speak With a Technician</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                Call {BUSINESS.name} directly at {BUSINESS.phoneDisplay} for upfront diagnostic scheduling.
              </p>
              <PhoneButton label={`Call ${BUSINESS.phoneDisplay}`} className="mt-4 w-full" />
            </div>
          </aside>
        </div>
      </article>

      <CallBand
        headline="Ready to schedule an HVAC inspection?"
        label="Call for HVAC Service"
      />
    </>
  );
}
