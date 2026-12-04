---
id: index
title: Tools
---

We develop open-source tools to translate programs from various languages to the [Rocq](https://rocq-prover.org/) proof assistant, where we can specify their behavior and prove properties of the translated code. A result about the original program also depends on the accuracy of the translation.

Properties we can express in an interactive theorem prover include:

- High-level properties (determinism, access control, etc.)
- Complex maths (cryptography, etc.)
- Cross-language properties (inter-contract calls, etc.)

## 🦀 rocq-of-rust

[**rocq-of-rust**](https://github.com/formal-land/rocq-of-rust) translates Rust programs to Rocq for formal verification.

**Funded by:** [Ethereum Foundation](https://ethereum.foundation/) and [Aleph Zero Foundation](https://alephzero.org/)

[Learn more →](tools/rocq-of-rust/introduction)

---

## 🪁 rocq-of-solidity

[**rocq-of-solidity**](https://github.com/formal-land/rocq-of-solidity) provides formal verification for Solidity smart contracts. It works by translating the Yul intermediate representation to Rocq.

**Funded by:** [Aleph Zero Foundation](https://alephzero.org/)

[Learn more →](tools/rocq-of-solidity/introduction)

---

## 🌱 Garden for ZK

[**Garden**](https://github.com/formal-land/garden) is a framework for verifying zero-knowledge applications. It provides tools and libraries to formally verify ZK circuits, including support for Circom, Plonky3, and LLZK.

**Funded by:** [Ethereum Foundation](https://ethereum.foundation/)

[Learn more →](tools/garden/introduction)

---

## 🐫 rocq-of-ocaml

[**rocq-of-ocaml**](https://github.com/formal-land/rocq-of-ocaml) transpiles OCaml programs to Rocq. We developed it to translate the Tezos protocol and prove properties of selected protocol functions. The <a href="/reports/tezos/book/">milestone reports</a> describe the scope of those proofs. It supports advanced features like functors, first-class modules, and GADTs.

**Funded by:** French Government and [Tezos Foundation](https://tezos.foundation/)

[Learn more →](tools/rocq-of-ocaml/introduction)

---

## ◼️ rocq-of-noir

[**rocq-of-noir**](https://github.com/formal-land/rocq-of-noir) enables formal verification of [Noir](https://noir-lang.org/) zero-knowledge programs. It converts Noir code to Rocq after the monomorphization phase of the compiler.

[Learn more →](tools/rocq-of-noir/introduction)

---

## Contact

Need help getting started with formal verification? [Email us](mailto:contact@formal.land) or [schedule a call](https://calendly.com/guillaume-claret).
