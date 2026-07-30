import { jsPDF } from "jspdf";
import { GeneratedItinerary } from "../types";

export function exportItineraryToPDF(itinerary: GeneratedItinerary) {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const primaryColor = "#f43f5e";
  const darkColor = "#0f172a";

  // Header Banner
  doc.setFillColor(15, 23, 42); // slate-900
  doc.rect(0, 0, 210, 35, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.text(`WANDERLUST AI TRIP ITINERARY`, 15, 18);

  doc.setFontSize(11);
  doc.setTextColor(244, 63, 94);
  doc.text(`${itinerary.destination.toUpperCase()} • ${itinerary.days || 4} DAYS`, 15, 26);

  let y = 45;

  // Overview Box
  doc.setFontSize(14);
  doc.setTextColor(15, 23, 42);
  doc.text(`TRIP OVERVIEW`, 15, y);
  y += 6;

  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(51, 65, 85);
  const splitTagline = doc.splitTextToSize(itinerary.tagline, 180);
  doc.text(splitTagline, 15, y);
  y += splitTagline.length * 5 + 4;

  const splitSummary = doc.splitTextToSize(itinerary.summary, 180);
  doc.text(splitSummary, 15, y);
  y += splitSummary.length * 5 + 8;

  // Estimated Costs Table Header
  doc.setFillColor(241, 245, 249);
  doc.rect(15, y, 180, 8, "F");
  doc.setFont("helvetica", "bold");
  doc.setTextColor(15, 23, 42);
  doc.text("ESTIMATED BUDGET BREAKDOWN", 18, y + 5.5);
  y += 12;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.text(`Flights / Transit: ${itinerary.estimatedCosts.currency} ${itinerary.estimatedCosts.flightsOrTransit}`, 20, y);
  doc.text(`Accommodation: ${itinerary.estimatedCosts.currency} ${itinerary.estimatedCosts.accommodation}`, 110, y);
  y += 6;
  doc.text(`Food & Dining: ${itinerary.estimatedCosts.currency} ${itinerary.estimatedCosts.foodAndDining}`, 20, y);
  doc.text(`Activities & Tours: ${itinerary.estimatedCosts.currency} ${itinerary.estimatedCosts.activitiesAndTours}`, 110, y);
  y += 6;
  doc.setFont("helvetica", "bold");
  doc.text(`Total Estimated Cost: ${itinerary.estimatedCosts.currency} ${itinerary.estimatedCosts.total}`, 20, y);
  y += 12;

  // Daily Schedule
  doc.setFontSize(13);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(15, 23, 42);
  doc.text("DAY-BY-DAY SCHEDULE", 15, y);
  y += 8;

  itinerary.dailyItinerary.forEach((dayItem) => {
    if (y > 260) {
      doc.addPage();
      y = 20;
    }

    doc.setFillColor(244, 63, 94);
    doc.rect(15, y, 180, 7, "F");
    doc.setFontSize(10);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(255, 255, 255);
    doc.text(`DAY ${dayItem.day}: ${dayItem.title.toUpperCase()}`, 18, y + 5);
    y += 11;

    // Morning
    doc.setFont("helvetica", "bold");
    doc.setTextColor(15, 23, 42);
    doc.text(`Morning (${dayItem.morning.time}): ${dayItem.morning.title}`, 20, y);
    y += 5;
    doc.setFont("helvetica", "normal");
    doc.setTextColor(71, 85, 105);
    const mDesc = doc.splitTextToSize(dayItem.morning.description, 170);
    doc.text(mDesc, 20, y);
    y += mDesc.length * 4 + 4;

    // Afternoon
    if (y > 260) { doc.addPage(); y = 20; }
    doc.setFont("helvetica", "bold");
    doc.setTextColor(15, 23, 42);
    doc.text(`Afternoon (${dayItem.afternoon.time}): ${dayItem.afternoon.title}`, 20, y);
    y += 5;
    doc.setFont("helvetica", "normal");
    doc.setTextColor(71, 85, 105);
    const aDesc = doc.splitTextToSize(dayItem.afternoon.description, 170);
    doc.text(aDesc, 20, y);
    y += aDesc.length * 4 + 4;

    // Evening
    if (y > 260) { doc.addPage(); y = 20; }
    doc.setFont("helvetica", "bold");
    doc.setTextColor(15, 23, 42);
    doc.text(`Evening (${dayItem.evening.time}): ${dayItem.evening.title}`, 20, y);
    y += 5;
    doc.setFont("helvetica", "normal");
    doc.setTextColor(71, 85, 105);
    const eDesc = doc.splitTextToSize(dayItem.evening.description, 170);
    doc.text(eDesc, 20, y);
    y += eDesc.length * 4 + 8;
  });

  // Footer branding
  const pageCount = (doc as any).internal.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(148, 163, 184);
    doc.text(`Wanderlust AI Trip Planner • Generated for ${itinerary.destination}`, 15, 287);
    doc.text(`Page ${i} of ${pageCount}`, 180, 287);
  }

  doc.save(`${itinerary.destination.replaceAll(" ", "_")}_AI_Itinerary.pdf`);
}
