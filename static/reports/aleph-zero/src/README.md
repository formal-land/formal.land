# Introduction

The [Aleph Zero](https://alephzero.org/) blockchain gave us a huge opportunity to develop formal verification tools for the [Rust](https://www.rust-lang.org/) and [Solidity](https://soliditylang.org/) languages, to whom we are very thankful!&nbsp;🙏

Here are the two resulting tools, which are open-source and available for anyone knowledgeable in the formal system [🐓&nbsp;Coq](https://coq.inria.fr/):

- [🦀 coq-of-rust](https://github.com/formal-land/coq-of-rust)
- [🪨 coq-of-solidity](https://github.com/formal-land/rocq-of-solidity)

In both cases we translate the source language to a shallow embedding in Coq, with an output optimized to:

- express specifications and verify them,
- cover a large part of the source language.

In the case of Rust, we translate the code from the THIR intermediate representation, and can translate the code of the standard library of Rust (`alloc` and `core`, see this blog post [🦀&nbsp;Translation of the Rust's core and alloc crates](https://formal.land/blog/2024/04/26/translation-core-alloc-crates)).

The goal is to verify properties of Rust and Solidity contracts on Aleph Zero. For example, the [Rust milestone](milestone_1.md) states which messages preserve the token supply in the ERC-20 model. Each proof depends on how the source language and its primitives are represented in Coq.

<div style="text-align: center; margin-top: 80px;">
  <img src="./logo.jpg" alt="Aleph Zero" width="300" />
</div>
