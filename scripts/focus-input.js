/**
 * Marks the document as using pointer input so focus styles can be adjusted.
 */
function handlePointerDown() {
    document.documentElement.setAttribute("data-pointer-focus", "");
}

/**
 * Restores keyboard focus styles when a non-modifier key is pressed.
 * @param {KeyboardEvent} event Keyboard interaction.
 */
function handleKeyDown(event) {
    if (!event.metaKey && !event.ctrlKey && !event.altKey) {
        document.documentElement.removeAttribute("data-pointer-focus");
    }
}

document.addEventListener("pointerdown", handlePointerDown, true);
document.addEventListener("keydown", handleKeyDown, true);
