document.addEventListener("DOMContentLoaded", async function () {
  const footerContainer = document.getElementById("site-footer");

  if (!footerContainer) return;

  try {
    const response = await fetch("/components/footer.html");

    if (!response.ok) {
      throw new Error("Footer kon niet worden geladen");
    }

    footerContainer.innerHTML = await response.text();

  } catch (error) {
    console.error("Footer fout:", error);
  }
});
