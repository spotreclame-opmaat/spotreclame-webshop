document.addEventListener("DOMContentLoaded", async function () {
  const headerContainer = document.getElementById("site-header");

  if (!headerContainer) return;

  try {
    const response = await fetch("/components/header.html");

    if (!response.ok) {
      throw new Error("Header kon niet worden geladen");
    }

    headerContainer.innerHTML = await response.text();

  } catch (error) {
    console.error("Header fout:", error);
  }
});
