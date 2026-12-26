// Package preflight validates US and UK residential permit plot plan (site plan)
// engineering scale math, ANSI Letter/Tabloid sheet fit, four-side setback checks,
// and residential lot coverage / impervious surface percentages.
//
// Companion open-source library for PlotPlanMaker (https://plotplanmaker.com/),
// alongside free browser tools for metes-and-bounds deed plotting
// (https://plotplanmaker.com/deed-plotter), satellite fence measurement
// (https://plotplanmaker.com/fence-measurement-tool), and parcel lookup
// (https://plotplanmaker.com/find-lot-size).
package preflight

import "math"

// PaperSpec describes usable drawing viewport dimensions in PDF points (72 pt = 1 in).
type PaperSpec struct {
	Name      string
	WidthPt   float64
	HeightPt  float64
	UsableWPt float64
	UsableHPt float64
}

// StandardPapers maps ANSI Letter, ANSI Tabloid, and ISO A4 landscape specs.
var StandardPapers = map[string]PaperSpec{
	"letter":  {Name: "ANSI Letter (8.5x11 in)", WidthPt: 792, HeightPt: 612, UsableWPt: 548, UsableHPt: 532},
	"tabloid": {Name: "ANSI Tabloid (11x17 in)", WidthPt: 1224, HeightPt: 792, UsableWPt: 948, UsableHPt: 712},
	"a4":      {Name: "ISO A4 (297x210 mm)", WidthPt: 841.89, HeightPt: 595.28, UsableWPt: 597.89, UsableHPt: 515.28},
}

// EngineeringScales lists standard US imperial engineering plot plan scales (1" = N').
var EngineeringScales = []int{10, 20, 30, 40, 50}

// PointsPerFoot returns exact PDF points per ground foot for a 1" = scaleFtPerIn' engineering scale.
func PointsPerFoot(scaleFtPerIn float64) float64 {
	if scaleFtPerIn <= 0 {
		return 0
	}
	return 72.0 / scaleFtPerIn
}

// RecommendScale returns the tightest standard imperial scale that fits lotWidthFt x lotDepthFt
// inside the chosen paper viewport with annotation margin.
func RecommendScale(lotWidthFt, lotDepthFt float64, paperKey string) (int, bool) {
	spec, ok := StandardPapers[paperKey]
	if !ok {
		spec = StandardPapers["letter"]
	}
	usableW := spec.UsableWPt * 0.82
	usableH := spec.UsableHPt * 0.82
	for _, s := range EngineeringScales {
		ppf := PointsPerFoot(float64(s))
		if lotWidthFt*ppf <= usableW && lotDepthFt*ppf <= usableH {
			return s, true
		}
	}
	return EngineeringScales[len(EngineeringScales)-1], false
}

// CoverageReport summarizes residential building coverage and impervious surface zoning checks.
type CoverageReport struct {
	LotAreaSqFt             float64
	BuildingCoveragePct     float64
	ImperviousCoveragePct   float64
	BuildingRemainingSqFt   float64
	ImperviousRemainingSqFt float64
	BuildingPass            bool
	ImperviousPass          bool
}

// CheckLotCoverage evaluates building footprint and total impervious surface percentages
// against municipal zoning caps (for example 35% building and 45% impervious).
func CheckLotCoverage(lotAreaSqFt, buildingSqFt, imperviousSqFt, buildingCapPct, imperviousCapPct float64) CoverageReport {
	if lotAreaSqFt <= 0 {
		return CoverageReport{}
	}
	bPct := math.Round((buildingSqFt/lotAreaSqFt)*10000) / 100
	iPct := math.Round((imperviousSqFt/lotAreaSqFt)*10000) / 100
	bMax := (buildingCapPct / 100.0) * lotAreaSqFt
	iMax := (imperviousCapPct / 100.0) * lotAreaSqFt
	return CoverageReport{
		LotAreaSqFt:             lotAreaSqFt,
		BuildingCoveragePct:     bPct,
		ImperviousCoveragePct:   iPct,
		BuildingRemainingSqFt:   math.Round((bMax-buildingSqFt)*100) / 100,
		ImperviousRemainingSqFt: math.Round((iMax-imperviousSqFt)*100) / 100,
		BuildingPass:            bPct <= buildingCapPct+0.001,
		ImperviousPass:          iPct <= imperviousCapPct+0.001,
	}
}
