import type { NoiseAnalysis } from "./api";

export const downloadAnalysisReport = (
    imageName: string,
    analysis: NoiseAnalysis
) => {
    const rows = [
        ["Metric", "Value"],
        ["Image Name", imageName],
        ["Noise Mean", analysis.noise_mean],
        ["Noise Standard Deviation", analysis.noise_std],
        ["Noise Variance", analysis.noise_variance],
        ["Sharpness", analysis.sharpness],
        ["High Frequency", analysis.high_frequency],
    ];

    const csvContent = rows
        .map((row) => row.join(","))
        .join("\n");

    const blob = new Blob([csvContent], {
        type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "noise-analysis-report.csv";
    link.click();

    URL.revokeObjectURL(url);
};