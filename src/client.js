// dsh-ui-patch: CLIENT half — a style-sheet overlay for the maid-atelier whale
// skin. All selectors are scoped under body[data-dsh-maid-atelier], so this
// patch is inert when the skin is not mounted, and the skin package itself is
// never modified.
//
// Bundle format (client-modules protocol): classic script registering a
// factory via window.__ModuleLoader__.load({ id, factory }); the factory
// receives `require` and returns the plugin's exports (name + apply).
// No JSX, no imports beyond the loader contract.

window.__ModuleLoader__.load({
  id: 'dsh-ui-patch',
  factory: (require) => {
    const OVERLAY_CSS = `
/* ============ dsh-ui-patch overlay ============ */

/* 1) Wider conversation column (hero + active phases), bounded so it never
   overlaps the floating whale characters. The official contract caps the
   column at 748px on the conversation root; re-declaring the width on the
   phase element (same element the skin already retargets) widens both the
   transcript and the composer card. !important is REQUIRED: the skin
   declares the same two variables on [data-phase='hero'] with identical
   specificity, and CSS cascade order decides — without !important the skin's
   740px cap wins and the input card never resizes. The upper bound reserves,
   per side, the left sidebar (--maid-sidebar-width, set by the skin) plus
   the character band (~190px: at scale 0.5 the tallest chat figure is
   ~300px high and ~170px wide, plus edge inset), so the column may span at
   most viewport - 2 x (sidebar + 190px). On narrow viewports the 680px
   floor wins and the figures tuck under the column edge (the skin's own
   <700px media query already shrinks them there). */
body[data-dsh-maid-atelier] [data-phase='hero'],
body[data-dsh-maid-atelier] [data-phase='active'] {
  --dsh-chat-content-width: max(680px, min(66vw, calc(100vw - 2 * (var(--maid-sidebar-width, 280px) + 190px)))) !important;
  --dsh-composer-card-max-width: calc(var(--dsh-chat-content-width) + 32px) !important;
}

/* 2) Right workbench (dsh-better-sidebar) chrome matches the left sidebar:
   gradient shell, lace border, tinted tab strip. The text tokens stay dark
   (the skin already rebinds them) so the light porcelain surface stays
   readable. */
body[data-dsh-maid-atelier] [data-dsh-better-sidebar] {
  background: linear-gradient(180deg, rgba(230, 237, 250, 0.97), rgba(222, 230, 246, 0.95));
  border-left: 1px solid rgba(71, 91, 145, 0.32);
  box-shadow: -1px 0 0 rgba(197, 164, 104, 0.35);
  color: #172347;
}
body[data-dsh-maid-atelier] [data-dsh-better-sidebar] [class*='tabBar'] {
  background: rgba(214, 223, 242, 0.75);
  border-bottom: 1px solid rgba(197, 164, 104, 0.5);
}
body[data-dsh-maid-atelier] [data-dsh-better-sidebar] [class*='tabBar'] :is(button, [role='tab']) {
  color: #334d7d;
}
body[data-dsh-maid-atelier][data-ds-dark-theme] [data-dsh-better-sidebar] {
  background: linear-gradient(180deg, rgba(10, 22, 54, 0.97), rgba(18, 31, 67, 0.96));
  border-left: 1px solid rgba(151, 169, 216, 0.32);
  box-shadow: -1px 0 0 rgba(211, 180, 119, 0.35);
  color: #e7ecf7;
}
body[data-dsh-maid-atelier][data-ds-dark-theme] [data-dsh-better-sidebar] [class*='tabBar'] {
  background: rgba(32, 49, 91, 0.8);
  border-bottom: 1px solid rgba(211, 180, 119, 0.5);
}
body[data-dsh-maid-atelier][data-ds-dark-theme] [data-dsh-better-sidebar] [class*='tabBar'] :is(button, [role='tab']) {
  color: #d5dff3;
}

/* 3) Whale characters: modestly larger than the original patch (0.5 vs 0.4)
   but still height-capped so the conversation column clears them — the
   width formula in 1 assumes this ~210px stage band. The skin positions the
   figures with the translate property, so applying transform: scale shrinks
   them in place without moving their anchor. The stage is a direct child of
   body — never inside [data-phase] — so the selectors target the stage
   hooks directly. */
body[data-dsh-maid-atelier] [data-skin-chrome='character-stage'] {
  pointer-events: none;
}
body[data-dsh-maid-atelier] [data-maid-character] {
  transform: scale(0.5) !important;
  transform-origin: bottom center;
}
body[data-dsh-maid-atelier]:not([data-maid-chat-active]) [data-maid-character] {
  height: clamp(300px, 46vh, 620px);
}
body[data-dsh-maid-atelier][data-maid-chat-active] [data-maid-character] {
  height: clamp(300px, 44vh, 600px);
}

/* 4) Light-theme contrast: gold decorative text turns dark brown so it stays
   readable on the porcelain surfaces. The composer (reply window) is not
   touched, and the left sidebar's deep-navy section headers keep their gold
   (dark-on-dark would be unreadable there). */
body[data-dsh-maid-atelier]:not([data-ds-dark-theme])
  [class*='sectionHeader']:not([data-pane='sidebar'] *):not([class*='sidebarCol'] *) {
  color: #815c18;
}
body[data-dsh-maid-atelier]:not([data-ds-dark-theme])
  [data-dsh-better-sidebar] :is([class*='sectionHeader'], [class*='sectionLabel']) {
  color: #815c18;
}

/* 5) Terminal surface: dsh-better-sidebar's xterm reads the BODY tokens at
   mount; the skin makes those transparent, so the xterm canvas is transparent
   and shows whatever surface sits behind it. Pin the terminal shell AND its
   canvas backdrop to the porcelain (light) / navy (dark) surface so the
   terminal is always readable in both schemes. Pure CSS: never toggle theme
   attributes here — an earlier JS re-theme flip caused UI-wide flicker and
   left the page stuck in the dark theme. */
body[data-dsh-maid-atelier]:not([data-ds-dark-theme]) [data-dsh-better-sidebar] [class*='terminalWrap'],
body[data-dsh-maid-atelier]:not([data-ds-dark-theme]) [data-dsh-better-sidebar] [class*='terminal'] :is(.xterm, .xterm-screen, .xterm-viewport) {
  background: #f4f7fd;
}
body[data-dsh-maid-atelier][data-ds-dark-theme] [data-dsh-better-sidebar] [class*='terminalWrap'],
body[data-dsh-maid-atelier][data-ds-dark-theme] [data-dsh-better-sidebar] [class*='terminal'] :is(.xterm, .xterm-screen, .xterm-viewport) {
  background: #0a1638;
}

/* 6) Assistant reply text matches the reasoning block width AND the
   composer's left edge. The skin caps reply markdown at 680px while the
   think body fills the whole column, so a widened conversation column makes
   replies look much narrower than their reasoning. Also, the official
   contract gives the input card a 16px clearance per side beyond the chat
   column, so a reply card that hugs the column starts 16px right of the
   composer; shifting it left by that clearance aligns both left edges.
   !important is REQUIRED here too: the skin's identical-specificity
   max-width: min(680px, 96%) rule would otherwise win by cascade order. */
body[data-dsh-maid-atelier]
  [data-chat-flow-kind='assistant-step'] > * > * > * > div[class*='markdown'] {
  width: auto !important;
  max-width: min(var(--dsh-chat-content-width), 100%) !important;
  margin-left: -16px !important;
}

/* 7) Conversation header (对话/轨迹/记忆 tab strip) gets its own solid navy
   band. The skin relies on the fixed top-trim layer to back this header,
   but that layer's height (--maid-titlebar-height + 76px) can drift from
   the real header box, leaving the transparent header over the palace art.
   Paint the header itself so the tab strip always sits on a solid surface,
   independent of trim alignment. */
body[data-dsh-maid-atelier] :is([data-pane='conversation'], [class*='centerCol']) header[class*='header'] {
  background: linear-gradient(180deg, rgba(10, 22, 54, 0.98), rgba(15, 31, 72, 0.97)) !important;
}
body[data-dsh-maid-atelier] :is([data-pane='conversation'], [class*='centerCol']) header[class*='header'] :is([class*='tabs'], [class*='titleRow']) {
  background: transparent !important;
}
`

    const name = 'ui-patch'

    const apply = (ctx) => {
      const style = document.createElement('style')
      style.dataset.plugin = 'dsh-ui-patch'
      style.textContent = OVERLAY_CSS
      document.head.append(style)
      if (typeof ctx.effect === 'function') {
        ctx.effect(() => () => { style.remove() })
      }
    }

    return { name, apply }
  },
})
