import html2canvas from "html2canvas";
import jsPDF from "jspdf";

export async function generateItineraryPdf(
  elementId,
  fileBaseName = "Itinerary"
) {
  const el = document.getElementById(elementId);
  if (!el) throw new Error(`Element #${elementId} not found`);

  // Capture the entire element
  const canvas = await html2canvas(el, {
    scale: 2,
    useCORS: true,
    allowTaint: true,
    logging: false,
    backgroundColor: "#ffffff",
  });

  const pdf = new jsPDF("p", "pt", "a4");
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const margin = 20;

  const contentWidth = pageWidth - margin * 2;
  const contentHeight = (canvas.height * contentWidth) / canvas.width;

  let remainingHeight = contentHeight;
  let sourceY = 0;

  while (remainingHeight > 0) {
    const pageCanvas = document.createElement("canvas");
    const ctx = pageCanvas.getContext("2d");

    // Calculate the height for this page slice
    const pageHeightPx =
      (canvas.height * (pageHeight - margin * 2)) / contentHeight;

    pageCanvas.width = canvas.width;
    pageCanvas.height = pageHeightPx;

    // Draw only the current slice
    ctx.drawImage(
      canvas,
      0,
      sourceY,
      canvas.width,
      pageHeightPx,
      0,
      0,
      canvas.width,
      pageHeightPx
    );

    const imgData = pageCanvas.toDataURL("image/png");
    const imgHeight = (pageHeightPx * contentWidth) / canvas.width;

    pdf.addImage(
      imgData,
      "PNG",
      margin,
      margin,
      contentWidth,
      imgHeight,
      undefined,
      "FAST"
    );

    remainingHeight -= pageHeight - 2 * margin;
    sourceY += pageHeightPx;

    if (remainingHeight > 0) {
      pdf.addPage();
    }
  }

  pdf.save(`${fileBaseName}.pdf`);
}
