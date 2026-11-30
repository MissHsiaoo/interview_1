# CoWork UI refinement

Based on [unslop](https://github.com/heydamir/unslop/blob/main/skills/unslop/SKILL.md) by Damir Sokolovsky ([@heydamir](https://x.com/heydamir)), CC BY 4.0. The workflow is adapted to the user's existing design constraints.

## Direction

- Product: Explain how personal memory supports a CoWork agent's task responses and emotional support, for an audience reviewing the author's engineering and research work.
- Character: Precise, restrained, accountable.
- World: White frosted work surfaces, documents and evidence-linked workflow nodes.
- Moments: The actual conversation and its draft; original-color research figures in project windows.
- Signature: Two source rails, application facts in blue and conversational memory in red, carried from evidence to output.

## Audit before editing

Mode: targeted polish. Preserve the established palette, layout, story, four independent nodes and interactive research presentations.

- Hero, section header, node headers and project windows use repeated uppercase English labels with tracking; some are only 10 px.
- Small labels and captions use many nearly identical greys; low-contrast 10–11 px metadata competes with body text.
- Node controls measure 30 px high; other controls have unrelated sizes and corner radii.
- Sibling surfaces use inconsistent padding, gaps, font weights and icon sizes.
- Each node title has a heavy black icon tile; numbered badges imply a linear four-step execution even though response modes branch.
- Input labels run inline at uneven positions instead of sharing a column.
- Grid, grain, a red quote-corner tab and multiple inset highlights add decoration around an already detailed diagram.
- Nested output, project-link and control borders have nearly equal emphasis.
- The chat footer repeats the demo status and has an inviting placeholder despite being a read-only demonstration.
- Figure-window labels and project captions are undersized; source figures must retain original colors.
- The terminal stylesheet contains repeated definitions left over from prior design passes.

## Constraints retained

The user's explicit preferences take precedence over generic defaults: keep visible white glass and floating depth; preserve the central chat and four surrounding flow nodes; keep meaningful flow motion, two semantic source colors, the existing geometric brand, complete sample conversations, image zoom and card flips. Huawei remains qualitative without quantitative project results. Research media is not recolored. No generated hero illustration, new feature, or fabricated result is needed.

The user asked to apply the skill and the visual direction was already specified; this pass proceeds within that authorization rather than introducing a new design approval stage.

## Passes

1. Spacing: align paddings, gaps and controls to a four-pixel rhythm; keep adequate room for full Chinese text.
2. Color: consolidate primary, secondary and muted text; soften repeated borders while preserving glass depth and semantic source colors.
3. Icons: keep the existing line-icon vocabulary, normalize sizes and strokes, and remove repeated black title tiles.
4. Copy: replace decorative uppercase labels with useful sentence-case or Chinese descriptions; make read-only demo status explicit; retain user dialogue and research claims.
5. Type: raise small text, use a compact size scale, remove excessive tracking and use regular/medium weights.
6. Layout: keep the chat and four-node composition, align input labels, and remove misleading sequential badges.
7. Details: unify button radii and hit areas; clarify selected perspective and chapter states; preserve visible keyboard focus.
8. Visuals: remove background grid, artificial grain and the decorative quote tab; retain the product diagram, subtle frosted panels and original research imagery.
9. Motion: keep explanatory routes and card flips; use a shared easing and named transitions; remove staggered message entrances and large lateral movement when hiding the memory layer.

No image-generation prompt was used. The existing live product illustration and original paper figures carry the visual content.

## Verification

- Inspected the existing interface before editing, then compared the main page and a research window after the passes.
- Checked layouts at 320, 390, 760, 761, 853, 1099, 1100, 1200 and 1440 px. Increased tablet track height for larger type and corrected a mobile relative-position offset discovered during visual review; all node tops, footer joins and text bounds now align.
- Checked both conversation modes, card perspectives, project navigation, all twelve chapters and twenty-two images, figure zoom, Escape, and mobile project navigation.
- Confirmed original-color image rendering and the absence of quantitative text in the Huawei project.
- JavaScript syntax and whitespace checks passed. Browser inspection reported no runtime errors.

The generic recommendations to remove glass, replace equal cards or limit the diagram to one color were intentionally adapted to the user's explicit requirements. The visual identity is refined, not replaced.

## Full visual rework · November 2026

The second review found that the neutral palette alone had left the page looking like an administrative form: repeated horizontal rules, equally weighted labels, multiple footer bands per node, a tall conversation and an empty overhead wiring loop.

- Product: An interactive research presentation of a collaborative agent's memory pipeline.
- Character: Exact, composed, tangible.
- World: A white work surface, translucent layers, documents and structured records.
- Moments: The floating conversation window and the original research figures.
- Signature: Separate application and conversational memory rails, routed through reserved channels.

The user authorized a visual redesign after the earlier polish. The established white material, two semantic colors, central conversation, four surrounding nodes, full conversations, project introductions and quantitative exclusions remain constraints. The product diagram itself provides the main visual; no stock illustration or decorative generated asset is added.

The redesign uses a stronger display heading, a compact scenario document, one shared workflow surface, larger node titles, reduced internal borders, structured memory lists, a tighter conversation layout with adjacent avatars, and clearer routing lanes. Card flips, keyboard controls, original-color research figures and image zoom are retained. Responsive layouts keep the full content at readable sizes.

Verified the redesigned page at desktop, tablet and phone widths, including 320 px. Checked both conversations, front/back node states, all project chapters and figures, image zoom, Escape, and the conversation-only view. Sources wrap fully; body and card content remain within their bounds.

## Perspective-led presentation

The user clarified the purpose: the central conversation is permanently the user perspective. Each of the four surrounding modules compares application engineering (without changing model weights) with model research and training. This supersedes the older neutral overview plus small inspection controls.

- Shared node titles, geometry and flow paths stay fixed while their content flips. Both views have explicit selected states; a global selector changes all four, and local controls allow mixed comparisons.
- Engineering faces show the execution contract and a concrete unanswered capability question. Clicking that question flips to the research face. Research faces state the gap, the method or training intervention, and its consequence for the unchanged example dialogue.
- AlpsBench is presented as extraction data and evaluation; RootMem / IMLogic as retrieval methods and evaluation; Xiaoyi as memory-use post-training; PereGRM as personalized empathy reward modeling. The page does not imply that every research method changes base-model weights.
- Desktop presentation uses a compact canvas fitted to the available viewport, with a fullscreen control. The original complete conversations and research images remain intact; research dialogs render outside the fitted canvas at normal reading size. Small screens retain a reading layout.

Verification: tested both complete conversations and both card perspectives at eleven viewport sizes, including 1470 × 800 and 1470 × 864 for the user's primary screen. Desktop document bounds stay within the viewport; card content remains visible. Checked independent and global switching, mixed state, unchanged conversation content and geometry, focus transfer, Escape, fullscreen, evidence dialogs, all research chapters and original figure loading. Fixed the smallest phone layout to prevent research text overlapping its project link. JavaScript and diff checks pass with no browser runtime errors.

## User / developer focus motion

Added explicit user and developer focus controls above the existing four-node perspective controls. The selected layer lifts with a restrained transform and shadow; the other layer blurs, recedes, and becomes inert. The dialogue and engineering/research selections persist. Flow particles pause while the user surface is in focus, and reduced-motion preferences skip animated transitions. Research overlays remain unscaled.

Replaced the two opposing return elbows between the task node and conversation with two horizontal lanes at shared-height ports, separated by a constant gap. Connections track the actual transformed card bounds during the focus transition, including a final geometry refresh after a suspended animation frame.

Verified real motion at an intermediate frame, both focus states, inactive-layer interaction, retained dialogue and card state, paper figure loading, parallel paths and attached ports, desktop one-screen bounds, mobile widths, and reduced motion. Browser checks and JavaScript checks passed.

## Developer memory store

The developer focus now exposes a compact current-conversation signal and a floating memory store over the blurred conversation. The store uses the existing white material, stacked edges and restrained depth. Records keep their application or conversational provenance, subject, scope and timing; clicking a record opens the existing evidence explanation. The user focus hides the developer overlay visually and from assistive technology and makes it inert.

Replaced the extraction-to-retrieval bypass with explicit extraction-to-store and store-to-retrieval lanes. The current dialogue feeds extraction; retrieval branches into task response or personalized empathy. The old response-to-conversation return connectors are removed. Scene controls on the developer layer synchronize the original conversation, memory examples and active flow branch without changing independent card perspectives. The diagram and particle sequence follow the same graph at every breakpoint.

Verified the reveal at an intermediate animation frame, hidden/inert behavior, graph edges and endpoint attachment, record evidence, both scenarios, independent/global card switching, a research dialog and original figure loading. Checked desktop one-screen bounds at 1470 × 800, 1470 × 956, 1366 × 700 and 1000 × 680, plus tablet and phone layouts down to 320 px. Reduced-motion behavior, JavaScript syntax and whitespace checks pass; the browser reported no runtime errors.
