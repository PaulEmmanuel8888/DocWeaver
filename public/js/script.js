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
});
