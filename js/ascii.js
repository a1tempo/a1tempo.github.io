// Shared pieces for both pages: project dates and the outlined section boxes.
window.ASCII = (function () {
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  // "2026-01" becomes "Jan 2026". Anything else is shown as written.
  function monthYear(value) {
    const match = /^(\d{4})-(\d{2})$/.exec(value);
    const month = match && MONTHS[Number(match[2]) - 1];
    return month ? month + " " + match[1] : value;
  }

  // A project's dates for display, or null if it has no start date.
  function projectDates(project) {
    if (!project.start) return null;
    return { start: monthYear(project.start), end: project.end ? monthYear(project.end) : "Present" };
  }

  // A section with a solid outline and its title set into the top edge.
  function box(title, ...children) {
    const root = document.createElement("section");
    root.className = "abox";
    const name = document.createElement("h2");
    name.className = "abox-title";
    name.textContent = title;
    const body = document.createElement("div");
    body.className = "abox-body";
    body.append(...children);
    root.append(name, body);
    return root;
  }

  return { projectDates, box };
})();
