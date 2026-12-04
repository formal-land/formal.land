# 🇸 Solidity verification

[Presentation <svg width="13.5" height="13.5" aria-hidden="true" viewBox="0 0 24 24"><path fill="currentColor" d="M21 13v10h-21v-19h12v2h-10v15h17v-8h2zm3-12h-10.988l4.035 4-6.977 7.07 2.828 2.828 6.977-7.07 4.125 4.172v-11z"></path></svg>](https://formal.land/presentation-verification-solidity/)

In [Rocq](https://rocq-prover.org/) we can state a property of a smart contract, such as “only the owner can change the withdrawal address,” and prove it for every call allowed by the model. The specification must describe who can call the contract, how its storage changes, and what it assumes about other contracts. An interactive prover lets us supply arguments, such as a loop invariant, that an automated procedure might not find.

Our [rocq-of-solidity tool](/docs/tools/rocq-of-solidity/introduction) translates the Solidity compiler’s Yul intermediate representation. We reason about that translation. Applying the result to deployed bytecode also depends on the compiler and on how accurately our model describes the EVM.

We have also explored [translating EVM instructions directly into Rocq](https://gitlab.com/formal-land/ethereum-vm-to-coq). Relating the two translations would require a separate proof.

:::tip Offer
For more information or to formally verify your smart contracts, you can contact us by email at [&#099;&#111;&#110;&#116;&#097;&#099;&#116;&#064;formal&#046;&#108;&#097;&#110;&#100;](mailto:&#099;&#111;&#110;&#116;&#097;&#099;&#116;&#064;formal&#046;&#108;&#097;&#110;&#100;) ✉️ or schedule a call on [koalendar.com/e/meet-with-formal-land](https://koalendar.com/e/meet-with-formal-land) ☎️. Existing unit and integration tests can help identify the contract properties worth proving.
:::

<!-- > The more you are demanding, the more you need us 🏇. -->
> Helping you build 🚀
