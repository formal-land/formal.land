# About

We started in 2021. We specialize in **formal verification** for **critical software**. Our current public case studies are concentrated in blockchain and financial infrastructure, but our methods apply more broadly to embedded, systems, and other high-assurance software. Most of our code is eventually **[open-sourced](https://github.com/formal-land)** and relies on the proof assistant <a href="https://rocq-prover.org/">Rocq</a>.

A test checks a particular execution. A proof can cover every input allowed by its hypotheses, even when there are infinitely many. We use Rocq to check proofs about a formal model. You can inspect the specification, see which dependencies are assumed, and rerun the proofs. When the code changes, rechecking against the updated model tells us whether the stated properties still hold.

Here are our main past and current projects:

- [coq-tezos-of-ocaml](https://formal-land.gitlab.io/coq-tezos-of-ocaml/) for the formal verification of the code of the L1 of the Tezos blockchain,
- [rocq-of-rust](https://github.com/formal-land/rocq-of-rust) a tool to formally verify Rust programs,
- [coq-of-python](https://github.com/formal-land/coq-of-python) a tool to formally verify Python programs and specify the [reference implementation](https://github.com/ethereum/execution-specs) of the EVM (the virtual machine for the [Ethereum](https://ethereum.org/)'s smart contracts).

We work best on **selected software components** where stronger evidence is worth the cost: critical logic, high-risk libraries, infrastructure code, and verification-sensitive subsystems.

If you want to make your software more trustworthy and work with us, <a href="mailto:&#099;&#111;&#110;&#116;&#097;&#099;&#116;&#064;formal&#046;&#108;&#097;&#110;&#100;">email us</a>!
