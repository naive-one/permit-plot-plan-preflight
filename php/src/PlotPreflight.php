<?php

declare(strict_types=1);

namespace PlotPlanMaker\Preflight;

/**
 * Pure-PHP residential permit plot plan scale math and lot coverage validator.
 * Companion library for PlotPlanMaker (https://plotplanmaker.com/).
 */
final class PlotPreflight
{
    public static function pointsPerFoot(float $scaleFtPerIn): float
    {
        return $scaleFtPerIn > 0.0 ? 72.0 / $scaleFtPerIn : 0.0;
    }

    /**
     * @return array{buildingCoveragePct: float, imperviousCoveragePct: float, buildingRemainingSqFt: float, imperviousRemainingSqFt: float, buildingPass: bool, imperviousPass: bool}
     */
    public static function checkLotCoverage(
        float $lotAreaSqFt,
        float $buildingSqFt,
        float $imperviousSqFt,
        float $buildingCapPct = 35.0,
        float $imperviousCapPct = 45.0
    ): array {
        if ($lotAreaSqFt <= 0.0) {
            return [
                'buildingCoveragePct' => 0.0,
                'imperviousCoveragePct' => 0.0,
                'buildingRemainingSqFt' => 0.0,
                'imperviousRemainingSqFt' => 0.0,
                'buildingPass' => true,
                'imperviousPass' => true,
            ];
        }
        $bPct = round(($buildingSqFt / $lotAreaSqFt) * 100.0, 2);
        $iPct = round(($imperviousSqFt / $lotAreaSqFt) * 100.0, 2);
        $bMax = ($buildingCapPct / 100.0) * $lotAreaSqFt;
        $iMax = ($imperviousCapPct / 100.0) * $lotAreaSqFt;
        return [
            'buildingCoveragePct' => $bPct,
            'imperviousCoveragePct' => $iPct,
            'buildingRemainingSqFt' => round($bMax - $buildingSqFt, 2),
            'imperviousRemainingSqFt' => round($iMax - $imperviousSqFt, 2),
            'buildingPass' => $bPct <= $buildingCapPct + 0.001,
            'imperviousPass' => $iPct <= $imperviousCapPct + 0.001,
        ];
    }
}
