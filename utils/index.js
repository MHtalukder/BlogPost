export const getFormattedDate = (dateString) => {
  return new Intl.DateTimeFormat("en-us", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(dateString));
};
