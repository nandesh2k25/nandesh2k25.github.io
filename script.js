// Email is assembled here so it does not appear as plain text in the HTML.
(function () {
  var address = ["nandesh.2k23", "gmail.com"].join("@");
  document.querySelectorAll("[data-email]").forEach(function (el) {
    el.href = "mailto:" + address;
    if (el.hasAttribute("data-email-text")) el.textContent = address;
  });

  // Show a neutral placeholder when an image has not been added yet.
  document.querySelectorAll(".shot img, .avatar img").forEach(function (img) {
    function markMissing() {
      img.parentElement.classList.add("missing");
      img.remove();
    }
    if (img.complete && img.naturalWidth === 0) markMissing();
    else img.addEventListener("error", markMissing);
  });

  // Show the CV button only once the PDF exists.
  var cv = document.getElementById("cv-link");
  if (cv) {
    fetch(cv.getAttribute("href"), { method: "HEAD" })
      .then(function (r) { if (r.ok) cv.hidden = false; })
      .catch(function () {});
  }

  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
