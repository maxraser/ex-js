/**
 * Register a new event listener that will retrieve the position of the mouse on the page
 * and display the coordinates in the element with id "mouse-coordinates".
 * You need to display coordinates as follows : "x: 232, y: 332"
 */
export function mouseMovements() {
  const coordinates = document.getElementById("mouse-coordinates");
  document.addEventListener("mousemove", (event) => {
    coordinates.textContent =
      "x: " + event.clientX + ", " + "y: " + event.clientY;
  });
}

const randomRGB = () => {
  const o = Math.round;
  const r = Math.random;
  const s = 255;
  return `rgba(${o(r() * s)},${o(r() * s)},${o(r() * s)})`;
};
let enteringColor = "";

/**
 * On the page, you have an input with the id "focus-me".
 * You need to add three behaviors to this input :
 * 1. When you hover it, display the text "Yes, you hover me !" in its label,
 *    and restore the original label text when the hover ends.
 * 2. When you focus the input, change its border color to a random one,
 *    different from all previously used colors and from the original one.
 * 3. When the input loses focus, reset the border color to the one it had before focus.
 */
export function hoverFocusAndBlur() {
  const input = document.getElementById("focus-me");
  const labels = document.querySelectorAll('label[for="focus-me"]');
  enteringColor = getComputedStyle(input).borderColor;
  const orlabels = Array.from(labels, (l) => l.textContent);

  input.addEventListener("mouseenter", () => {
    labels.forEach((l) => (l.textContent = "Yes, you hover me !"));
  });
  input.addEventListener("mouseleave", () => {
    labels.forEach((l, i) => (l.textContent = orlabels[i]));
  });
  input.addEventListener("focus", () => {
    input.style.borderColor = randomRGB();
  });
  input.addEventListener("blur", () => {
    input.style.borderColor = enteringColor;
  });
}

/**
 * On the same input from the previous exercise, you need to add a new behavior :
 * Each new character typed should randomly change the default border color of the input.
 * You don't need to change the current border color (which is controlled by the previous exercise),
 * but you need to change the original color -- the one that will be restored when the input loses focus.
 * Also apply this new color to the text of the input's labels.
 */
export function changesOnInputEvents() {
  const input = document.getElementById("focus-me");
  const labels = document.querySelectorAll('label[for="focus-me"]');
  enteringColor = getComputedStyle(input).borderColor;
  const orlabels = Array.from(labels, (l) => l.textContent);

  input.addEventListener("input", () => {
    const color = randomRGB();
    enteringColor = color;
    labels.forEach((l) => (l.style.color = color));
  });
}
