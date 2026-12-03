const status = document.getElementById("copy-status");

for (const block of document.querySelectorAll(".command")) {
  const code = block.querySelector("code");
  const button = document.createElement("button");
  let resetLabel;

  button.type = "button";
  button.className = "copy-button";
  button.textContent = "복사";
  block.querySelector(".command-bar").append(button);

  button.addEventListener("click", async () => {
    clearTimeout(resetLabel);
    status.textContent = "";

    try {
      await navigator.clipboard.writeText(code.textContent);
      button.textContent = "복사됨";
      status.textContent = "명령을 클립보드에 복사했습니다.";
    } catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(code);
      selection.removeAllRanges();
      selection.addRange(range);
      button.textContent = "선택됨";
      status.textContent = "선택한 명령을 Ctrl+C 또는 Command+C로 복사하세요.";
    }

    resetLabel = setTimeout(() => {
      button.textContent = "복사";
    }, 2500);
  });
}
