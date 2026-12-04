---
id: introduction
title: Introduction
---

:::info

[Garden](https://github.com/formal-land/garden) is a formal verification framework that helps you verify your zero-knowledge applications with ease.

:::

Link: [github.com/formal-land/garden](https://github.com/formal-land/garden) This project is funded thanks to the [Ethereum Foundation&nbsp;✨](https://ethereum.foundation/) and the [Verified zkEVM](https://verified-zkevm.org/) project.


## Overview

A circuit can accept a witness while leaving an output insufficiently constrained. With Garden we can ask whether every assignment satisfying the constraints also satisfies the intended input/output relation. A separate completeness proof asks whether a satisfying assignment exists for each admissible input.

## Focus

We focus on the verification of circuits by providing building blocks to define and prove correct circuits. Our framework is intended to be language-agnostic. We work on [Plonky3](https://github.com/Plonky3/Plonky3) and [Circom](https://github.com/iden3/circom) circuits, with the verification of the [Blake3](https://github.com/Plonky3/Plonky3/tree/main/blake3-air) hash function as a first target.

We use the formal verification tool [Rocq](https://rocq-prover.org/), which we successfully use for our other projects to verify Rust and Solidity code.

## Status

Our [Keccak report](/slides/2025-ef-zk-reports/keccak.pdf) proves determinism and agreement with a boolean specification for the modeled Plonky3 circuit. Completeness and the Rust witness generator were outside that proof. You can [book a call](https://calendly.com/guillaume-claret) to discuss a circuit.
