# Introduction

Here we present our project.

## Technology

We formally verify programs by automatically translating the source code to the&nbsp;<a href="https://rocq-prover.org/">Rocq</a> proof system. We specify properties of the translated functions and prove them in Rocq. In continuous integration we can regenerate the translation and check the proofs when the source changes.

Our public references today are strongest in blockchain and financial infrastructure, including work around <a href="https://tezos.com/">Tezos</a>. The underlying approach is more general: translate source code, prove selected properties in Rocq, and keep those proofs aligned with the implementation as it evolves.

Besides the layers of type-checking and testing, we propose to add formal verification as a final layer of security for software development:

![programming flow](img/programming_flow.svg)

<!-- Diagram generated on https://shaky.github.bushong.net/ ; see the file programming-flow.txt for the source -->

## Our proposal

Our proposal is to formally verify critical parts of existing projects. We support code written in <a href="https://www.rust-lang.org/">Rust</a>, <a href="https://www.python.org/">Python</a>, or <a href="https://ocaml.org/">OCaml</a> languages. This is especially relevant for infrastructure software, critical libraries, and embedded or systems components where testing alone leaves too much uncertainty.

## Get started

Contact us at <code><a href="mailto:&#099;&#111;&#110;&#116;&#097;&#099;&#116;&#064;formal&#046;&#108;&#097;&#110;&#100;">&#099;&#111;&#110;&#116;&#097;&#099;&#116;&#064;formal&#046;&#108;&#097;&#110;&#100;</a></code> for an evaluation of your code and discuss what is possible to do.
