
import jsPDF from "jspdf";
import type { NoiseAnalysis } from "./api";

export const downloadPDFReport = (
    imageName: string,
    analysis: NoiseAnalysis
) => {
    const pdf = new jsPDF();

    pdf.setFontSize(20);
    pdf.text("NoiseGuard AI", 20, 20);

    pdf.setFontSize(14);
    pdf.text("Image Noise Analysis Report", 20, 32);

    pdf.setFontSize(11);
    pdf.text(`Image Name: ${imageName}`, 20, 48);
    pdf.text(`Generated: ${new Date().toLocaleString()}`, 20, 58);

    pdf.setFontSize(13);
    pdf.text("Analysis Metrics", 20, 78);

    const metrics = [
        ["Noise Mean", analysis.noise_mean],
        ["Noise Standard Deviation", analysis.noise_std],
        ["Noise Variance", analysis.noise_variance],
        ["Sharpness", analysis.sharpness],
        ["High Frequency", analysis.high_frequency],
    ];

    let y = 92;

    metrics.forEach(([label, value]) => {
        pdf.text(String(label), 25, y);
        pdf.text(String(value), 145, y);
        y += 12;
    });

    pdf.setFontSize(9);
    pdf.text(
        "Note: Noise metrics are forensic analysis aids and do not prove image manipulation.",
        20,
        165,
        { maxWidth: 170 }
    );

    pdf.save("noise-analysis-report.pdf");
};
