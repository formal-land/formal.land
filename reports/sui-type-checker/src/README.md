# Introduction

We studied the type-checker in the [Rust implementation of Move](https://github.com/move-language/move-sui) for the [Sui blockchain](https://sui.io/). This report records the instruction cases we worked through in Coq and the parts of the proof that remain open.

For now, we concentrate on the _type-checker_ of the Move bytecode. Smart contracts are stored as Move bytecode on the blockchain, and several sanity checks are performed on the bytecode before it is executed. The type-checker is one of these checks, and the one that is the most involved.

<div style="text-align: center; margin-bottom: 60px; margin-top: 60px;">
  <img src="./logo.svg" alt="Logo" width="250" />
</div>

Here are some reference files:

- The type-checker [move-bytecode-verifier/src/type_safety.rs](https://github.com/move-language/move-sui/blob/main/crates/move-bytecode-verifier/src/type_safety.rs)
- The interpreter of the Move bytecode [move-vm-runtime/src/interpreter.rs](https://github.com/move-language/move-sui/blob/main/crates/move-vm-runtime/src/interpreter.rs)
- A README about the list of checks performed on the bytecode [crates/move-bytecode-verifier/README.md](https://github.com/move-language/move-sui/tree/main/crates/move-bytecode-verifier)

## General strategy

We use the [🐓&nbsp;Coq](https://coq.inria.fr/) proof assistant for our formal verification effort.

We wrote [coq-of-rust](https://github.com/formal-land/coq-of-rust) to translate Rust programs automatically. For this project its output included more detail about memory, libraries, and traits than we could handle in the proofs.

Instead we write a Coq translation by hand of the Rust code of:

- the type-checker and
- the interpreter

and compare the models with Rust on a set of test cases.

Our [verification chapter](03_verification.md) gives the status of the 67 non-deprecated instructions. Its central property concerns one instruction of the Coq models:

> Assume a well-typed starting state and a successful type check. The interpreter may report an execution error. It cannot panic, and if it succeeds, the resulting state has the types predicted by the checker.

The report records completed cases for 43 instructions. The general lemma still has admitted cases. Extending the result to whole programs would also require reasoning about instruction sequences and other bytecode checks. Our longer-term goal is:

> If the type-checker is successful, then the interpreter does not run with a critical error.

To ensure this property, other checks such as the "stack safety" (analysis of the stack height) will be necessary.
