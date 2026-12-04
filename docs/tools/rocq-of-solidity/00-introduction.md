---
id: introduction
title: Introduction
---

:::note

This project was funded by the [Aleph Zero Foundation](https://alephzero.org/).

:::

[**rocq-of-solidity**](https://github.com/formal-land/rocq-of-solidity) is a **formal verification** tool with **interactive theorem proving** for the **[Solidity](https://soliditylang.org/) smart contract language**.

The open-source translator reads the [Yul](https://docs.soliditylang.org/en/latest/yul.html) intermediate representation produced by the Solidity compiler. In Rocq we can specify what a contract function may do to storage and prove that the translated function respects that rule. The proof relies on the compiler’s Solidity-to-Yul translation and our semantics for the Yul operations used.

## Workflow

To formally verify a Solidity project using `rocq-of-solidity` we work as follows:

1. Translate the Solidity code to Rocq using `rocq-of-solidity`
2. Define the state model of the contract (storage, memory, etc.)
3. Write functional specifications for each function of the Solidity contract
4. Verify that these specifications are equivalent to the translated Rocq code
5. Prove properties over these specifications

Some of this work can be verbose and repetitive, but tools like [Github Copilot](https://github.com/features/copilot) are increasingly helpful for generating boilerplate code and specifications.

## Benefits

- A proof can cover every call satisfying the function’s preconditions, including inputs absent from the test suite.
- **Reusable proofs:** Verification can be re-run as the contract evolves.
- The proof states what it assumes about the contract’s environment and dependencies.
