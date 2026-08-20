export const formatDateKey = (dateInput) => {
  if (!dateInput) return "";
  const d = new Date(dateInput);
  if (isNaN(d.getTime())) return "";

  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
};

export const getTodayIsoDateKey = () => {
  return new Date().toISOString().split("T")[0];
};

export const formatDatetimeLocal = (dateObj) => {
  if (!dateObj) return "";
  const date = new Date(dateObj);
  const tzoffset = date.getTimezoneOffset() * 60000;
  return new Date(date.getTime() - tzoffset).toISOString().slice(0, 16);
};
