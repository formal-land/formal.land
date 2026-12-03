import React, {useState} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {HtmlClassNameProvider} from '@docusaurus/theme-common';
import HomepageFeatures from '../components/HomepageFeatures';
import styles from './index.module.css';

const contactHref =
  'mailto:contact@formal.land?subject=Formal%20verification%20project';

function HomepageHeader() {
  const goldcrest = useBaseUrl('/img/homepage/goldcrest.webp');

  return (
    <header className={styles.hero}>
      <div className={styles.spread}>
        <div className={styles.introduction}>
          <h1>Formal verification <em>for Web3.</em></h1>
          <p>
            We use Rocq and Lean to prove that critical software meets its
            specification. We work on Rust programs, smart contracts, and
            zero-knowledge circuits.
          </p>
          <div className={styles.actions}>
            <a className={styles.contact} href={contactHref}>
              Discuss a project <span aria-hidden="true">↗</span>
            </a>
            <Link className={styles.textLink} to="/docs/audit">
              View reports
            </Link>
          </div>
        </div>
        <figure className={styles.plate}>
          <div className={styles.illustration}>
            <img
              src={goldcrest}
              width="1200"
              height="800"
              alt="An olive-green goldcrest with a bright orange crown perches on a spruce branch."
            />
          </div>
          <figcaption>
            Goldcrest <span aria-hidden="true">/</span> <i>Regulus regulus</i>
          </figcaption>
        </figure>
      </div>
    </header>
  );
}

function AdditionExample() {
  const [overflow, setOverflow] = useState(true);

  return (
    <div className={styles.specimen}>
      <div className={styles.sourceLabel}>
        <span>revm / arithmetic.rs</span>
        <span>Rust</span>
      </div>
      <pre className={styles.source}>
        <code>*op2 = op1.<b>wrapping_add</b>(*op2);</code>
      </pre>
      <fieldset className={styles.cases}>
        <legend className={styles.visuallyHidden}>Choose a 256-bit addition</legend>
        <label>
          <input
            type="radio"
            name="addition"
            checked={!overflow}
            onChange={() => setOverflow(false)}
          />
          <span>Below the limit</span>
        </label>
        <label>
          <input
            type="radio"
            name="addition"
            checked={overflow}
            onChange={() => setOverflow(true)}
          />
          <span>Overflow</span>
        </label>
      </fieldset>
      <output className={styles.equation} aria-live="polite" aria-atomic="true">
        <span aria-hidden="true">
          (2<sup>256</sup> − {overflow ? '1' : '2'}) + 1
          {' → '}
          <strong>{overflow ? '0' : <>2<sup>256</sup> − 1</>}</strong>
        </span>
        <span className={styles.visuallyHidden}>
          {overflow
            ? 'The largest 256-bit value plus one wraps to zero.'
            : 'One less than the largest 256-bit value plus one equals the largest value.'}
        </span>
      </output>
    </div>
  );
}

function FieldGuide() {
  return (
    <section className={styles.fieldNote} aria-labelledby="addition-title">
      <div className={styles.spread}>
        <div>
          <p className={styles.kicker}>Engineering field guide</p>
          <h2 id="addition-title">When 256 bits overflow</h2>
          <p className={styles.observation}>
            The Ethereum Virtual Machine’s <code>ADD</code> instruction keeps
            only the lowest 256 bits of a sum. Add one to the largest value it
            can hold and the result wraps to zero.
          </p>
          <Link
            className={styles.textLink}
            to="/blog/2025/07/06/functional-specification-add#rocq-specification"
          >
            Read the Rocq specification <span aria-hidden="true">→</span>
          </Link>
        </div>
        <AdditionExample />
      </div>
    </section>
  );
}

export default function Home(): JSX.Element {
  const {siteConfig} = useDocusaurusContext();

  return (
    <HtmlClassNameProvider className={styles.fieldGuideHome}>
      <Layout
        title={siteConfig.tagline}
        description="Formal Land uses Rocq and Lean to verify Rust programs, smart contracts, and zero-knowledge circuits. Explore a worked example from the Ethereum Virtual Machine."
      >
        <main>
          <HomepageHeader />
          <FieldGuide />
          <HomepageFeatures />
        </main>
      </Layout>
    </HtmlClassNameProvider>
  );
}
