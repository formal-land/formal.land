---
title: Web3 audits
---

import Link from '@docusaurus/Link';

## Audit Reports

These reports cover proofs, specifications, tooling, and benchmarks. Each describes the code examined and the results for that milestone.

- <a href="/reports/2026-06-16_comppoly_guruswami-sudan-lean.pdf">CompPoly: Guruswami-Sudan algorithm in Lean</a> (2026)
- <a href="/reports/2026-05-25_comppoly_optimization-evaluation.pdf">CompPoly: optimization evaluation</a> (2026)
- <a href="/reports/2026-02-15_revm-formal-specification.pdf">Ethereum Foundation: specifications and equivalence proofs for Revm instruction bodies</a> (2026)
- <a href="/slides/2025-ef-zk-reports/keccak.pdf">Ethereum Foundation: Plonky3 Keccak output against a boolean permutation model</a> (2025)
- <a href="/slides/2025-ef-zk-reports/branch-eq.pdf">Ethereum Foundation: branch results and witness conditions for OpenVM’s branch-equality chip</a> (2025)
- <a href="/slides/2025-ef-zk-reports/llzk.pdf">Ethereum Foundation: translating a subset of LLZK and verifying example circuits</a> (2025)
- <a href="/reports/sui-type-checker/book/">Sui: type preservation for selected Move bytecode instructions</a> (Rust)
- <a href="/reports/smoo.th/book/">Smoo.th: intermediate steps of a scalar multiplication</a> (Solidity)
- <a href="/reports/aleph-zero/book/">Aleph Zero: `rocq-of-rust` and `rocq-of-solidity`</a> (Rust/Solidity)
- <a href="/reports/tezos/book/">Tezos: parts of the L1</a> (OCaml)

## Working with us

We propose **formal verification engagements** for projects where stronger assurance is needed, including **Rust**, **Solidity**, **ZK circuits**, and other codebases that can benefit from our proof-oriented tooling and workflows.

Engagements can take the form of:

- a **one-time audit** to verify your code at a specific point in time,
- a **subscription** to verify your code as it evolves,
- **consulting** to train you to use our tools or formal verification in general.

<Link
  className="button button--warning button--lg"
  href="mailto:contact@formal.land?subject=Formal%20verification%20project"
>
  Email us about a project
</Link>

We use **formal verification** and **interactive theorem proving** with [Rocq](https://rocq-prover.org/) and [Lean](https://lean-lang.org/) to cover software behaviors that are difficult to validate exhaustively with tests alone.

The output is a **machine-checked proof** for specified properties of the software under review.

We can rerun the proofs when the code changes. A change to a dependency can also require updates to the specifications and proofs that rely on it.

Our tools are **open source**, documented, and available on our [GitHub](https://github.com/formal-land). We rely on the proof system Rocq so that the verification work remains inspectable and maintainable on your side as well.

<!-- Contact us on [📧 &#099;&#111;&#110;&#116;&#097;&#099;&#116;&#064;formal&#046;&#108;&#097;&#110;&#100;](mailto:contact@formal.land) to get started! -->
