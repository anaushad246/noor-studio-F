export const convertToHijri = (dateObj, offset = 0) => {
  try {
    const adjustedDate = new Date(dateObj);
    if (typeof offset === "number" && !isNaN(offset)) {
      adjustedDate.setDate(adjustedDate.getDate() + offset);
    }

    const formatter = new Intl.DateTimeFormat("en-US-u-ca-islamic-umalqura", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

    const formattedParts = formatter.formatToParts(adjustedDate);
    const day = formattedParts.find((p) => p.type === "day")?.value || "";
    const month = formattedParts.find((p) => p.type === "month")?.value || "";
    const year = formattedParts.find((p) => p.type === "year")?.value || "";
    return { day, month, monthName: month, year, fullString: `${day} ${month}` };
  } catch (err) {
    return { day: "", month: "", monthName: "", year: "", fullString: "" };
  }
};
