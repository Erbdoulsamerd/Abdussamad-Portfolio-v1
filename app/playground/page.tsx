import type { Metadata } from 'next';
import Footer from '@/components/Footer';
import ToolStage from '@/components/ToolStage';
import { LineMask, Reveal } from '@/components/Motion';
import { tools } from '@/lib/playground';
import { site } from '@/lib/site';

const description =
  'Tools and toys built by Abdussamad Ibrahim: Wired Glass, Atlas and Money Goals. Open them, use them, take them apart.';
const image = new URL('/ai-og.png?v=20260803', site.url).toString();
const url = new URL('/playground', site.url).toString();

export const metadata: Metadata = {
  title: 'Playground',
  description,
  alternates: { canonical: url },
  openGraph: {
    title: `Playground · ${site.name}`,
    description,
    url,
    type: 'website',
    images: [{ url: image, alt: `${site.name} preview` }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Playground · ${site.name}`,
    description,
    images: [{ url: image, alt: `${site.name} preview` }],
  },
};

export default function PlaygroundPage() {
  return (
    <>
      <section className="wrap play-intro">
        <h1 className="mega">
          <LineMask now lines={['Playground<span class="accent">.</span>']} />
        </h1>
        <Reveal as="p" className="lead" delay={2} now>
          Tools I built because I wanted to use them. Open one and play.
        </Reveal>
      </section>

      {tools.map((tool, i) => (
        <section className="wrap tool" id={tool.slug} key={tool.slug} aria-labelledby={`${tool.slug}-name`}>
          <Reveal now={i === 0}>
            <ToolStage tool={tool} priority={i === 0} />
          </Reveal>

          <div className="tool-info">
            <Reveal>
              <h2 className="lg" id={`${tool.slug}-name`}>
                {tool.name}
              </h2>
              <p className="lead">{tool.strap}</p>
            </Reveal>

            <Reveal delay={1}>
              <p className="body-2">{tool.body}</p>
              <dl className="tool-facts">
                {tool.facts.map((f) => (
                  <div key={f.key}>
                    <dt>{f.key}</dt>
                    <dd>{f.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="tool-links">
                {tool.links.map((l, n) => (
                  <a
                    key={l.href}
                    className={n === 0 ? 'btn solid' : 'btn'}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={l.label === 'Source' ? `${tool.name} source on GitHub` : undefined}
                  >
                    <span>{l.label}</span>
                  </a>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
      ))}

      <Footer />
    </>
  );
}
