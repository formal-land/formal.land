---
title: 📚 What to verify in a zkVM
tags: [zkVM, zero-knowledge, specification]
authors: []
---

We describe three properties of the constraints of a zkVM circuit: determinism, functional correctness, and completeness.

The formal verification of zero-knowledge applications is considered a priority by [Vitalik Buterin](https://x.com/VitalikButerin), the founder of [Ethereum](https://ethereum.org/), among others. The website [ethproofs.org](https://ethproofs.org/) lists zkVMs ready to run Ethereum, with formal verification of the code being one of the criteria to appear as 🟩 green.

<!-- truncate -->

:::info YouTube video

Here is the link to our YouTube video explaining the content of this blog post: [📽️&nbsp;Properties to formally verify in zkVM circuits](https://www.youtube.com/watch?v=WFwXSR66pss)

:::

<figure>
  ![Green forest](2025-08-12/forest.jpeg)
</figure>

## 🧭 Determinism

Zero-knowledge circuits are a set of equations whose solutions are the execution trace of a certain VM, for example, a RISC-V implementation or directly an EVM. A zero-knowledge proof shows that a user knows a solution to those equations.

For a deterministic VM, fixing all inputs to a step should determine its observable next state. Several internal witnesses may encode that same step. A constraint system that also accepts an incorrect next state can certify behavior the VM would reject.

A simple equation is this one:

$$
  \begin{aligned}
    x(x - 1) &= 0 \\
  \end{aligned}
$$

enforcing that $x$ is either $0$ or $1$, that is to say, a boolean value, generally a requirement for all the variables of a zkVM.

As the set of equations is generally very long (typically thousands of cases), with a code implementation evolving over time, it is not possible to verify all the cases manually, and it is very easy to make at least one mistake. This is where _formal verification_ comes in, with the capability to verify the correctness of the equations for all possible initial values using a proof assistant such as [Rocq](https://rocq-prover.org/).

In a circuit $\mathcal{C}$, we will separate the variables into a few categories:

- The **input** variables, which are the variables that are initially known, typically represent the initial state of the VM at each execution step.
- The **output** variables represent what is computed by the VM at each iteration.
- The **internal** variables represent intermediate values computed by the VM to compute the output. We can also consider these variables as part of the output.
- The **oracle** variables, which are variables with potentially many right answers, are used to help in intermediate steps of computations. This part is rarely present.

We will say that a circuit holds if and only if all its equations are satisfied, what we note:

$$
  \mathcal{C}(\text{input}, \text{output}, \text{oracle})
$$

We will say that the circuit $\mathcal{C}$ is deterministic if there exists a function $f$ such that:

$$
  \forall\ \text{input}, \text{output}, \text{oracle},\\
  \mathcal{C}(\text{input}, \text{output}, \text{oracle}) \implies \text{output} = f(\text{input})
$$

This is often what people mean when they say that they are "formally verifying a zkVM". Note that it does not mean there exists a solution; a circuit with no solution is also deterministic. It does not mean that the solution is the expected behavior for the VM a circuit is representing. We will see how to state those properties next.

:::warning Security

- **Severity: CRITICAL** Someone can steal all the funds if it is possible to forge an incorrect transaction.
- Testing can expose an under-constrained output if it finds two satisfying assignments with different outputs for the same input. A proof of determinism covers all satisfying assignments under its assumptions.

:::

## 🧮 Functional correctness

The functional correctness of a zkVM is the property that the output of the VM is the expected behavior for the VM that a circuit represents. Assuming we have a VM represented by a state transition function:

$$
  \mathcal{M} : \text{State} \to \text{State}
$$

with a deterministic circuit $\mathcal{C}$ for the function:

$$
  f : \text{Input} \to \text{Output}
$$

and conversion functions:

$$
  \begin{aligned}
    \varphi_{\text{Input}} &: \text{State} \to \text{Input} \\
    \varphi_{\text{Output}} &: \text{State} \to \text{Output} \\
  \end{aligned}
$$

We say that the circuit $\mathcal{C}$ is functionally correct if:

$$
  \forall\ \text{state}, \\
  f(\varphi_{\text{Input}}(\text{state})) = \varphi_{\text{Output}}(\mathcal{M}(\text{state}))
$$

that is to say that the functions $f$ and $\mathcal{M}$ are the same, up to the conversion functions $\varphi_{\text{Input}}$ and $\varphi_{\text{Output}}$.

:::warning Security

- **Severity: CRITICAL** A circuit that accepts an incorrect transition can disagree with the VM it is meant to implement. An open proof obligation leaves that question unresolved.
- Tests can reveal a disagreement with the reference VM. A correctness proof checks the specified transition across the inputs in scope.

:::

## 🎄 Completeness

The completeness property says that for every input, there must exist an output solution.

Indeed, up to this point, we have said nothing about the existence of a solution, and a circuit without a solution is considered deterministic and functionally correct for any VM. We state this property as follows:

$$
  \forall\ \text{input}, \\
  \exists\ \text{output}, \text{oracle},\\
  \mathcal{C}(\text{input}, \text{output}, \text{oracle})
$$

This is generally the simplest property to verify, as it amounts to writing a function expressing a valid oracle value from the input, and to check that the function&nbsp;$f$ representing the output is indeed accepted by the set of equations of the circuit.

Another related security property is verifying that the code generating the execution trace for a circuit, that is to say, the solutions for the equations for a given VM execution, does succeed for any possible initial state of the VM. This is not critical as this code is not part of the circuit, so it can be updated and fixed if, for a given input, the generated trace does not fulfill the equations, although some transactions will be blocked in the meantime.

:::warning Security

- **Severity: HIGH** A completeness failure can reject a valid transaction and block a contract until the circuit changes. Whether the circuit also accepts invalid transactions is a question about soundness.
- **Discoverability: Formal verification is efficient** so it is recommended, as here we are already starting from a solution and checking that it is valid.

:::

## ✒️ Conclusion

These three properties concern the circuit’s transition relation. The proof system, its implementation, and the application holding funds have separate security requirements. We recommend first starting with determinism, and then verifying the functional correctness and completeness.

Verifying a zkVM is necessary to appear as fully validated on [Ethproofs](https://ethproofs.org/), and we work hard to make sure it can be the case for everyone!

> You want to discuss security? Contact us! ⇨ [&#099;&#111;&#110;&#116;&#097;&#099;&#116;&#064;formal&#046;&#108;&#097;&#110;&#100;](mailto:contact@formal.land)

:::success For more

_Follow us on [X](https://x.com/FormalLand) or [LinkedIn](https://fr.linkedin.com/company/formal-land) for more, or comment on this post below! Feel free to DM us for any questions!_

:::
