# permit-plot-plan-preflight

Zero-dependency MIT CLI and stdio MCP server for preflighting US & UK residential permit plot plans (site plans): exact PDF architectural scale math (`1"=20'`, `1"=10'`), ANSI Letter/Tabloid sheet fit, four-side setback compliance, and AutoCAD R12 `.dxf` (`$INSUNITS=2`) layer validation.

Companion open-source utility for **[PlotPlanMaker](https://plotplanmaker.com/)** — browser-based permit plot plan drafting with 300 DPI vector Clean Permit CAD PDF, Aerial Overlay, PNG, and AutoCAD R12 DXF export.

## Quick Start

```bash
npm test
node bin/cli.mjs --lot-w 80 --lot-d 120 --scale 20 --sheet letter
```

## Interactive Permit Workflows

- [Plot Plan Maker (Home)](https://plotplanmaker.com/)
- [Site Plan Generator](https://plotplanmaker.com/site-plan-generator)
- [Site Plan from Google Maps](https://plotplanmaker.com/site-plan-from-google-maps)
- [Fence Permit Plot Plan](https://plotplanmaker.com/fence-permit-plot-plan)
- [Deck Framing Plan](https://plotplanmaker.com/deck-framing-plan)
- [UK Site Location Plan (1:1250)](https://plotplanmaker.com/uk-site-location-plan)

## Companion Documentation & Reference Guides

- [Permit Plot Plan Preflight Checklist (Telegraph)](https://telegra.ph/US-Residential-Permit-Plot-Plan-Preflight-Checklist-Scale-Setbacks--Lot-Coverage-12-25)
- [Full Engineering Documentation (Read the Docs)](https://permit-plot-plan-preflight.readthedocs.io/en/latest/)
- [Static Engineering Reference (GitHub Pages)](https://naive-one.github.io/permit-plot-plan-preflight/)
- [PlotPlanMaker Docs (GitBook)](https://plotplanmaker.gitbook.io/plotplanmaker-docs/)
- [ANSI Scale & Setbacks Technical Article (Blogger)](https://plotplanmaker.blogspot.com/2026/12/residential-permit-plot-plan-scale-math.html)
- [PDF Scale & Scanline Lot Coverage Post (DEV.to)](https://dev.to/jian_hu/exact-pdf-scale-math-1-in-20-ft-and-scanline-lot-coverage-in-browser-js-ofl)

- **Glama MCP Directory**: https://glama.ai/mcp/servers/naive-one/permit-plot-plan-preflight
- **MCPServers.org Listing**: https://mcpservers.org/servers/naive-one/permit-plot-plan-preflight
