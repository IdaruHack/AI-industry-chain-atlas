# Industry Analysis Framework

## A. Hierarchy Correction Template

Use this when the user's outline mixes different levels:

- Industry:
  The broad economic/technical domain.
- Segment:
  A major branch inside the industry.
- Product:
  A sellable system or subsystem.
- Component:
  A functional part inside the product.
- Material / Platform:
  The substrate or material system enabling the component.
- Process / Equipment:
  The way the component gets made.
- End demand:
  The downstream use case that pulls volume.

Example:

- Optical communication = industry
- Optical module = product segment
- Optical chip = component layer within the module BOM
- EML / silicon photonics / TFLN = technical route or platform for part of the optical chip stack
- InP = material / platform

## B. Route Comparison Template

For each route, answer in the same order:

1. Definition
2. Physical principle
3. What is integrated on-chip
4. What still sits off-chip
5. Strengths
6. Weaknesses
7. Best-fit applications
8. Manufacturing bottlenecks
9. Packaging/testing bottlenecks
10. Market implication

## C. Component Card Template

For each component:

- Name
- Role in signal chain
- Core physics
- Typical material/platform
- Key metrics
- Failure modes
- Who supplies it
- What upstream it depends on
- What downstream it constrains

## D. Market Interpretation Guardrails

Keep these distinctions explicit:

- Engineering fact:
  Example: silicon does not natively provide an efficient communication-wavelength laser.
- Industry consequence:
  Example: many silicon photonics transmitters still depend on external InP CW lasers.
- Market implication:
  Example: if silicon photonics adoption rises, CW laser demand may rise rather than disappear.

## E. Optical Chip Specific Skeleton

Use this order for optical-chip topics:

1. Optical communication stack placement
2. Optical module signal path
3. Optical chip definition
4. Internal blocks:
   laser / light source
   modulator
   detector
   passive waveguide
   thermal tuning
   electrical interface
5. Upstream materials:
   InP / GaAs / SOI / LNOI / Ge / SiN
6. Incumbent route:
   EML / DFB / EAM
7. Emerging route A:
   silicon photonics
8. Emerging route B:
   thin-film lithium niobate
9. Route relationships:
   complement, substitution, hybrid integration
10. Packaging and test
11. Bottlenecks and likely demand spikes

## F. Good Sentences to Reuse

- “X is not the whole industry; it is one layer inside Y.”
- “The key distinction is not only performance, but where the integration boundary sits.”
- “This route does not remove the previous layer; it often relocates it.”
- “What matters commercially is not whether the physics works in a lab, but whether yield, packaging, and reliability work at volume.”
- “The most valuable segment is often the one that remains unavoidable after the architecture changes.”
