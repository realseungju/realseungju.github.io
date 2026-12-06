const startupDemo = document.querySelector(".startup-demo");
const playButton = startupDemo.querySelector(".startup-demo-play");
const startupSteps = Array.from(startupDemo.querySelectorAll(".startup-demo-step"));
const recordPreview = startupDemo.querySelector(".startup-demo-record");
const recordContent = recordPreview.querySelector(".startup-demo-record-content");
const exampleReply = startupDemo.querySelector(".startup-demo-reply");
const replyLink = startupDemo.querySelector(".startup-demo-reply-link");
const announcement = startupDemo.querySelector('[role="status"]');
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const stepLabels = { pending: "대기", active: "진행 중", done: "완료" };
let timer;
let nextStep = 0;
let playing = false;

function setStepState(step, state) {
  step.dataset.state = state;
  step.querySelector(".startup-demo-state").textContent = stepLabels[state];
  if (state === "active") {
    step.setAttribute("aria-current", "step");
  } else {
    step.removeAttribute("aria-current");
  }
}

function showStepRecord(step) {
  recordContent.replaceChildren(step.querySelector("template").content.cloneNode(true));
  recordPreview.hidden = false;
}

function resetDemo() {
  clearTimeout(timer);
  nextStep = 0;
  playing = false;
  startupSteps.forEach((step) => setStepState(step, "pending"));
  recordPreview.hidden = true;
  exampleReply.hidden = true;
  replyLink.hidden = true;
  playButton.textContent = "시연 재생";
}

function finishDemo() {
  playing = false;
  playButton.textContent = "다시 재생";
  exampleReply.hidden = false;
  replyLink.hidden = false;
  announcement.textContent = "시연을 마쳤습니다. 답변 보기 링크가 표시됩니다.";
}

function advanceDemo() {
  if (nextStep > 0) {
    setStepState(startupSteps[nextStep - 1], "done");
  }
  if (nextStep === startupSteps.length) {
    finishDemo();
    return;
  }
  const step = startupSteps[nextStep];
  setStepState(step, "active");
  showStepRecord(step);
  announcement.textContent = step.querySelector("strong").textContent + " 진행 중";
  nextStep++;
  timer = setTimeout(advanceDemo, 2000);
}

resetDemo();
playButton.hidden = false;
playButton.addEventListener("click", () => {
  if (playing) {
    resetDemo();
    announcement.textContent = "시연을 중지했습니다.";
    return;
  }

  resetDemo();
  if (reducedMotion.matches) {
    startupSteps.forEach((step) => setStepState(step, "done"));
    showStepRecord(startupSteps[startupSteps.length - 1]);
    finishDemo();
    return;
  }
  playing = true;
  playButton.textContent = "재생 중지";
  advanceDemo();
});
