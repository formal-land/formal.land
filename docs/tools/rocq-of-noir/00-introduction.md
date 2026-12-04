---
id: introduction
title: Introduction
---

[**rocq-of-noir**](https://github.com/formal-land/rocq-of-noir) is a **formal verification** tool for [Noir](https://noir-lang.org/) programs. In Rocq you can state a property of the translated program and prove it under explicit assumptions. Extending that result to the circuit produced by the Noir compiler requires a separate argument.

It works by converting Noir programs to the [🐓&nbsp;Rocq](https://rocq-prover.org/) proof assistant in a shallow embedding, after the monomorphization phase of the Noir compiler which specializes generic code and resolves trait implementations.

To discuss a property you want to verify, [📧&nbsp;contact us](mailto:&#099;&#111;&#110;&#116;&#097;&#099;&#116;&#064;formal&#046;&#108;&#097;&#110;&#100;)!
