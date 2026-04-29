window.CentroBeleza = window.CentroBeleza || {};

window.CentroBeleza.setupCurrentYear = function setupCurrentYear() {
  const year = document.getElementById("currentYear");
  if (year) {
    year.textContent = new Date().getFullYear();
  }
};
