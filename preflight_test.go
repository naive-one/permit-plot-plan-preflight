package preflight

import (
	"math"
	"testing"
)

func TestPointsPerFoot(t *testing.T) {
	got := PointsPerFoot(20) * 100
	if math.Abs(got-360.0) > 1e-6 {
		t.Fatalf("expected 360.0 pt for 100 ft at 1\"=20', got %f", got)
	}
}

func TestCheckLotCoverage(t *testing.T) {
	rep := CheckLotCoverage(8400, 2916, 3520, 35, 45)
	if !rep.BuildingPass || !rep.ImperviousPass {
		t.Fatalf("expected coverage pass, got %+v", rep)
	}
	if math.Abs(rep.BuildingRemainingSqFt-24) > 0.1 {
		t.Fatalf("expected 24 sq ft remaining, got %f", rep.BuildingRemainingSqFt)
	}
}
