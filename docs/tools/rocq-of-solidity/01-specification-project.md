---
id: specification-project
title: 💯 Full Specification Project
---

:::note GitHub

Repository: [github.com/formal-land/100-specification-smart-contracts](https://github.com/formal-land/100-specification-smart-contracts)

:::

This is a research project to improve the state-of-the-art of the specification of smart contracts.

We are researching how to specify two risks in a smart contract. Can someone transfer tokens without the owner’s consent? Can the contract reach a state that prevents a legitimate withdrawal? To state these questions precisely we need a model of ownership, permitted calls, and progress.

Auditors can use these specifications to check particular contracts and to identify behavior the specification leaves open. A proof would cover the stated transfer and withdrawal rules under the model’s assumptions.

Having code that can be considered as "the law" is also one of the initial dreams of the web3 movement.

## Ingredients

Here is what we have as an input:

- A list of standard smart contracts (ERC20, ERC721, etc.) with for example the OpenZeppelin implementations: [github.com/OpenZeppelin/openzeppelin-contracts](https://github.com/OpenZeppelin/openzeppelin-contracts). These correspond to the most common use cases, such as creating and exchanging tokens with various rules (stable coins, NFTs, etc.).
- A list of large and mainstream smart contracts, such as Uniswap or Compound: [github.com/shafu0x/awesome-smart-contracts](https://github.com/shafu0x/awesome-smart-contracts)
- Lists of known vulnerabilities:
  - A GitHub repository grouping the vulnerabilities in main categories: [github.com/kadenzipfel/smart-contract-vulnerabilities](https://github.com/kadenzipfel/smart-contract-vulnerabilities)
  - The list of audit reports from Code4rena: [code4rena.com/reports](https://code4rena.com/reports)
  - The [🐸&nbsp;rekt blog](https://rekt.news/)

On the side of formal verification, we can leverage these techniques:

- The interactive theorem prover [Rocq](https://rocq-prover.org/) lets us state properties involving sequences of calls and write the arguments needed to prove them. We use [rocq-of-solidity](https://github.com/formal-land/rocq-of-solidity) to translate the compiler’s Yul output.
- The definition of a Domain Specific Language (DSL) to represent the contracts in a more high-level manner, while still being proven as equivalent to the original Solidity code.
- In this DSL the use of high-level primitives to express the most common patterns, in a way that is less efficient to execute but easier to reason about. This includes:
  - A notion of user.
  - A notion of token.
  - A notion of transfer.
  - A notion of promise (giving the right to someone to spend a certain amount of tokens). This could be represented as a virtual smart contract defining what can be done with the tokens for which we receive some execution rights.
- Expressing (and verifying) higher-order properties to state that it is impossible to get tokens without the explicit user consent, or to block the contract. That can leverage the use of temporal logic and flexibility of the Rocq prover.
