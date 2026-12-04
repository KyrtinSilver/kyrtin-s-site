---
title: "615 - How to Use Your Coconuts"
layout: essay.njk
date: "2026-11-22"
description: "Choosing the right tools for systems design"
---

As we move into the final weeks of the Open Source project’s v1 development, my workload now includes selecting a variety of suitable tools and extensions (and debugging the shit out of them) for default integration. This includes considerations such as:

-   Making sure every dependency is open source by default. While people are free to plug them into proprietary systems, we want them to be accessible to everyone, not requiring any specific companies or subscriptions.  
      
    
-   Getting as many systems running locally as possible. This includes primarily calibrating for 12-16 GB and above GPU RAM (mid-range), with potential offloading of unused parameters from MoE tools to system RAM.  
      
    
-   Selecting tools (like language and embedding models) that can serve their intended functions. For example, if an LLM is fraudrailed (sometimes falsely called “guardrailed”) by bad actors like Nvidia, then it is worthless for Cybersecurity purposes. Instead, I have to locate resources that are viable for both red-teaming and blue-teaming purposes, on top of all other considerations above. Fortunately, these tools exist in open source.  
      
    
-   Selecting a short list of Quant versions of the above tools (and software to host them locally), which users may adjust according to their own hardware and intended context length. As context size increases, so do RAM requirements, so larger context may require smaller models depending on a user’s hardware.  
      
    

One thing I will say about the “AI Coding assistants” like “Gordon” in Docker is that they can be at least decent at helping accelerate the debugging process. When some lazy ass-hat of a developer neglects to mention a half-dozen different dependencies, and/or provides the wrong syntax for their own setup process, such tools can help to quickly triage the problem and figure out how they fucked up. They don’t always “fix” the problem, but they can often at least better inform your debugging process.

\*Note, even that “assistant” completely “shit the bed” after one command, starting a process that timed out, and by timing out at 55% caused a slew of new problems that needed manual debugging work in other programs to be corrected. That said, they do offer a generous usage limit on the free tier, so even that mess only hit 4% of the daily limit.

The state of software development as a domain is still absolute shit, poorly integrated (and slop-documented, or “slopumented”), if at all, upwards of 90% of the time. This means that every new addition ends up downloading some of the same shit a second or third time, just because their devs never bothered to write code for checking if something was already present on a system.

For example, the absolute morons behind “LM Studio” encourage you to re-download models in their app at ~1% the download speeds of Hugging Face just because they were too stupid to check their own designated model folder for GGUF files placed directly in it, rather than within 2 other redundant layers of folders inside of that folder (manually make these pointless folders to save literal days of time). The equally egregious developers of “Basalt” in turn reference a non-existent config file in their slopumentation, which coding assistants do absolutely nothing to resolve.

Of course, this ubiquitously low bar also means that the whole domain is full of low-hanging fruit that still consistently remains out of reach for trash-AI like LLMs and their “agentic” derivatives. I could have saved 100+ GB of incoming data in the past week if such fundamental software development best practices had been applied consistently and competently.

Not all of this is the fault of developers, as many software development problems are fundamentally hypercomplex, and humans are by definition incapable of fully and consistently resolving those problems with higher cognition, as they have finite limits on cognitive bandwidth. Hypercomplexity is also what full instances of ICOM (gen 8+) are built to solve for, and hopefully the ICOM-inspired open source project instances will deliver some fraction of the same capabilities.

Debugging all of these Slop-coded and slopumented tools, chains, and dependencies to see which ones can actually function and which are irredeemable is quite a headache, but I expect the end results should be worthwhile. Also, yes, my volume of cursing is strongly correlated with my time spent debugging on any given day.
