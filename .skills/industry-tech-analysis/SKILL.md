---
name: industry-tech-analysis
description: Use this skill when the user wants deep, structured industry analysis for a technology domain such as semiconductors, optical communication, AI infrastructure, networking, energy, robotics, or advanced manufacturing. It is especially useful when the task requires clarifying messy outlines, separating system layers from component layers, comparing technical routes in parallel, explaining upstream materials and downstream products, and writing for readers with little prior knowledge while preserving technical rigor.
---

# Industry Tech Analysis

Use this skill for technology industry-chain analysis that must be both technically deep and easy for non-specialists to follow.

## What This Skill Produces

- Layered industry analysis with clean hierarchy
- Parallel breakdown of components at the same system level
- Route comparison across incumbent and emerging technologies
- Clear linkage between materials, devices, modules, systems, and end demand
- Market logic that separates engineering bottlenecks from valuation stories

## Default Workflow

1. Correct the hierarchy first.
   Distinguish clearly between industry, subsystem, product, component, material, process, and end market.

2. Build one canonical signal chain or physical chain.
   For example: host ASIC -> driver -> laser/modulator -> fiber -> detector -> TIA -> DSP -> switch/NIC.
   Use this chain as the backbone for the explanation.

3. Split same-level items in parallel.
   If the topic is optical chips, treat laser, modulator, detector, passive waveguide, thermal control, and electrical interface as sibling blocks unless the user explicitly wants another structure.

4. Explain the incumbent route before the emerging route.
   For each route, answer:
   - What problem does it solve?
   - What physical principle does it rely on?
   - What parts are integrated, and what parts remain external?
   - Where does it win?
   - Where does it break?

5. Trace the chain upward and downward.
   Upward: substrate, epitaxy, lithography, packaging, testing, key equipment, key materials.
   Downward: optical engine, module, switch/NIC port, cluster, application demand.

6. Separate technical truth from market interpretation.
   State what is an engineering fact, what is an industry inference, and what is a market call.

## Writing Rules

- Assume the reader starts near zero.
- Define every important noun before using abbreviations heavily.
- Prefer “A is part of B” and “A depends on B” sentences to keep relationships explicit.
- Avoid treating an entire sector as if one hot segment represents the whole sector.
- When a route depends on another route, say so directly.
  Example: silicon photonics does not eliminate InP; it often relocates InP into the external CW light source.
- Use comparison tables whenever three or more routes/components must be contrasted.

## Required Sections

When the user asks for a full analysis, include these sections unless they are clearly out of scope:

### 1. Position in the Larger Industry

Place the topic inside the bigger stack.
Example: optical communication -> optical modules -> optical chips -> laser/modulator/detector.

### 2. Definition and Core Concept

Define the object, its job, and the minimum signal path needed to understand it.

### 3. Internal Component Breakdown

Break the object into same-level functional blocks.
For each block, explain:
- Function
- Core physical principle
- Typical materials/platforms
- Key metrics
- Main bottlenecks

### 4. Industry Chain

Split into:
- Upstream materials and equipment
- Midstream chip/device/module manufacturing
- Downstream system integration and end demand

### 5. Core Technical Routes

Compare incumbent and new routes in parallel.
Always show:
- Physical principle
- Integration pattern
- Manufacturing reality
- System tradeoffs
- Commercial timing

### 6. Bottlenecks and Market Elasticity

Distinguish:
- What is hard to make
- What is hard to package
- What is hard to test
- What is supply-constrained
- What may see disproportionate demand growth

## Output Shape

Default to this structure:

1. Put the hierarchy right
2. What it is
3. How it works
4. What parts sit inside it
5. How the industry chain is organized
6. Incumbent route
7. Emerging route A
8. Emerging route B
9. How the routes relate
10. What is most likely to bottleneck or surge

## Source Discipline

- Prefer primary sources, company technical notes, standards groups, foundry/platform pages, and review papers.
- If a point is a market inference rather than a directly sourced fact, mark it as an inference.
- If a term may be ambiguous, normalize it before analysis.
  Example: if the user writes `lnp`, verify whether they likely mean `InP`.

## References

For reusable structure and section-level prompts, read:
- [industry-analysis-framework.md](references/industry-analysis-framework.md)
