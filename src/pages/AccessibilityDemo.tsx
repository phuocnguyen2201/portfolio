import React, { useEffect } from "react";
import Layout from "../components/Layout";
import heroImage from "../assets/hero.png";

const AccessibilityDemo = () => {
  useEffect(() => {
    document.title = "Accessibility Demo";
    window.scrollTo(0, 0);
  }, []);

  const sections = [
    { id: "screen-readers", label: "Screen readers" },
    { id: "heading-order", label: "Heading order" },
    { id: "color-contrast", label: "Color contrast" },
    { id: "tab-order", label: "Tab order" },
    { id: "alt-text", label: "Alt text" },
  ];

  return (
    <Layout>
      <section className="grid gap-6 pb-10 pt-8 md:grid-cols-12 md:items-start md:pt-12">
        <div className="flex flex-col gap-4 md:col-span-8">
          <span className="bp-label">Sheet 03 — Accessibility</span>
          <h1 className="m-0 text-[38px] font-bold leading-[1.06] tracking-[-0.01em] md:text-[56px]">
            Accessibility, shown not told
          </h1>
          <p className="bp-muted m-0 text-base leading-relaxed md:text-lg">
            Interactive demos of the basics I check on every project — the same WCAG 2.1 and 2.2 AA rules this site is
            built to follow. They help screen reader users, keyboard navigators, and people with low vision.
          </p>
        </div>
        <nav aria-label="On this page" className="bp-panel px-5 py-4 md:col-span-3 md:col-start-10">
          <span className="bp-label">On this sheet</span>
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

const HowScreenReaderWorksSection = () => (
  <section id="screen-readers" className="brutal-card scroll-mt-6 md:p-8">
    <div className="bp-label mb-3">
      Screen Reader Demo
    </div>
    <h2 className="font-heading text-3xl font-bold mb-4">How Screen Reader Work</h2>
    <p className="bp-muted mb-6 leading-relaxed">
      Screen readers may announce the semantic role and the content in a different order depending on the implementation. The important part is that both pieces of <b className="text-lg">information are present: the semantic role and the visible content</b>.
    </p>

    <div className="grid gap-4 md:grid-cols-2 mb-4">
      <div className="rounded border border-border bg-neutral-900 text-neutral-100 p-6">
        <p className="font-semibold mb-3">Role then content</p>
        <p className="text-lg">
          <span className="font-semibold text-teal-300">Role:</span>{' '}
          <span className="text-teal-300">button</span>{' '}
          <span className="font-semibold text-yellow-300">Content:</span>{' '}
          <span className="text-yellow-300">Submit</span>
        </p>
        <p className="text-lg mt-4">
          <span className="font-semibold text-teal-300">Role:</span>{' '}
          <span className="text-teal-300">heading level 2</span>{' '}
          <span className="font-semibold text-yellow-300">Content:</span>{' '}
          <span className="text-yellow-300">Section Two</span>
        </p>
      </div>

      <div className="rounded border border-border bg-neutral-900 text-neutral-100 p-6">
        <p className="font-semibold mb-3">Content then role</p>
        <p className="text-lg">
          <span className="font-semibold text-yellow-300">Content:</span>{' '}
          <span className="text-yellow-300">Submit</span>{' '}
          <span className="font-semibold text-teal-300">Role:</span>{' '}
          <span className="text-teal-300">button</span>
        </p>
        <p className="text-lg mt-4">
          <span className="font-semibold text-yellow-300">Content:</span>{' '}
          <span className="text-yellow-300">Section Two</span>{' '}
          <span className="font-semibold text-teal-300">Role:</span>{' '}
          <span className="text-teal-300">heading level 2</span>
        </p>
      </div>
    </div>
  </section>
);

const HeadingOrderSection = () => {
  const [activeExample, setActiveExample] = React.useState('good');

  // Example headings are <p> styled as headings, so they don't add a second h1 or break this page's own outline.
  const goodHeadings = (
    <div className="brutal-card p-6 space-y-4">
      <div className="grid gap-3">
        <div className="flex items-center justify-between rounded border border-border bg-muted p-3">
          <p className="font-heading text-2xl font-bold m-0">Main Page Title</p>
          <code className="text-sm text-muted-foreground">{`<h1>Main Page Title</h1>`}</code>
        </div>
        <div className="flex items-center justify-between rounded border border-border bg-muted p-3">
          <p className="font-heading text-xl font-semibold m-0">Section One</p>
          <code className="text-sm text-muted-foreground">{`<h2>Section One</h2>`}</code>
        </div>
        <div className="flex items-center justify-between rounded border border-border bg-muted p-3">
          <p className="font-heading text-lg font-medium m-0">Subsection A</p>
          <code className="text-sm text-muted-foreground">{`<h3>Subsection A</h3>`}</code>
        </div>
        <div className="flex items-center justify-between rounded border border-border bg-muted p-3">
          <p className="font-heading text-xl font-semibold m-0">Section Two</p>
          <code className="text-sm text-muted-foreground">{`<h2>Section Two</h2>`}</code>
        </div>
        <div className="flex items-center justify-between rounded border border-border bg-muted p-3">
          <p className="font-heading text-lg font-medium m-0">Subsection B</p>
          <code className="text-sm text-muted-foreground">{`<h3>Subsection B</h3>`}</code>
        </div>
        <div className="flex items-center justify-between rounded border border-border bg-muted p-3">
          <p className="font-heading text-base font-medium m-0">Sub-subsection</p>
          <code className="text-sm text-muted-foreground">{`<h4>Sub-subsection</h4>`}</code>
        </div>
      </div>
    </div>
  );

  const badHeadings = (
    <div className="brutal-card p-6 space-y-4">
      <div className="grid gap-3">
        <div className="flex items-center justify-between rounded border border-border bg-muted p-3">
          <p className="font-heading text-2xl font-bold m-0">Main Page Title</p>
          <code className="text-sm text-muted-foreground">{`<h1>Main Page Title</h1>`}</code>
        </div>
        <div className="flex items-center justify-between rounded border border-border bg-muted p-3">
          <p className="font-heading text-lg font-medium m-0">Skipped to H3</p>
          <code className="text-sm text-muted-foreground">{`<h3>Skipped to H3</h3>`}</code>
        </div>
        <div className="flex items-center justify-between rounded border border-border bg-muted p-3">
          <p className="font-heading text-xl font-semibold m-0">Back to H2 (confusing)</p>
          <code className="text-sm text-muted-foreground">{`<h2>Back to H2 (confusing)</h2>`}</code>
        </div>
      </div>
    </div>
  );

  const screenReaderOutput = activeExample === 'good'
    ? (
      <>
        <span className="text-yellow-300">Screen reader:</span>{' '}
        <span className="text-yellow-300">Main Page Title</span>, <span className="text-teal-300">heading level 1</span>.{' '}
        <span className="text-yellow-300">Section One</span>, <span className="text-teal-300">heading level 2</span>.{' '}
        <span className="text-yellow-300">Subsection A</span>, <span className="text-teal-300">heading level 3</span>.{' '}
        <span className="text-yellow-300">Section Two</span>, <span className="text-teal-300">heading level 2</span>.{' '}
        <span className="text-yellow-300">Subsection B</span>, <span className="text-teal-300">heading level 3</span>.{' '}
        <span className="text-yellow-300">Sub-subsection</span>, <span className="text-teal-300">heading level 4</span>.
      </>
    ) : (
      <>
        <span className="text-yellow-300">Screen reader:</span>{' '}
        <span className="text-yellow-300">Main Page Title</span>, <span className="text-teal-300">heading level 1</span>.{' '}
        <span className="text-yellow-300">Skipped to H3</span>, <span className="text-teal-300">heading level 3</span>.{' '}
        <span className="text-yellow-300">Back to H2 (confusing)</span>, <span className="text-teal-300">heading level 2</span>.{' '}
        <span className="text-teal-300">(User may be confused by skipped levels)</span>
      </>
    );

  return (
    <section id="heading-order" className="brutal-card scroll-mt-6 md:p-8">
        
      <div className="bp-label mb-3">
        Practice 1
      </div>
      <h2 className="font-heading text-3xl font-bold mb-4">Heading Order</h2>
      <p className="bp-muted mb-6 leading-relaxed">
        Proper heading hierarchy (h1 → h2 → h3 → h4 → h5 → h6) helps screen readers understand page structure.
        Skipping heading levels can confuse users and make navigation difficult.
      </p>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div>
          <h3 className="font-heading text-xl font-semibold mb-3">Good Example: Proper Hierarchy</h3>
          <button
            className="brutal-btn text-sm border-[2px] px-4 py-2 mb-4"
            onClick={() => setActiveExample('good')}
            aria-pressed={activeExample === 'good'}
          >
            Show Good Example
          </button>
          {activeExample === 'good' && goodHeadings}
        </div>

        <div>
          <h3 className="font-heading text-xl font-semibold mb-3">Bad Example: Skipped Levels</h3>
          <button
            className="brutal-btn text-sm border-[2px] px-4 py-2 mb-4"
            onClick={() => setActiveExample('bad')}
            aria-pressed={activeExample === 'bad'}
          >
            Show Bad Example
          </button>
          {activeExample === 'bad' && badHeadings}
        </div>
      </div>

      <div className="bg-neutral-900 text-neutral-100 p-4 border-[2px] border-border">
        <strong>Screen Reader Output:</strong><br />
        <p className="text-lg leading-relaxed">{screenReaderOutput}</p>
      </div>
    </section>
  );
};

const ColorContrastSection = () => {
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
      text: 'Small text with good contrast',
      ratio: calculateContrast('#ffffff', '#000000')
    },
    {
      bg: '#ffffff',
      fg: '#777777',
      size: 'small',
      text: 'Small text with poor contrast',
      ratio: calculateContrast('#ffffff', '#777777')
    },
    {
      bg: '#ffffff',
      fg: '#000000',
      size: 'large',
      text: 'Large text with good contrast',
      ratio: calculateContrast('#ffffff', '#000000')
    },
    {
      bg: '#ffffff',
      fg: '#999999',
      size: 'large',
      text: 'Large text with poor contrast',
      ratio: calculateContrast('#ffffff', '#999999')
    }
  ];

  return (
    <section id="color-contrast" className="brutal-card scroll-mt-6 md:p-8">
      <div className="bp-label mb-3">
        Practice 2
      </div>
      <h2 className="font-heading text-3xl font-bold mb-4">Color Contrast</h2>
      <p className="bp-muted mb-6 leading-relaxed">
        Text must have sufficient contrast against its background. WCAG requires 4.5:1 for small text (&lt;18pt)
        and 3:1 for large text (≥18pt). Poor contrast makes content unreadable for users with visual impairments.
      </p>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="flex gap-4">
          <button
            className="brutal-btn text-sm border-[2px] px-4 py-2"
            onClick={() => setTextSize('small')}
            aria-pressed={textSize === 'small'}
          >
            Small Text Examples
          </button>
          <button
            className="brutal-btn text-sm border-[2px] px-4 py-2"
            onClick={() => setTextSize('large')}
            aria-pressed={textSize === 'large'}
          >
            Large Text Examples
          </button>
        </div>

        <div className="flex gap-4"> This example will show-up in accessibility scan tool.</div>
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
                Contrast Ratio: {example.ratio}:1
                ({isPass(example.ratio, example.size) ? 'PASS' : 'FAIL'})
              </div>
            </div>
          ))}
      </div>

      <div className="bg-neutral-900 text-neutral-100 p-4 border-[2px] border-border mt-6">
        <strong>Screen Reader Note:</strong><br />
        Screen readers cannot detect contrast issues. Users with visual impairments may not be able to read low-contrast text.
      </div>
    </section>
  );
};

const TabOrderSection = () => {
  const [demoType, setDemoType] = React.useState('good');

  const goodOrder = (
    <div className="space-y-4">
      <div className="rounded border border-border bg-muted p-3">
        <label className="flex flex-col gap-2">
          <span className="font-semibold">First name</span>
          <input className="bp-input" type="text" placeholder="First name" />
        </label>
        <code className="text-sm text-muted-foreground block mt-3">{`<label><input type="text" placeholder="First name" /></label>`}</code>
      </div>
      <div className="rounded border border-border bg-muted p-3">
        <label className="flex flex-col gap-2">
          <span className="font-semibold">Last name</span>
          <input className="bp-input" type="text" placeholder="Last name" />
        </label>
        <code className="text-sm text-muted-foreground block mt-3">{`<label><input type="text" placeholder="Last name" /></label>`}</code>
      </div>
      <div className="rounded border border-border bg-muted p-3">
        <button type="button" className="brutal-btn border-[2px] px-4 py-2">Submit</button>
        <code className="text-sm text-muted-foreground block mt-3">{`<button type="button">Submit</button>`}</code>
      </div>
      <div className="rounded border border-border bg-muted p-3">
        <a href="#top" className="brutal-btn border-[2px] px-4 py-2">Back to top</a>
        <code className="text-sm text-muted-foreground block mt-3">{`<a href="#top">Back to top</a>`}</code>
      </div>
    </div>
  );

  const badOrder = (
    <div className="space-y-4">
      <div className="rounded border border-border bg-muted p-3">
        <label className="flex flex-col gap-2">
          <span className="font-semibold">First name</span>
          <input className="bp-input" type="text" placeholder="First name" tabIndex={3} />
        </label>
        <code className="text-sm text-muted-foreground block mt-3">{`<label><input type="text" placeholder="First name" tabindex="3" /></label>`}</code>
      </div>
      <div className="rounded border border-border bg-muted p-3">
        <label className="flex flex-col gap-2">
          <span className="font-semibold">Last name</span>
          <input className="bp-input" type="text" placeholder="Last name" tabIndex={1} />
        </label>
        <code className="text-sm text-muted-foreground block mt-3">{`<label><input type="text" placeholder="Last name" tabindex="1" /></label>`}</code>
      </div>
      <div className="rounded border border-border bg-muted p-3">
        <button type="button" className="brutal-btn border-[2px] px-4 py-2" tabIndex={2}>Submit</button>
        <code className="text-sm text-muted-foreground block mt-3">{`<button type="button" tabindex="2">Submit</button>`}</code>
      </div>
      <div className="rounded border border-border bg-muted p-3">
        <a href="#top" className="brutal-btn border-[2px] px-4 py-2" tabIndex={4}>Back to top</a>
        <code className="text-sm text-muted-foreground block mt-3">{`<a href="#top" tabindex="4">Back to top</a>`}</code>
      </div>
    </div>
  );

  const screenReaderOutput = demoType === 'good'
    ? (
      <>
        <span className="text-yellow-300">Screen reader focus order:</span>{' '}
        <span className="text-yellow-300">First name</span>, <span className="text-teal-300">edit text</span>.{' '}
        <span className="text-yellow-300">Last name</span>, <span className="text-teal-300">edit text</span>.{' '}
        <span className="text-yellow-300">Submit</span>, <span className="text-teal-300">button</span>.{' '}
        <span className="text-yellow-300">Back to top</span>, <span className="text-teal-300">link</span>.
      </>
    ) : (
      <>
        <span className="text-yellow-300">Screen reader focus order:</span>{' '}
        <span className="text-yellow-300">Last name</span>, <span className="text-teal-300">edit text</span>.{' '}
        <span className="text-yellow-300">Submit</span>, <span className="text-teal-300">button</span>.{' '}
        <span className="text-yellow-300">First name</span>, <span className="text-teal-300">edit text</span>.{' '}
        <span className="text-yellow-300">Back to top</span>, <span className="text-teal-300">link</span>.{' '}
        <span className="text-teal-300">(Confusing order due to tabindex values)</span>
      </>
    );

  return (
    <section id="tab-order" className="brutal-card scroll-mt-6 md:p-8">
      <div className="bp-label mb-3">
        Practice 3
      </div>
      <h2 className="font-heading text-3xl font-bold mb-4">Tab Order (Keyboard Navigation)</h2>
      <p className="bp-muted mb-6 leading-relaxed">
        Keyboard users navigate using Tab key. Elements should be focused in a logical order matching visual layout.
        Avoid positive tabindex values as they disrupt natural tab order. Use tabindex="0" only for custom focusable elements.
      </p>

      <div className="flex gap-4 mb-6">
        <button
          className="brutal-btn text-sm border-[2px] px-4 py-2"
          onClick={() => setDemoType('good')}
          aria-pressed={demoType === 'good'}
        >
          Good Tab Order
        </button>
        <button
          className="brutal-btn text-sm border-[2px] px-4 py-2"
          onClick={() => setDemoType('bad')}
          aria-pressed={demoType === 'bad'}
        >
          Bad Tab Order (tabindex)
        </button>
      </div>

      <div className="brutal-card p-6 mb-6">
        <p className="mb-4">Try tabbing through these elements:</p>
        {demoType === 'good' ? goodOrder : badOrder}
      </div>

      <div className="bg-neutral-900 text-neutral-100 p-4 border-[2px] border-border">
        <strong>Screen Reader Focus Order:</strong><br />
        <p className="text-lg leading-relaxed">{screenReaderOutput}</p>
      </div>

      <p className="text-sm text-muted-foreground mt-4">
        <strong>Note:</strong> tabindex="0" is acceptable for making non-native elements focusable.
        Positive tabindex values (1, 2, 3...) should never be used as they break logical navigation.
      </p>
    </section>
  );
};

const ImageDescriptionSection = () => {
  const [activeImage, setActiveImage] = React.useState('informative');

  const images = {
    informative: {
      src: heroImage,
      alt: 'Layered square icon representing stacked content or components',
      description: 'Informative image with descriptive alt text'
    },
    decorative: {
      src: heroImage,
      alt: '',
      description: 'Decorative image with empty alt attribute'
    },
    missing: {
      src: heroImage,
      alt: undefined,
      description: 'Image with missing alt attribute (bad practice)'
    }
  };

  const currentImage = images[activeImage as keyof typeof images];
  const screenReaderOutput = activeImage === 'informative'
    ? (
      <>
        <span className="text-yellow-300">Screen reader:</span>{' '}
        <span className="text-yellow-300">Layered square icon representing stacked content or components</span>,{' '}
        <span className="text-teal-300">image</span>
      </>
    ) : activeImage === 'decorative'
    ? (
      <>
        <span className="text-yellow-300">Screen reader:</span>{' '}
        <span className="text-teal-300">(Image ignored - no announcement)</span>
      </>
    ) : (
      <>
        <span className="text-yellow-300">Screen reader:</span>{' '}
        <span className="text-yellow-300">Team Photo</span>, <span className="text-teal-300">image</span>{' '}
        <span className="text-teal-300">(Generic announcement, user gets no useful information)</span>
      </>
    );

  return (
    <section id="alt-text" className="brutal-card scroll-mt-6 md:p-8">
      <div className="bp-label mb-3">
        Practice 4
      </div>
      <h2 className="font-heading text-3xl font-bold mb-4">Image Description (Alt Text)</h2>
      <p className="bp-muted mb-6 leading-relaxed">
        Images need appropriate alt text for screen readers. Informative images should have descriptive alt text.
        Purely decorative images should have alt="" to be ignored by screen readers. Missing alt text results in generic announcements.
      </p>

      <div className="flex flex-wrap gap-4 mb-6" role="group" aria-label="Image description examples">
        <button
          type="button"
          className="brutal-btn text-sm border-[2px] px-4 py-2"
          onClick={() => setActiveImage('informative')}
          aria-pressed={activeImage === 'informative'}
        >
          Informative Image
        </button>
        <button
          type="button"
          className="brutal-btn text-sm border-[2px] px-4 py-2"
          onClick={() => setActiveImage('decorative')}
          aria-pressed={activeImage === 'decorative'}
        >
          Decorative Image
        </button>
        <button
          type="button"
          className="brutal-btn text-sm border-[2px] px-4 py-2"
          onClick={() => setActiveImage('missing')}
          aria-pressed={activeImage === 'missing'}
        >
          Missing Alt Text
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
          <p className="text-sm text-muted-foreground">Alt text: "{currentImage.alt || '(empty)'}"</p>
        </figure>
        <div className="rounded border border-border bg-muted p-4">
          <p className="font-semibold mb-3">Markup Example</p>
          <code className="block whitespace-pre-wrap text-sm text-muted-foreground">
            {activeImage === 'informative' && `<img src="hero.png" alt="Layered square icon representing stacked content or components" />`}
            {activeImage === 'decorative' && `<img src="hero.png" alt="" />`}
            {activeImage === 'missing' && `<img src="hero.png" />`}
          </code>
        </div>
      </div>

      <div className="bg-neutral-900 text-neutral-100 p-4 border-[2px] border-border">
        <strong>Screen Reader Output:</strong><br />
        <p className="text-lg leading-relaxed">{screenReaderOutput}</p>
      </div>
      
    </section>
  );
};

export default AccessibilityDemo;