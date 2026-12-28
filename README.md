# permit-plot-plan-preflight

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-naive-one-permit-plot-plan-preflight-7b3fedb7/badge.svg)](https://www.tensorblock.co/mcp/servers/github-naive-one-permit-plot-plan-preflight-7b3fedb7)

Zero-dependency MIT CLI, Go library, and stdio MCP server for preflighting US & UK residential permit plot plans (site plans): exact PDF architectural scale math (`1"=20'`, `1"=10'`), ANSI Letter/Tabloid sheet fit, four-side setback compliance, residential lot coverage %, and AutoCAD R12 `.dxf` (`$INSUNITS=2`) layer validation.

Companion open-source utility for **[PlotPlanMaker](https://plotplanmaker.com/)** — browser-based permit plot plan drafting with 300 DPI vector Clean Permit CAD PDF, Aerial Overlay, PNG, and AutoCAD R12 DXF export.

## Quick Start

```bash
npm test
node bin/cli.mjs --lot-w 80 --lot-d 120 --scale 20 --sheet letter
```

Go library:

```bash
go get github.com/naive-one/permit-plot-plan-preflight@v0.1.1
```

## Interactive Permit & Measurement Workflows

- [Plot Plan Maker (Home)](https://plotplanmaker.com/)
- [Site Plan Generator](https://plotplanmaker.com/site-plan-generator)
- [Site Plan from Google Maps](https://plotplanmaker.com/site-plan-from-google-maps)
- [Free Online Deed Plotter (Metes & Bounds)](https://plotplanmaker.com/deed-plotter)
- [Fence Measurement Tool (Satellite Takeoff)](https://plotplanmaker.com/fence-measurement-tool)
- [Find Lot Size by Address](https://plotplanmaker.com/find-lot-size)
- [Property Area Calculator](https://plotplanmaker.com/property-area-calculator)
- [Lot Coverage & Impervious Surface Calculator](https://plotplanmaker.com/lot-coverage-calculator)
- [Fence Permit Plot Plan](https://plotplanmaker.com/fence-permit-plot-plan)
- [Deck Framing Plan](https://plotplanmaker.com/deck-framing-plan)
- [ADU & Pool Site Plan](https://plotplanmaker.com/adu-and-pool-site-plan)
- [UK Site Location Plan (1:1250)](https://plotplanmaker.com/uk-site-location-plan)

## Companion Documentation & Package Registries

- [Go Package Reference (pkg.go.dev)](https://pkg.go.dev/github.com/naive-one/permit-plot-plan-preflight@v0.1.1)
- [Go Package Security Overview (Socket.dev)](https://socket.dev/go/package/github.com/naive-one/permit-plot-plan-preflight)
- [Lot Coverage & Metes-and-Bounds Engineering Note (Mataroa)](https://plotplanmaker.mataroa.blog/blog/polygon-union-lot-coverage-metes-and-bounds-closure-math-and-ansi-120-permit-plot-plans/)
- [Permit Plot Plan Preflight Checklist (Telegraph)](https://telegra.ph/US-Residential-Permit-Plot-Plan-Preflight-Checklist-Scale-Setbacks--Lot-Coverage-12-25)
- [Full Engineering Documentation (Read the Docs)](https://permit-plot-plan-preflight.readthedocs.io/en/latest/)
- [Static Engineering Reference (GitHub Pages)](https://naive-one.github.io/permit-plot-plan-preflight/)
- [PlotPlanMaker Docs (GitBook)](https://plotplanmaker.gitbook.io/plotplanmaker-docs/)
- [ANSI Scale & Setbacks Technical Article (Blogger)](https://plotplanmaker.blogspot.com/2026/12/residential-permit-plot-plan-scale-math.html)
- [PDF Scale & Scanline Lot Coverage Post (DEV.to)](https://dev.to/jian_hu/exact-pdf-scale-math-1-in-20-ft-and-scanline-lot-coverage-in-browser-js-ofl)

## MCP Directory Listings

Browse tools, check quality scores, or inspect this server online via the [Glama MCP server listing](https://glama.ai/mcp/servers/naive-one/permit-plot-plan-preflight) and [MCPServers.org listing](https://mcpservers.org/servers/naive-one/permit-plot-plan-preflight).
