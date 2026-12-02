import { getCountdownParts } from "./countdown.mjs";

const countdown = document.querySelector("#countdown");
const completeMessage = document.querySelector("#complete-message");
const valueElements = new Map(
  [...countdown.querySelectorAll("[data-unit]")].map((element) => [
    element.dataset.unit,
    element,
  ]),
);

const format = (value, length = 2) => String(value).padStart(length, "0");

function renderCountdown() {
  const parts = getCountdownParts();

  valueElements.get("days").textContent = format(parts.days, 3);
  valueElements.get("hours").textContent = format(parts.hours);
  valueElements.get("minutes").textContent = format(parts.minutes);
  valueElements.get("seconds").textContent = format(parts.seconds);

  if (parts.complete) {
    countdown.hidden = true;
    completeMessage.hidden = false;
    window.clearInterval(timer);
  }
}

const timer = window.setInterval(renderCountdown, 1000);
renderCountdown();
