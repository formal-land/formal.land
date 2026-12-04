import React from 'react';
import Layout from '@theme/Layout';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {HtmlClassNameProvider} from '@docusaurus/theme-common';
import HomepageFeatures from '../components/HomepageFeatures';
import styles from './index.module.css';

const contactHref =
  'mailto:contact@formal.land?subject=Formal%20verification%20project';

// All coordinates are in the original 512px logo, including the space between birds.
const flockFrame = {x: 132, y: 30, width: 208, height: 130};
const birdCrops = [
  {x: 206, y: 111, width: 76, height: 44},
  {x: 164, y: 85, width: 62, height: 36},
  {x: 255, y: 66, width: 48, height: 31},
  {x: 208, y: 43, width: 49, height: 28},
];

function ProjectContact() {
  const logo = useBaseUrl('/img/land-512.png');
  return (
    <a className={styles.contact} href={contactHref}>
      <span>Discuss a project&nbsp;<span aria-hidden="true">↗</span></span>
      <span className={styles.flock} aria-hidden="true"
        style={{aspectRatio: `${flockFrame.width} / ${flockFrame.height}`}}>
        {birdCrops.map(({x, y, width, height}) => (
          <span
            key={x}
            className={styles.bird}
            style={{
              left: `${100 * (x - flockFrame.x) / flockFrame.width}%`,
              top: `${100 * (y - flockFrame.y) / flockFrame.height}%`,
              width: `${100 * width / flockFrame.width}%`,
            }}
          >
            {[styles.leftWing, styles.rightWing].map(wing => (
              <svg key={wing} className={wing} viewBox={`${x} ${y} ${width} ${height}`} focusable="false">
                <image href={logo} width="512" height="512" />
              </svg>
            ))}
          </span>
        ))}
      </span>
    </a>
  );
}

function HomepageHeader() {
  const goldcrest = useBaseUrl('/img/homepage/goldcrest.webp');

  return (
    <header className={styles.hero}>
      <div className={styles.spread}>
        <div className={styles.introduction}>
          <h1>Formal verification <em>for Web3.</em></h1>
          <span className={styles.since}>SINCE 2021</span>
          <p>
            We use Rocq and Lean to prove that critical software meets its
            specification. We work on Rust programs, smart contracts, and
            zero-knowledge circuits.
          </p>
          <ProjectContact />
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

function RustValueExample() {
  return (
    <figure className={styles.specimen}>
      <figcaption className={styles.sourceLabel}>
        Rocq · simplified Rust values (with <code>-impredicative-set</code>)
      </figcaption>
      <pre className={styles.source}>
        <code>
          <i>Inductive</i> Value : <i>Set</i>{' '}<span className={styles.definitionSymbol}>:=</span>{'\n'}
          {'| '}<b>Integer</b> (z : Z){'\n'}
          {'| '}<b>Closure</b>{' {Value M : '}<i>Set</i>{'} (f : Value -> M).'}
        </code>
      </pre>
    </figure>
  );
}

function FieldGuide() {
  return (
    <section className={styles.fieldNote} aria-labelledby="philosophy">
      <div className={styles.spread}>
        <div>
          <h2 id="philosophy">Philosophy</h2>
          <p className={styles.observation}>
            We audit your blockchain code, from smart contracts to infrastructure,
            to help you prepare for increasingly sophisticated AI-assisted attacks.
          </p>
          <p className={styles.observation}>
            Since 2021, we’ve invested in interactive theorem proving. We work
            with PhD specialists and proof engineers who use Rocq and Lean to
            check specific properties of critical software.
          </p>
        </div>
        <RustValueExample />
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
        description="Formal Land uses Rocq and Lean to verify Rust programs, smart contracts, and zero-knowledge circuits."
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
