const irene = document.querySelector(".irene");
const closedFrame = new Image(2048, 2048);
const motionButton = document.querySelector(".irene-motion");
const desktopMotion = matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)");

async function prepareIreneAnimation() {
  if (!desktopMotion.matches || closedFrame.hasAttribute("src")) return;

  closedFrame.src = "assets/irene-eyes-closed.png";
  try {
    await closedFrame.decode();
  } catch {
    return;
  }

  closedFrame.className = "irene-closed";
  closedFrame.alt = "";
  irene.append(closedFrame);
  irene.classList.add("is-animated");
  motionButton.hidden = false;
}

motionButton.addEventListener("click", () => {
  const paused = irene.classList.toggle("is-paused");
  motionButton.setAttribute("aria-pressed", String(paused));
  const label = paused
    ? motionButton.dataset.resumeLabel || "Resume Irene animation"
    : motionButton.dataset.pauseLabel || "Pause Irene animation";
  motionButton.title = label;
  motionButton.setAttribute("aria-label", label);
});

desktopMotion.addEventListener("change", prepareIreneAnimation);
prepareIreneAnimation();
