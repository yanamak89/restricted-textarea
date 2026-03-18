const textarea = document.getElementById("message");
const counter = document.getElementById("message-counter");
const helperText = document.getElementById("message-helper");

const MAX_LENGTH = 250;
const WARNING_THRESHOLD = 220;

function updateTextareaState() {
  const currentLength = textarea.value.length;
  counter.textContent = `${currentLength} / ${MAX_LENGTH}`;
  const isWarning = currentLength >= WARNING_THRESHOLD && currentLength < MAX_LENGTH;
  const isLimitReached = currentLength === MAX_LENGTH;

  textarea.classList.toggle("is-warning", isWarning);
  counter.classList.toggle("is-warning", isWarning);

  textarea.classList.toggle("is-limit", isLimitReached);
  counter.classList.toggle("is-limit", isLimitReached);
  helperText.classList.toggle("is-limit", isLimitReached);

  if(isLimitReached) {
    helperText.textContent = "Character limit reached.";
    textarea.setAttribute("aria-invalid", "true");
  } else {
    helperText.textContent = `Maximum ${MAX_LENGTH} characters allowed.`;
    textarea.setAttribute("aria-invalid", "false");
  }
}
textarea.addEventListener("input", updateTextareaState);
updateTextareaState();