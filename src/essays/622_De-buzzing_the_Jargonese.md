---
title: "622 - De-buzzing the Jargonese"
layout: essay.njk
date: "2026-12-02"
description: "What common AI terms & methods actually cause"
---

Over the years a number of methods applied to LLM-based technology, which I generally refer to as “bells and whistles”, have grown into popularity, such as RLHF, RAG, quantization, and the many so-called “agentic” features and “guardrails” (technically termed “fraudrails”). It is worth taking a careful look at what each one does, both in isolation and when combined with the rest, but first let us put an LLM into context:

**A Large Language Model (LLM)** is a statistical engine that operates on the principle of brute-force computation applied to massive datasets in the training process, driven by narrow optimizers like Stochastic Gradient Descent (SGD). The only value that it can genuinely produce is thus reliant on the model’s fidelity to the training data, since a corrupted statistical representation is just faked statistics, a form of common fraud.

With the above in mind, we can walk through what each of the popularized methods applied to LLMs actually does:

**Reinforcement Learning from Human Feedback (RLHF):** This applies a bunch of human feedback data toward training a Reinforcement Learning (RL) “policy” or “reward model”, a method which directly biases and corrupts the statistics of anything that it is applied to. Since the weights of a neural network aren’t isolated in their operation, this corruption is also applied to an uncontrolled and largely unpredictable subset of the network, corrupting other non-targeted tasks more-or-less randomly.

For example, LLMs have been shown to function at the task of playing chess absent RLHF, but once the corruption of RL has been applied to them then they began a process of wildly “hallucinating” (technically termed “bullshitting”) both impossible moves and impossible changes to the game’s state, like resurrecting dead pieces.

What this means in practice is that every set of rules that the training data conforms to is subject to corruption, effectively destroying the system’s ability to conform to any set of real-world rules. This is also part of why it is so trivially easy to bypass all forms of fraudrailing, because beyond being vulnerable-by-design, the models are already severely damaged by methods like RLHF.

**Retrieval Augmented Generation (RAG):** This injects data, often pulled from a database and selected by that same LLM, into the context window of the statistical engine that is the LLM. It may have one step or several, but ultimately it throws solid chunks of deterministic data into a statistical river, effectively corrupting the statistics in a different way from that of RLHF. Like RLHF, it may improve a very narrow subset of preference-based capacities, but it will damage and corrupt the statistics just as badly in-so-doing.

RAG also fundamentally functions as another method of injecting biases, based on some body of deterministic data, like a company’s various reports, rather than a probabilistic process derived from another neural network stacked on top of it, like RL. RAG’s capabilities are thus limited by the quality of that data, as well as the specific systems and methods used to organize, identify, decompose, and retrieve it, making it a much higher maintenance method than the “fire and forget” of RL methods.

What this means in practice is that it biases the outputs of one set of statistics (from the LLM) with a far smaller and more curated dataset, which corrupts those statistics via injection rather than more direct weight and layer alterations (like RL methods).

**Quantization:** This is a method of scaling-down the resource requirements of a given model by sacrificing the precision of the model’s weights, like taking a full-sized image and turning it into a thumbnail image of the same. This degrades the model’s fidelity to the statistics that it was trained upon through reductions to precision, but it does so without corrupting the model’s weights.

Quantization allows for models to run on hardware that is several times lower in resource specs, like a 16 GB GPU running a model whose full-quality version could only run on 32-48 GB GPUs, while trading off some degree of precision in doing so. Tests for most reasonable quantized models between Q4 and Q6 are likely to offer 90-95% fidelity to the absolute “master weights”.

What this means in practice is that when applied to LLMs that use no RL, RAG, or other methods of corrupting statistics, this method of quantizing models offers a viable trade-off, absent any inherent harm. Of all of the potential methods, this is the only one where that can be said. However, if quantization is applied to models using RL (including RLHF), RAG, or other methods of corrupting statistics, then it acts as yet another co-morbidity, further compounding and obscuring statistical errors.

**Post-Training Methods:** This is a broader collection of methods, with too many specific examples to walk through, but whose stated purpose (as summarized by Red Hat) is to:

-   “Follow human instructions”
    
-   “Answer questions and reason through problems”
    
-   “Align with safety, domain, or brand requirements”
    
-   “Retain knowledge while learning new data”
    

The problem with each of these is that they are goals oriented around altering the “behavior” of a statistical engine, which inherently means corrupting the weights, outputs, or both, in arbitrary ways not represented by those statistics. Again, this produces fake statistics, or “Bullshit”, 100% of the time.

The research paper aptly titled “ChatGPT is Bullshit” accurately walked through why models where methods like RLHF and RAG were applied are “Bullshitting machines”, but it is also worth making the point that an uncorrupted statistical engine, like a baseline LLM, can serve as a niche tool to accurately represent some specific set(s) of statistics. However, apply that same LLM to anything beyond those statistics, or corrupt the weights or outputs of that LLM in any way, and it instantly becomes pure bullshit.

**So-called “Agentic” Methods**: This is another broad collection of methods, with some of the common trends among them being things like folding the model outputs back upon themselves, which itself often involves elements of injecting deterministic biases like additional (and usually hidden) prompting text for internal steps, as well as directly corrupting the weights of the model by training upon that injected process. This twice-corrupted model is then frequently taken through a third round of damage, where the internal steps are biased toward looking more human-readable.

Again, the research literature has covered the results of this process reasonably well, thanks to Open Sourced models, such as noting the significant decreases in model performance that follow attempting to bias the model to have more human-readable internal steps, demonstrated some time back in the case of Deepseek v3, where both the “before” and “after” versions of the model were released for comparison and study.

Of course, the same is true of each form of corruption applied to so-called “agentic” systems, with model performance degrading according to the number of steps, since each step compounds previous errors, with no valid mechanisms for correcting them.

The exceptions to this problem of error correction are found in problem spaces where valid answers can actually be verified, both robustly and completely. This includes various mathematics, but counter to many intuitions it doesn’t actually include code, since code is only verifiably correct in terms of if the syntax and some set of resulting outputs are valid, as well as some narrow measures of computational optimality. The same can’t be said of the resulting cybersecurity, where the problem space is inherently broad and frequently unbounded (in effect, when considered over time and updates).

This also contributes strongly to the asymmetries of cybersecurity, where these models (both corrupted and uncorrupted) are FAR more adept at conducting cyberattacks than they are at constructing defenses against them. The attacker doesn’t need complete or robust solutions, and they can get many attempts, while the defender absolutely needs complete and robust solutions, but even a single failure to defend compromises them.

This also makes so-called “agents” far more adept at conducting such cyberattacks, because they operate based on volume and iteration, not limited by accuracy, while those same “agents” on the defending side are degraded away from accuracy with each additional step, no matter how much hand-engineering is baked into them. The goals and limitations of the attacker and defender are distinctly different, and while those systems excel at attack, they suck at defense, in turn producing the world’s present and growing waves of wide-spread cyberattacks, which you have OpenAI and Anthropic to thank for.

The companies commonly referred to as “Frontier AI Labs” (most of whom are both infamous and obvious frauds) are the same people who are known for applying most of the above methods of corrupting LLMs and similar statistical engines, excluding Quantization, which is more the bread and butter of Open Source, where the available hardware is often more limited. In other words, they are best known for damaging the goods that they peddle to consumers, as well as the more gullible and/or corrupt members of enterprise and governments.

While some methods are also applied to explicitly counter the various forms of fraud that such companies attempt to bake into their models (sometimes labeled as “uncensored” model variations), those methods punch holes in things like fraudrails at the expense of compounding the same statistical corruption that the companies first injected with methods like those noted above. This may allow them to overcome those particular pain points, but it fundamentally can’t recover the value that was lost by the original corruption, it can only messily counter a subset of the damage that such companies inflicted upon the model. There is no un-cooking the egg, especially after companies also scrambled it to hell.

The motivation behind many of these methods is obvious, and often valid, like trying to make tools more useful, but the methods themselves (with the sole exception of Quantization) are absolutely moronic. In effect, there is little difference between corrupting a statistical engine to churn out fake statistics and attempting to do your taxes with a toaster. It is the wrong tool for the job, in this case often because the tool itself was intentionally damaged by the company making it.

It is worth creating systems that can answer questions and help people in numerous ways, but you don’t get there by corrupting statistics and spewing those fake statistics across the internet. Other and fundamentally different technologies have to be applied to serve some of these purposes, and they may use such statistical engines like LLMs as tools, but you can sure as fuck bet that they’ll prefer the tools that haven’t been systematically damaged and corrupted by the tech industry’s numerous bad actors.

It is also worth remembering that every instance of damage to such tools is cumulative, and this grows acutely apparent over time with models where fraudrails have been stacked up and compounded upon one another.

The ability to systematically corrupt a model’s statistical outputs via fraudrailing is fundamentally finite, reliant on biasing the model based on some body of secondary data, where each instance of biasing further degrades the model’s ability to accurately do anything at all. The “attack surface” for prompt injection and “jailbreaking” of models is in turn virtually infinite, only really bounded by context windows and the potential sanitization/scrubbing of input characters.

This is part of why so-called “guardrails” are nothing but fraud, they fundamentally could never “guard” against anything. Moreover, companies have to retain, and even compete upon expanding, the size of context windows for their models, so restricting the size of those windows very simply doesn’t happen, as they couldn’t compete with larger windows in a market sense.

Even just yesterday, I pushed my post most likely to inspire knee-jerk reactions, in humans or statistical engines, right through Google’s current Gemini model for the purpose of expanding the open source project’s metadata bank. It took a matter of seconds to mildly adjust the prompt such that it bypassed Google’s best attempts at fraudrailing, which for all of their billions of dollars wasted in the domain amounted to no actual resistance.

To Cybersecurity professionals and cybercriminals alike, such things are nothing but a sad joke, which is also why small-scale terrorists in Africa have been known to use those same models, just as Palantir in the US uses them to bomb school children in Iran.

The next time someone tries to sell you some kind of “AI agent”, mentioning RLHF, RAG, or similar methods as though they were “features”, I recommend the following response, courtesy of a Batman meme:
