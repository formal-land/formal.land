import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import styles from './HomepageFeatures.module.css';

type LinkItem = {
  label: string;
  href: string;
};

type ResultItem = {
  title: string;
  meta: string;
  image?: string;
  description: React.ReactNode;
  tools?: LinkItem[];
  links: LinkItem[];
};

type PartnerItem = {
  name: string;
  note: string;
  href: string;
  image: string;
};

type OfferItem = {
  title: string;
  icon: React.ReactNode;
  description: string;
};

type CapabilityItem = {
  title: string;
  description: string;
};

type FaqItem = {
  question: string;
  answer: JSX.Element;
};

const contactHref =
  'mailto:contact@formal.land?subject=Formal%20verification%20project';

const ResultList: ResultItem[] = [
  {
    title: 'Zcash',
    meta: 'Orchard ZK circuits',
    image: 'img/homepage/zcash.png',
    description:
      "Proofs about the Orchard Action circuit used by Zcash, from its Halo 2 constraints to the transaction balance.",
    tools: [
      {
        label: 'garden',
        href: 'https://github.com/formal-land/garden',
      },
    ],
    links: [
      {
        label: 'View the verification',
        href: 'https://formal-land.github.io/garden/orchard/',
      },
    ],
  },
  {
    title: 'Ethereum Foundation',
    meta: 'CompPoly - Lean / ZK',
    image: 'img/homepage/ethereum-foundation.svg',
    description:
      'A Reed–Solomon list decoder with soundness and completeness proofs in Lean, and faster polynomial operations in CompPoly.',
    links: [
      {
        label: 'Milestone 1 report',
        href: '/reports/2026-05-25_comppoly_optimization-evaluation.pdf',
      },
      {
        label: 'Milestone 2 report',
        href: '/reports/2026-06-16_comppoly_guruswami-sudan-lean.pdf',
      },
    ],
  },
  {
    title: 'Ethereum Foundation',
    meta: 'Revm formal specification - Rust / EVM',
    image: 'img/homepage/ethereum-foundation.svg',
    description: (
      <>
        The February 2026 report lists the Revm instruction bodies we proved
        equivalent to their Rocq specifications and the proofs still open.
        On success, <code>CALLDATASIZE</code> charges base gas and pushes the
        length of the call data onto the stack.
        <code className={styles.instructionCode}>
          {'gas!(interpreter, gas::BASE);\n'}
          {'push!(interpreter,\n    U256::from(interpreter.input.input().len()));'}
        </code>
      </>
    ),
    tools: [
      {
        label: 'rocq-of-rust',
        href: 'https://github.com/formal-land/rocq-of-rust',
      },
    ],
    links: [
      {
        label: 'Read the report',
        href: '/reports/2026-02-15_revm-formal-specification.pdf',
      },
      {
        label: 'Proof of calldatasize_eq (PDF, p. 10)',
        href: '/reports/2026-02-15_revm-formal-specification.pdf#page=10',
      },
    ],
  },
  {
    title: 'Ethereum Foundation',
    meta: 'ZK verification reports',
    image: 'img/homepage/ethereum-foundation.svg',
    description:
      'Verification work on Keccak, branch equality, and LLZK-related proof artifacts for zero-knowledge systems.',
    tools: [
      {
        label: 'garden',
        href: 'https://github.com/formal-land/garden',
      },
    ],
    links: [
      {label: 'Keccak', href: '/slides/2025-ef-zk-reports/keccak.pdf'},
      {
        label: 'Branch equality',
        href: '/slides/2025-ef-zk-reports/branch-eq.pdf',
      },
      {label: 'LLZK', href: '/slides/2025-ef-zk-reports/llzk.pdf'},
    ],
  },
  {
    title: 'Solana',
    meta: 'Smart contracts audit with AI & FV',
    image: 'img/homepage/solana.svg',
    description: (
      <>
        Excalead uses AI and Rocq to verify Solana contracts. It earned an{' '}
        <a href="https://blog.colosseum.com/announcing-the-winners-of-the-solana-cypherpunk-hackathon/">
          honorable mention
        </a>{' '}
        in the Infrastructure track of the 2025 Solana Cypherpunk Hackathon.
      </>
    ),
    links: [
      {label: 'Visit Excalead', href: 'https://excalead.github.io/'},
      {label: 'View on GitHub', href: 'https://github.com/Excalead'},
    ],
  },
  {
    title: 'Sui',
    meta: 'Move type-checker - Rust',
    image: 'img/homepage/sui.jpeg',
    description: (
      <>
        Proofs about a model of the type-checker for the{' '}
        <a
          href="https://move-book.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Move
        </a>{' '}
        language. We compared the model with Rust on test cases and checked
        how type-checking relates to execution for selected bytecode instructions.
      </>
    ),
    links: [
      {label: 'Read the report', href: '/reports/sui-type-checker/book/'},
    ],
  },
  {
    title: 'Smoo.th',
    meta: 'Elliptic curve library - Solidity',
    image: 'img/homepage/smooth.webp',
    description:
      'We checked addition, doubling and table lookups in an optimized elliptic curve routine. The proof for the complete scalar multiplication remained open in this report.',
    tools: [
      {
        label: 'rocq-of-solidity',
        href: 'https://github.com/formal-land/rocq-of-solidity',
      },
    ],
    links: [{label: 'Read the report', href: '/reports/smoo.th/book/'}],
  },
  {
    title: 'Aleph Zero',
    meta: 'Source-level verification tooling - Rust / Solidity',
    image: 'img/homepage/aleph-zero.jpg',
    description:
      'Source-level verification work that grew our Rust and Solidity toolchain, supporting maintainable proofs on production code.',
    tools: [
      {
        label: 'rocq-of-rust',
        href: 'https://github.com/formal-land/rocq-of-rust',
      },
      {
        label: 'rocq-of-solidity',
        href: 'https://github.com/formal-land/rocq-of-solidity',
      },
    ],
    links: [{label: 'Read the report', href: '/reports/aleph-zero/book/'}],
  },
  {
    title: 'Tezos',
    meta: 'Layer 1 verification - OCaml',
    image: 'img/homepage/tezos.svg',
    description:
      'Verification work on parts of the Tezos implementation, leading to our long-running OCaml verification toolchain.',
    tools: [
      {
        label: 'rocq-of-ocaml',
        href: 'https://github.com/formal-land/rocq-of-ocaml',
      },
    ],
    links: [{label: 'Read the report', href: '/reports/tezos/book/'}],
  },
];

const PartnerList: PartnerItem[] = [
  {
    name: 'ZippelLabs',
    note: 'ZK, FHE, and zkVM security R&D',
    href: 'https://zippellabs.github.io/',
    image: 'img/homepage/partners/zippellabs.jpg',
  },
  {
    name: 'Security4Web3',
    note: 'quantum security and blockchain security',
    href: 'https://security4web3.com/',
    image: 'img/homepage/partners/security4web3.png',
  },
];

const OfferList: OfferItem[] = [
  {
    title: 'Formal verification audit',
    icon: (
      <>
        <path d="M6 2.5h8l4.5 4.5v13a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 20V4A1.5 1.5 0 0 1 6 2.5Z" />
        <path d="M14 2.5V7h4.5Z" />
        <path d="M8 14l2.5 2.5 4.5-5" />
      </>
    ),
    description:
      'A focused engagement for a code snapshot where a small set of high-value properties needs stronger evidence than tests can provide.',
  },
  {
    title: 'Verification subscription',
    icon: (
      <>
        <path d="M3.5 9a9 9 0 0 1 17-1M20.5 3.5V8H16" />
        <path d="M20.5 15a9 9 0 0 1-17 1M3.5 20.5V16H8" />
        <path d="m8.5 12 2.5 2.5 4.5-5" />
      </>
    ),
    description:
      'A recurring workflow for teams that need proofs to remain useful as requirements, code, or dependencies change.',
  },
  {
    title: 'Consulting and training',
    icon: (
      <>
        <path d="M20 8.5a3 3 0 0 1 2 2.8v4a3 3 0 0 1-2 2.8v3l-4.5-3H12a3 3 0 0 1-3-2.1" />
        <path d="M5 3.5h9a3 3 0 0 1 3 3v4a3 3 0 0 1-3 3H8l-4.5 3v-3.4A3 3 0 0 1 2 10.5v-4a3 3 0 0 1 3-3Z" />
      </>
    ),
    description:
      'Expert support for teams adopting formal methods or connecting production languages to Rocq/Lean proof workflows.',
  },
];

const CapabilityList: CapabilityItem[] = [
  {
    title: 'Smart contracts and protocols',
    description:
      'Token logic, AMMs, bridges, governance, and protocol-level invariants where a single bug can drain funds or break consensus.',
  },
  {
    title: 'Rust, OCaml, and Solidity',
    description:
      'Source-level verification for the production languages of Web3 using our translation tools and Rocq/Lean proof engineering experience.',
  },
  {
    title: 'Cryptography and ZK systems',
    description:
      'Arithmetic, constraint systems, hash functions, and circuit-adjacent code, where implementation errors can invalidate security arguments or break interoperability between proving systems.',
  },
  {
    title: 'Reusable proof workflows',
    description:
      'Open-source tooling and maintainable proof structures that make verification work replayable rather than one-off documentation.',
  },
];

const ProcessSteps = [
  'Identify one component where failure would be costly',
  'Define the precise safety or correctness properties worth proving',
  'Connect the source code to Rocq/Lean proof workflows',
  'Deliver specifications, proof artifacts, and a verification report',
  'Keep proofs aligned as the implementation evolves',
];

const FaqList: FaqItem[] = [
  {
    question: 'What do buyers get at the end of a project?',
    answer: (
      <p>
        A focused report, specifications, and machine-checked Rocq/Lean proof
        artifacts for the properties agreed at the start of the engagement.
      </p>
    ),
  },
  {
    question: 'Do you verify an entire codebase?',
    answer: (
      <p>
        Usually not at first. The best starting point is a narrow component
        where failure would be costly: a control module, protocol component,
        cryptographic routine, type-checker rule, or interface boundary.
      </p>
    ),
  },
  {
    question: 'How does this fit with testing and review?',
    answer: (
      <p>
        Formal verification complements tests, audits, and code review. It gives
        machine-checked evidence for selected properties that are hard to cover
        exhaustively with tests alone.
      </p>
    ),
  },
  {
    question: 'Which parts of a Web3 stack do you verify?',
    answer: (
      <p>
        Smart contracts, virtual machines, type-checkers, protocol logic, and
        cryptographic or zero-knowledge components.
      </p>
    ),
  },
  {
    question: 'Do you verify software outside Web3?',
    answer: (
      <p>
        Yes. We can help verify critical libraries, embedded software, and
        systems code. With <a href="https://me2lon.com/">ME2LON</a>, we’re
        working to bring formal verification to general-purpose software.
        {' '}<a href={contactHref}>Tell us about your component</a> and what it
        must guarantee. We’ll help you verify it.
      </p>
    ),
  },
  /*
  {
    question: "What's the refund guarantee?",
    answer: (
      <p>
        Two parts. If a property we contracted to prove turns out to be false,
        you get your money back. And as an open challenge: if you can point us
        to a more advanced approach to securing Web3 than machine-checked
        proofs, we'll refund the engagement.
      </p>
    ),
  },
  */
];

function SectionHeader({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <div className={styles.sectionHeader}>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function ResultsSection() {
  return (
    <section className={styles.section}>
      <div className="container">
        <SectionHeader
          title="Public proof reports"
          description="Public reports show the kind of proof work we deliver for blockchain infrastructure, smart contracts, and cryptographic systems."
        />
        <div className={styles.resultGrid}>
          {ResultList.map(({title, meta, image, description, tools, links}) => (
            <article key={`${title}-${meta}`} className={styles.resultCard}>
              <div className={styles.resultHeader}>
                {image && <img alt="" src={image} className={styles.resultLogo} />}
                <div>
                  <h3>{title}</h3>
                  <p>{meta}</p>
                </div>
              </div>
              <p>{description}</p>
              {tools && tools.length > 0 && (
                <p className={styles.resultTool}>
                  Project tool{tools.length > 1 ? 's' : ''}{' · '}
                  {tools.map((t, i) => (
                    <React.Fragment key={t.href}>
                      {i > 0 && (i === tools.length - 1 ? ' and ' : ', ')}
                      <a
                        href={t.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {t.label}
                      </a>
                    </React.Fragment>
                  ))}
                </p>
              )}
              <div className={styles.linkRow}>
                {links.map(({label, href}) => (
                  <a key={href} href={href}>
                    {label}
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>
        <div className={styles.sectionCta}>
          <Link className="button button--secondary" to="/docs/audit">
            See all audit reports
          </Link>
        </div>
      </div>
    </section>
  );
}

function PartnersSection() {
  return (
    <section className={clsx(styles.section, styles.sectionMuted)}>
      <div className="container">
        <SectionHeader title="Security partners" />
        <div className={styles.partnerGrid}>
          {PartnerList.map(({name, note, href, image}) => (
            <a
              key={href}
              className={styles.partnerLink}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src={image} alt="" className={styles.partnerLogo} />
              <span className={styles.partnerText}>
                <span className={styles.partnerName}>{name}</span>
                <span className={styles.partnerNote}>{note}</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function OffersSection() {
  return (
    <section className={styles.section}>
      <div className="container">
        <SectionHeader
          title="Formal verification engagements"
          description="Here are the three typical kinds of engagement that we provide."
        />
        <div className={styles.offerGrid}>
          {OfferList.map(({title, icon, description}) => (
            <article key={title} className={styles.offerCard}>
              <h3>
                <svg
                  className={styles.offerIcon}
                  width="24" height="24" viewBox="0 0 24 24"
                  fill="none" stroke="currentColor" strokeWidth="1.5"
                  strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
                >
                  {icon}
                </svg>
                {title}
              </h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function CapabilitiesSection() {
  return (
    <section className={clsx(styles.section, styles.sectionMuted)}>
      <div className="container">
        <SectionHeader
          title="Built for Web3"
          description="Smart contracts, protocol implementations, and cryptographic libraries where a faulty change can put funds or data at risk."
        />
        <div className={styles.capabilityGrid}>
          {CapabilityList.map(({title, description}) => (
            <article key={title} className={styles.capabilityItem}>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const researchProjects = [
  {
    name: 'rocq-of-ocaml',
    href: '/docs/tools/rocq-of-ocaml/introduction',
    description: 'We import OCaml programs into Rocq to prove properties about them. For Tezos, we imported 100,000 lines of OCaml code.',
  },
  {
    name: 'rocq-of-rust',
    href: '/docs/tools/rocq-of-rust/introduction',
    description: 'We made this tool to formally verify Rust programs in Rocq, including instruction bodies in the Revm interpreter. A private, more scalable version is available on request.',
  },
  {
    name: 'rocq-of-solidity',
    href: '/docs/tools/rocq-of-solidity/introduction',
    description: (
      <>
        We verify Solidity smart contracts at the Yul level. We are working on
        connecting those proofs to the EVM bytecode generated by <code>solc</code>.
      </>
    ),
  },
  {
    name: 'Garden for ZK',
    href: '/docs/tools/garden/introduction',
    description: (
      <>
        Garden lets us prove that the constraints in a zero-knowledge circuit
        express its intended computation. Our work includes the Orchard Action circuit
        used by <a href="https://z.cash/">Zcash</a>.
      </>
    ),
  },
  {
    name: 'EVM semantics',
    description: 'We are proving the equivalence of several Ethereum Virtual Machine implementations at the source-code level.',
  },
  {
    name: 'A new separation logic',
    description: 'Separation logic is key for reasoning about imperative code like C. We are developing a new form of logic to verify much larger codebases with AI.',
  },
  {
    name: 'ME2LON',
    logo: '/img/homepage/me2lon.webp',
    href: 'https://me2lon.com/',
    description: (
      <>
        Our aim with ME2LON is to bring formal verification to general-purpose
        software. <a href="mailto:contact@formal.land?subject=Tell%20me%20more%20about%20ME2LON">Contact us</a> to learn more.
      </>
    ),
  },
];

function ResearchSection() {
  return (
    <section className={clsx(styles.section, styles.sectionMuted)} aria-labelledby="research">
      <div className="container">
        <div className={styles.sectionHeader}>
          <h2 id="research">Research</h2>
          <p className={styles.researchIntro}>
            <span>We believe security is a race, and you need to innovate to truly survive.</span>{' '}
            <span>
              Many of our tools below are open source, but we now do our research{' '}
              <span className={styles.markedEnding}><mark className={styles.marker}>in the dark</mark>.</span>
            </span>{' '}
            <span>Optimal security now needs obscurity.</span>
          </p>
        </div>
        <dl className={styles.researchList}>
          {researchProjects.map(({name, href, logo, description}) => (
            <div key={name}>
              <dt>
                {href ? (
                  <Link to={href}>
                    {logo && <img className={styles.researchLogo} src={logo} alt="" width="48" height="40" />}
                    {name}
                  </Link>
                ) : name}
              </dt>
              <dd>{description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function ProcessSection() {
  return (
    <section className={clsx(styles.section, styles.processSection)}>
      <div className="container">
        <SectionHeader title="A narrow proof target, then replayable evidence" />
        <ol className={styles.processList}>
          {ProcessSteps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <div className={styles.sectionCta}>
          <Link className="button button--warning button--lg" to={contactHref}>
            Email us about a project
          </Link>
        </div>
      </div>
    </section>
  );
}

function FaqSection() {
  return (
    <section className={styles.section}>
      <div className="container">
        <SectionHeader title="FAQ" />
        <div className={styles.faqList}>
          {FaqList.map(({question, answer}) => (
            <details key={question} className={styles.faqItem}>
              <summary className={styles.faqQuestion}>{question}</summary>
              <div className={styles.faqAnswer}>{answer}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function HomepageFeatures(): JSX.Element {
  return (
    <>
      <ResultsSection />
      <ResearchSection />
      <OffersSection />
      <PartnersSection />
      <FaqSection />
    </>
  );
}
