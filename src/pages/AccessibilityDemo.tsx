import React, { useEffect } from "react";
import { useLanguage } from "../context/useLanguage";
import Layout from "../components/Layout";
import heroImage from "../assets/hero.png";

const AccessibilityDemo = () => {
  const { t: messages } = useLanguage();
  const t = messages.a11y;

  useEffect(() => {
    document.title = messages.meta.accessibility;
  }, [messages]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const sections = [
    { id: "screen-readers", label: t.nav.screenReaders },
    { id: "heading-order", label: t.nav.headingOrder },
    { id: "color-contrast", label: t.nav.contrast },
    { id: "tab-order", label: t.nav.tabOrder },
    { id: "alt-text", label: t.nav.altText },
  ];

  return (
    <Layout>
      <section className="grid gap-6 pb-10 pt-8 md:grid-cols-12 md:items-start md:pt-12">
        <div className="flex flex-col gap-4 md:col-span-8">
          <span className="bp-label">{t.label}</span>
          <h1 className="m-0 text-[38px] font-bold leading-[1.06] tracking-[-0.01em] md:text-[56px]">
            {t.title}
          </h1>
          <p className="bp-muted m-0 text-base leading-relaxed md:text-lg">
            {t.intro}
          </p>
        </div>
        <nav aria-label={t.onThisPage} className="bp-panel px-5 py-4 md:col-span-3 md:col-start-10">
          <span className="bp-label">{t.onThisSheet}</span>
          <ol className="m-0 mt-2 list-none p-0">
            {sections.map((s, i) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="bp-hover-link bp-mono bp-line-text inline-block py-2.5 text-sm underline underline-offset-4">
                  {String(i + 1).padStart(2, "0")} {s.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </section>

      <div className="flex flex-col gap-8 md:gap-10">
        <HowScreenReaderWorksSection />
        <HeadingOrderSection />
        <ColorContrastSection />
        <TabOrderSection />
        <ImageDescriptionSection />
      </div>
    </Layout>
  );
};

const HowScreenReaderWorksSection = () => {
  const { t: { a11y: t } } = useLanguage();

  return (
    <section id="screen-readers" className="brutal-card scroll-mt-6 md:p-8">
      <div className="bp-label mb-3">
        {t.reader.label}
      </div>
      <h2 className="font-heading text-3xl font-bold mb-4">{t.reader.title}</h2>
      <p className="bp-muted mb-6 leading-relaxed">
        {t.reader.intro}<b className="text-lg">{t.reader.introStrong}</b>{t.reader.introEnd}
      </p>

      <div className="grid gap-4 md:grid-cols-2 mb-4">
        <div className="rounded border border-border bg-neutral-900 text-neutral-100 p-6">
          <p className="font-semibold mb-3">{t.reader.roleFirst}</p>
          <p className="text-lg">
            <span className="font-semibold text-teal-300">{t.reader.role}</span>{' '}
            <span className="text-teal-300">{t.button}</span>{' '}
            <span className="font-semibold text-yellow-300">{t.reader.content}</span>{' '}
            <span className="text-yellow-300">{t.submit}</span>
          </p>
          <p className="text-lg mt-4">
            <span className="font-semibold text-teal-300">{t.reader.role}</span>{' '}
            <span className="text-teal-300">{t.heading(2)}</span>{' '}
            <span className="font-semibold text-yellow-300">{t.reader.content}</span>{' '}
            <span className="text-yellow-300">{t.sectionTwo}</span>
          </p>
        </div>

        <div className="rounded border border-border bg-neutral-900 text-neutral-100 p-6">
          <p className="font-semibold mb-3">{t.reader.contentFirst}</p>
          <p className="text-lg">
            <span className="font-semibold text-yellow-300">{t.reader.content}</span>{' '}
            <span className="text-yellow-300">{t.submit}</span>{' '}
            <span className="font-semibold text-teal-300">{t.reader.role}</span>{' '}
            <span className="text-teal-300">{t.button}</span>
          </p>
          <p className="text-lg mt-4">
            <span className="font-semibold text-yellow-300">{t.reader.content}</span>{' '}
            <span className="text-yellow-300">{t.sectionTwo}</span>{' '}
            <span className="font-semibold text-teal-300">{t.reader.role}</span>{' '}
            <span className="text-teal-300">{t.heading(2)}</span>
          </p>
        </div>
      </div>
    </section>
  );
};

const HeadingOrderSection = () => {
  const { t: { a11y: t } } = useLanguage();
  const [activeExample, setActiveExample] = React.useState('good');

  // Example headings are <p> styled as headings, so they don't add a second h1 or break this page's own outline.
  const goodHeadings = (
    <div className="brutal-card p-6 space-y-4">
      <div className="grid gap-3">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 rounded border border-border bg-muted p-3">
          <p className="font-heading text-2xl font-bold m-0">{t.headings.mainTitle}</p>
          <code className="min-w-0 text-sm text-muted-foreground [overflow-wrap:anywhere]">{`<h1>${t.headings.mainTitle}</h1>`}</code>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 rounded border border-border bg-muted p-3">
          <p className="font-heading text-xl font-semibold m-0">{t.sectionOne}</p>
          <code className="min-w-0 text-sm text-muted-foreground [overflow-wrap:anywhere]">{`<h2>${t.sectionOne}</h2>`}</code>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 rounded border border-border bg-muted p-3">
          <p className="font-heading text-lg font-medium m-0">{t.headings.subA}</p>
          <code className="min-w-0 text-sm text-muted-foreground [overflow-wrap:anywhere]">{`<h3>${t.headings.subA}</h3>`}</code>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 rounded border border-border bg-muted p-3">
          <p className="font-heading text-xl font-semibold m-0">{t.sectionTwo}</p>
          <code className="min-w-0 text-sm text-muted-foreground [overflow-wrap:anywhere]">{`<h2>${t.sectionTwo}</h2>`}</code>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 rounded border border-border bg-muted p-3">
          <p className="font-heading text-lg font-medium m-0">{t.headings.subB}</p>
          <code className="min-w-0 text-sm text-muted-foreground [overflow-wrap:anywhere]">{`<h3>${t.headings.subB}</h3>`}</code>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 rounded border border-border bg-muted p-3">
          <p className="font-heading text-base font-medium m-0">{t.headings.subSub}</p>
          <code className="min-w-0 text-sm text-muted-foreground [overflow-wrap:anywhere]">{`<h4>${t.headings.subSub}</h4>`}</code>
        </div>
      </div>
    </div>
  );

  const badHeadings = (
    <div className="brutal-card p-6 space-y-4">
      <div className="grid gap-3">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 rounded border border-border bg-muted p-3">
          <p className="font-heading text-2xl font-bold m-0">{t.headings.mainTitle}</p>
          <code className="min-w-0 text-sm text-muted-foreground [overflow-wrap:anywhere]">{`<h1>${t.headings.mainTitle}</h1>`}</code>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 rounded border border-border bg-muted p-3">
          <p className="font-heading text-lg font-medium m-0">{t.headings.skipped}</p>
          <code className="min-w-0 text-sm text-muted-foreground [overflow-wrap:anywhere]">{`<h3>${t.headings.skipped}</h3>`}</code>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 rounded border border-border bg-muted p-3">
          <p className="font-heading text-xl font-semibold m-0">{t.headings.back}</p>
          <code className="min-w-0 text-sm text-muted-foreground [overflow-wrap:anywhere]">{`<h2>${t.headings.back}</h2>`}</code>
        </div>
      </div>
    </div>
  );

  const screenReaderOutput = activeExample === 'good'
    ? (
      <>
        <span className="text-yellow-300">{t.screenReader}</span>{' '}
        <span className="text-yellow-300">{t.headings.mainTitle}</span>, <span className="text-teal-300">{t.heading(1)}</span>.{' '}
        <span className="text-yellow-300">{t.sectionOne}</span>, <span className="text-teal-300">{t.heading(2)}</span>.{' '}
        <span className="text-yellow-300">{t.headings.subA}</span>, <span className="text-teal-300">{t.heading(3)}</span>.{' '}
        <span className="text-yellow-300">{t.sectionTwo}</span>, <span className="text-teal-300">{t.heading(2)}</span>.{' '}
        <span className="text-yellow-300">{t.headings.subB}</span>, <span className="text-teal-300">{t.heading(3)}</span>.{' '}
        <span className="text-yellow-300">{t.headings.subSub}</span>, <span className="text-teal-300">{t.heading(4)}</span>.
      </>
    ) : (
      <>
        <span className="text-yellow-300">{t.screenReader}</span>{' '}
        <span className="text-yellow-300">{t.headings.mainTitle}</span>, <span className="text-teal-300">{t.heading(1)}</span>.{' '}
        <span className="text-yellow-300">{t.headings.skipped}</span>, <span className="text-teal-300">{t.heading(3)}</span>.{' '}
        <span className="text-yellow-300">{t.headings.back}</span>, <span className="text-teal-300">{t.heading(2)}</span>.{' '}
        <span className="text-teal-300">{t.headings.confused}</span>
      </>
    );

  return (
    <section id="heading-order" className="brutal-card scroll-mt-6 md:p-8">
        
      <div className="bp-label mb-3">
        {t.practice(1)}
      </div>
      <h2 className="font-heading text-3xl font-bold mb-4">{t.headings.title}</h2>
      <p className="bp-muted mb-6 leading-relaxed">
        {t.headings.intro}
      </p>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="min-w-0">
          <h3 className="font-heading text-xl font-semibold mb-3">{t.headings.goodTitle}</h3>
          <button
            className="brutal-btn text-sm border-[2px] px-4 py-2 mb-4"
            onClick={() => setActiveExample('good')}
            aria-pressed={activeExample === 'good'}
          >
            {t.headings.goodButton}
          </button>
          {activeExample === 'good' && goodHeadings}
        </div>

        <div className="min-w-0">
          <h3 className="font-heading text-xl font-semibold mb-3">{t.headings.badTitle}</h3>
          <button
            className="brutal-btn text-sm border-[2px] px-4 py-2 mb-4"
            onClick={() => setActiveExample('bad')}
            aria-pressed={activeExample === 'bad'}
          >
            {t.headings.badButton}
          </button>
          {activeExample === 'bad' && badHeadings}
        </div>
      </div>

      <div className="bg-neutral-900 text-neutral-100 p-4 border-[2px] border-border">
        <strong>{t.screenReaderOutput}</strong><br />
        <p className="text-lg leading-relaxed">{screenReaderOutput}</p>
      </div>
    </section>
  );
};

const ColorContrastSection = () => {
  const { t: { a11y: t } } = useLanguage();
  const [textSize, setTextSize] = React.useState('small');

  const calculateContrast = (bg: string, fg: string) => {
    // Simplified contrast calculation
    const bgLuminance = bg === '#ffffff' ? 1 : 0.1;
    const fgLuminance = fg === '#000000' ? 0 : 0.9;
    const ratio = (bgLuminance + 0.05) / (fgLuminance + 0.05);
    return Math.round(ratio * 10) / 10;
  };

  const isPass = (ratio: number, size: string) => {
    return size === 'small' ? ratio >= 4.5 : ratio >= 3.0;
  };

  const examples = [
    {
      bg: '#ffffff',
      fg: '#000000',
      size: 'small',
      text: t.contrast.smallGood,
      ratio: calculateContrast('#ffffff', '#000000')
    },
    {
      bg: '#ffffff',
      fg: '#777777',
      size: 'small',
      text: t.contrast.smallPoor,
      ratio: calculateContrast('#ffffff', '#777777')
    },
    {
      bg: '#ffffff',
      fg: '#000000',
      size: 'large',
      text: t.contrast.largeGood,
      ratio: calculateContrast('#ffffff', '#000000')
    },
    {
      bg: '#ffffff',
      fg: '#999999',
      size: 'large',
      text: t.contrast.largePoor,
      ratio: calculateContrast('#ffffff', '#999999')
    }
  ];

  return (
    <section id="color-contrast" className="brutal-card scroll-mt-6 md:p-8">
      <div className="bp-label mb-3">
        {t.practice(2)}
      </div>
      <h2 className="font-heading text-3xl font-bold mb-4">{t.contrast.title}</h2>
      <p className="bp-muted mb-6 leading-relaxed">
        {t.contrast.intro}
      </p>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="flex flex-wrap gap-4">
          <button
            className="brutal-btn text-sm border-[2px] px-4 py-2"
            onClick={() => setTextSize('small')}
            aria-pressed={textSize === 'small'}
          >
            {t.contrast.smallButton}
          </button>
          <button
            className="brutal-btn text-sm border-[2px] px-4 py-2"
            onClick={() => setTextSize('large')}
            aria-pressed={textSize === 'large'}
          >
            {t.contrast.largeButton}
          </button>
        </div>

        <div className="flex gap-4">{t.contrast.scanNote}</div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {examples
          .filter(example => example.size === textSize)
          .map((example, index) => (
            <div key={index} className={`p-4 border-[2px] ${isPass(example.ratio, example.size) ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50'}`}>
              <div
                style={{
                  backgroundColor: example.bg,
                  color: example.fg,
                  fontSize: example.size === 'small' ? '14px' : '24px',
                  fontWeight: example.size === 'small' ? 'normal' : 'bold',
                  padding: '1rem'
                }}
              >
                {example.text}
              </div>
              <div className="mt-2 font-semibold" style={{ color: '#000000' }}>
                {t.contrast.ratio} {example.ratio}:1
                ({isPass(example.ratio, example.size) ? t.contrast.pass : t.contrast.fail})
              </div>
            </div>
          ))}
      </div>

      <div className="bg-neutral-900 text-neutral-100 p-4 border-[2px] border-border mt-6">
        <strong>{t.contrast.noteTitle}</strong><br />
        {t.contrast.note}
      </div>
    </section>
  );
};

const TabOrderSection = () => {
  const { t: { a11y: t } } = useLanguage();
  const [demoType, setDemoType] = React.useState('good');

  const goodOrder = (
    <div className="space-y-4">
      <div className="rounded border border-border bg-muted p-3">
        <label className="flex flex-col gap-2">
          <span className="font-semibold">{t.tab.firstName}</span>
          <input className="bp-input" type="text" placeholder={t.tab.firstName} />
        </label>
        <code className="text-sm text-muted-foreground block mt-3 [overflow-wrap:anywhere]">{`<label><input type="text" placeholder="${t.tab.firstName}" /></label>`}</code>
      </div>
      <div className="rounded border border-border bg-muted p-3">
        <label className="flex flex-col gap-2">
          <span className="font-semibold">{t.tab.lastName}</span>
          <input className="bp-input" type="text" placeholder={t.tab.lastName} />
        </label>
        <code className="text-sm text-muted-foreground block mt-3 [overflow-wrap:anywhere]">{`<label><input type="text" placeholder="${t.tab.lastName}" /></label>`}</code>
      </div>
      <div className="rounded border border-border bg-muted p-3">
        <button type="button" className="brutal-btn border-[2px] px-4 py-2">{t.submit}</button>
        <code className="text-sm text-muted-foreground block mt-3 [overflow-wrap:anywhere]">{`<button type="button">${t.submit}</button>`}</code>
      </div>
      <div className="rounded border border-border bg-muted p-3">
        <a href="#top" className="brutal-btn border-[2px] px-4 py-2">{t.tab.backToTop}</a>
        <code className="text-sm text-muted-foreground block mt-3 [overflow-wrap:anywhere]">{`<a href="#top">${t.tab.backToTop}</a>`}</code>
      </div>
    </div>
  );

  const badOrder = (
    <div className="space-y-4">
      <div className="rounded border border-border bg-muted p-3">
        <label className="flex flex-col gap-2">
          <span className="font-semibold">{t.tab.firstName}</span>
          <input className="bp-input" type="text" placeholder={t.tab.firstName} tabIndex={3} />
        </label>
        <code className="text-sm text-muted-foreground block mt-3 [overflow-wrap:anywhere]">{`<label><input type="text" placeholder="${t.tab.firstName}" tabindex="3" /></label>`}</code>
      </div>
      <div className="rounded border border-border bg-muted p-3">
        <label className="flex flex-col gap-2">
          <span className="font-semibold">{t.tab.lastName}</span>
          <input className="bp-input" type="text" placeholder={t.tab.lastName} tabIndex={1} />
        </label>
        <code className="text-sm text-muted-foreground block mt-3 [overflow-wrap:anywhere]">{`<label><input type="text" placeholder="${t.tab.lastName}" tabindex="1" /></label>`}</code>
      </div>
      <div className="rounded border border-border bg-muted p-3">
        <button type="button" className="brutal-btn border-[2px] px-4 py-2" tabIndex={2}>{t.submit}</button>
        <code className="text-sm text-muted-foreground block mt-3 [overflow-wrap:anywhere]">{`<button type="button" tabindex="2">${t.submit}</button>`}</code>
      </div>
      <div className="rounded border border-border bg-muted p-3">
        <a href="#top" className="brutal-btn border-[2px] px-4 py-2" tabIndex={4}>{t.tab.backToTop}</a>
        <code className="text-sm text-muted-foreground block mt-3 [overflow-wrap:anywhere]">{`<a href="#top" tabindex="4">${t.tab.backToTop}</a>`}</code>
      </div>
    </div>
  );

  const screenReaderOutput = demoType === 'good'
    ? (
      <>
        <span className="text-yellow-300">{t.tab.output}</span>{' '}
        <span className="text-yellow-300">{t.tab.firstName}</span>, <span className="text-teal-300">{t.editText}</span>.{' '}
        <span className="text-yellow-300">{t.tab.lastName}</span>, <span className="text-teal-300">{t.editText}</span>.{' '}
        <span className="text-yellow-300">{t.submit}</span>, <span className="text-teal-300">{t.button}</span>.{' '}
        <span className="text-yellow-300">{t.tab.backToTop}</span>, <span className="text-teal-300">{t.link}</span>.
      </>
    ) : (
      <>
        <span className="text-yellow-300">{t.tab.output}</span>{' '}
        <span className="text-yellow-300">{t.tab.lastName}</span>, <span className="text-teal-300">{t.editText}</span>.{' '}
        <span className="text-yellow-300">{t.submit}</span>, <span className="text-teal-300">{t.button}</span>.{' '}
        <span className="text-yellow-300">{t.tab.firstName}</span>, <span className="text-teal-300">{t.editText}</span>.{' '}
        <span className="text-yellow-300">{t.tab.backToTop}</span>, <span className="text-teal-300">{t.link}</span>.{' '}
        <span className="text-teal-300">{t.tab.confusing}</span>
      </>
    );

  return (
    <section id="tab-order" className="brutal-card scroll-mt-6 md:p-8">
      <div className="bp-label mb-3">
        {t.practice(3)}
      </div>
      <h2 className="font-heading text-3xl font-bold mb-4">{t.tab.title}</h2>
      <p className="bp-muted mb-6 leading-relaxed">
        {t.tab.intro}
      </p>

      <div className="flex flex-wrap gap-4 mb-6">
        <button
          className="brutal-btn text-sm border-[2px] px-4 py-2"
          onClick={() => setDemoType('good')}
          aria-pressed={demoType === 'good'}
        >
          {t.tab.goodButton}
        </button>
        <button
          className="brutal-btn text-sm border-[2px] px-4 py-2"
          onClick={() => setDemoType('bad')}
          aria-pressed={demoType === 'bad'}
        >
          {t.tab.badButton}
        </button>
      </div>

      <div className="brutal-card p-6 mb-6">
        <p className="mb-4">{t.tab.tryIt}</p>
        {demoType === 'good' ? goodOrder : badOrder}
      </div>

      <div className="bg-neutral-900 text-neutral-100 p-4 border-[2px] border-border">
        <strong>{t.tab.outputTitle}</strong><br />
        <p className="text-lg leading-relaxed">{screenReaderOutput}</p>
      </div>

      <p className="text-sm text-muted-foreground mt-4">
        <strong>{t.tab.noteTitle}</strong> {t.tab.note}
      </p>
    </section>
  );
};

const ImageDescriptionSection = () => {
  const { t: { a11y: t } } = useLanguage();
  const [activeImage, setActiveImage] = React.useState('informative');

  const images = {
    informative: {
      src: heroImage,
      alt: t.alt.sample,
      description: t.alt.informative
    },
    decorative: {
      src: heroImage,
      alt: '',
      description: t.alt.decorative
    },
    missing: {
      src: heroImage,
      alt: undefined,
      description: t.alt.missing
    }
  };

  const currentImage = images[activeImage as keyof typeof images];
  const screenReaderOutput = activeImage === 'informative'
    ? (
      <>
        <span className="text-yellow-300">{t.screenReader}</span>{' '}
        <span className="text-yellow-300">{t.alt.sample}</span>,{' '}
        <span className="text-teal-300">{t.image}</span>
      </>
    ) : activeImage === 'decorative'
    ? (
      <>
        <span className="text-yellow-300">{t.screenReader}</span>{' '}
        <span className="text-teal-300">{t.alt.ignored}</span>
      </>
    ) : (
      <>
        <span className="text-yellow-300">{t.screenReader}</span>{' '}
        <span className="text-yellow-300">{t.alt.teamPhoto}</span>, <span className="text-teal-300">{t.image}</span>{' '}
        <span className="text-teal-300">{t.alt.generic}</span>
      </>
    );

  return (
    <section id="alt-text" className="brutal-card scroll-mt-6 md:p-8">
      <div className="bp-label mb-3">
        {t.practice(4)}
      </div>
      <h2 className="font-heading text-3xl font-bold mb-4">{t.alt.title}</h2>
      <p className="bp-muted mb-6 leading-relaxed">
        {t.alt.intro}
      </p>

      <div className="flex flex-wrap gap-4 mb-6" role="group" aria-label={t.alt.group}>
        <button
          type="button"
          className="brutal-btn text-sm border-[2px] px-4 py-2"
          onClick={() => setActiveImage('informative')}
          aria-pressed={activeImage === 'informative'}
        >
          {t.alt.informativeButton}
        </button>
        <button
          type="button"
          className="brutal-btn text-sm border-[2px] px-4 py-2"
          onClick={() => setActiveImage('decorative')}
          aria-pressed={activeImage === 'decorative'}
        >
          {t.alt.decorativeButton}
        </button>
        <button
          type="button"
          className="brutal-btn text-sm border-[2px] px-4 py-2"
          onClick={() => setActiveImage('missing')}
          aria-pressed={activeImage === 'missing'}
        >
          {t.alt.missingButton}
        </button>
      </div>

      <div className="brutal-card p-6 mb-6 grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-start">
        <figure>
          <img
            src={currentImage.src}
            alt={currentImage.alt}
            className="w-full max-w-md border-[2px] border-border mb-4 aspect-[3/2] object-cover"
          />
          <figcaption className="font-semibold mb-2">{currentImage.description}</figcaption>
          <p className="text-sm text-muted-foreground">{t.alt.altText} "{currentImage.alt || t.alt.empty}"</p>
        </figure>
        <div className="rounded border border-border bg-muted p-4">
          <p className="font-semibold mb-3">{t.alt.markup}</p>
          <code className="block whitespace-pre-wrap text-sm text-muted-foreground [overflow-wrap:anywhere]">
            {activeImage === 'informative' && `<img src="hero.png" alt="${t.alt.sample}" />`}
            {activeImage === 'decorative' && `<img src="hero.png" alt="" />`}
            {activeImage === 'missing' && `<img src="hero.png" />`}
          </code>
        </div>
      </div>

      <div className="bg-neutral-900 text-neutral-100 p-4 border-[2px] border-border">
        <strong>{t.screenReaderOutput}</strong><br />
        <p className="text-lg leading-relaxed">{screenReaderOutput}</p>
      </div>
      
    </section>
  );
};

export default AccessibilityDemo;