---
title: 🌲 What we bring you
tags: []
authors: []
---

We use formal verification to check security properties of blockchain applications. For a contract holding funds, for example, we can model who is allowed to withdraw them and check the implementation against that rule.

In this blog post we present how we work with customers to integrate full formal verification in their workflow and ensure that their code is **secure** in the best possible way.

<!-- It is possible to have a system which is fully secured&nbsp;💯 once you have a mathematical proof of its security that is itself verified by a computer. This is what we provide with **formal verification**. In some sense this is good to know there is an end to the quest of finding security vulnerabilities . The issue is that formal verification is only as good as the **scope** of the code we verify, and the quality of the **security predicates** that we use. -->

<!-- truncate -->

:::success Get started

To discuss a property of your code, contact us at&nbsp;[&nbsp;💌&#099;&#111;&#110;&#116;&#097;&#099;&#116;&#064;formal&#046;&#108;&#097;&#110;&#100;](mailto:contact@formal.land)!&nbsp;🚀

:::

<figure>
  ![Network in forest](2024-10-22/network-in-forest.webp)
</figure>

## 🛡️ Why Formal Verification Matters

A test can demonstrate a bad withdrawal. A proof can show that a modeled withdrawal rule holds for every caller and balance in its domain. The assumptions about external calls and permissions are part of that result.

## 🔄 Our Process

Our process is as follows:

1. **Understanding Your Needs** We start by meeting with you to understand your system and your security requirements.
2. **Formal Modeling** We then create a formal model of your system in a proof assistant, using automated translation where the language is supported. We document which translation steps and external calls we trust.
3. **Proof Generation** We then generate mathematical proofs that your system satisfies the security properties you require, using the latest techniques in proof automation to reduce the cost.
4. **Seamless Integration** We help you integrate the proofs into your CI pipeline so changes trigger a check of the specified properties.

## 🎁 Benefits You Can Expect

* **Security review.** Reviewers can inspect the precise behavior covered by each proof and identify risks the specification leaves open.
* **Maintenance.** An existing proof can be rerun after an upgrade. Changes to the contract or its dependencies may require new proof work.
* **Evidence.** A reviewer can examine the specification, assumptions, and proof results when assessing a particular requirement.

## 🌐 Why Choose Us?

* **Expert Team** Our team has years of experience in formal verification, cryptography, and AI, with publications in all of these domains.
* **Cutting-Edge Tool** We use and develop the latest tools in formal verification to ensure we can provide the best possible service cost-effectively.
* **Customized Solutions** We customize our solutions to your system. You made a new language for zk-circuits or smart contracts and want the technology to verify it? We can help you.

## 🤝 Get in Touch

Ready to take your application's security to the next level? Reach out to us at [&nbsp;💌&#099;&#111;&#110;&#116;&#097;&#099;&#116;&#064;formal&#046;&#108;&#097;&#110;&#100;](mailto:contact@formal.land), and let's build a secure future together! 🚀

:::success Stay Tuned

_Follow us on [X](https://x.com/FormalLand) or [LinkedIn](https://fr.linkedin.com/company/formal-land) for more insights into formal verification, blockchain security, and how AI is changing the field. We share our case studies, tutorials, and the latest industry news to keep you ahead of the curve._

:::
