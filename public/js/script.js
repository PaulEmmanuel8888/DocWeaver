document.addEventListener("DOMContentLoaded", () => {
  function renderAIArticle(raw) {
    const lines = raw.split("\n");
    let html = "";

    let currentParagraph = "";

    function flushParagraph() {
      if (currentParagraph.trim()) {
        html += `<p>${currentParagraph.trim()}</p>`;
        currentParagraph = "";
      }
    }

    for (let line of lines) {
      line = line.trim();
      if (!line) continue;

      if (line.startsWith("#TITLE")) {
        flushParagraph();
        html += `<h1>${line.replace("#TITLE", "").trim()}</h1>`;
      } else if (line.startsWith("#INTRO")) {
        flushParagraph();
        html += `<h2>Introduction</h2>`;
        currentParagraph = line.replace("#INTRO", "").trim();
      } else if (line.startsWith("#HEADING")) {
        flushParagraph();
        html += `<h2>${line.replace("#HEADING", "").trim()}</h2>`;
      } else if (line.startsWith("#CONCLUSION")) {
        flushParagraph();
        html += `<h2>Conclusion</h2>`;
        currentParagraph = line.replace("#CONCLUSION", "").trim();
      } else {
        currentParagraph += " " + line;
      }
    }

    flushParagraph();
    return html;
  }

  const outputDiv = document.getElementById("output");
  const rawText = outputDiv.textContent;

  outputDiv.innerHTML = renderAIArticle(rawText);
  outputDiv.contentEditable = true;

  const pdfBtn = document.getElementById("export-pdf");
  const textBtn = document.getElementById("export-text");
  const htmlBtn = document.getElementById("export-html");

  pdfBtn?.addEventListener("click", processPDF);
  textBtn?.addEventListener("click", processText);
  htmlBtn?.addEventListener("click", processHTML);

  function processPDF() {
    const { jsPDF } = window.jspdf;

    const doc = new jsPDF();

    const textContent = outputDiv.innerText;

    const lines = doc.splitTextToSize(textContent, 180);

    doc.text(lines, 10, 10);

    doc.save("document.pdf");
  }
  function processText() {
    const textContent = outputDiv.innerText;

    const blob = new Blob([textContent], { type: "text/plain" });

    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "document.txt";

    link.click();
  }
  function processHTML() {
    const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <title>Exported Document</title>
    </head>
    <body>
      ${outputDiv.innerHTML}
    </body>
    </html>
    `;

    const blob = new Blob([htmlContent], { type: "text/html" });

    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "document.html";

    link.click();
  }
});
