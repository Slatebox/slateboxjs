// What the "?" key tells (Keyboard.ts fetches this when it is pressed): the keys, in the console and to who listens.
export function sayKeys(slate: any): void {
  console.log(
    "SlateboxJS Keyboard Shortcuts:\n" +
    "  Delete/Backspace — remove selected\n" +
    "  Ctrl+Z — undo\n" +
    "  Ctrl+Shift+Z or Ctrl+Y — redo\n" +
    "  Ctrl+A — select all\n" +
    "  Ctrl+C / Ctrl+V — copy / paste\n" +
    "  Ctrl+D — duplicate\n" +
    "  Ctrl+] / Ctrl+[ — bring to front / send to back\n" +
    "  Escape — deselect\n" +
    "  Arrow keys — nudge selected (Shift = larger step)\n" +
    "  Tab — focus next node\n" +
    "  Enter/Space — select focused node\n" +
    "  ? — show this help"
  );
  slate.announce?.("Keys: Tab to the next note, Enter to select it and again to write in it, arrows to move it, Delete to remove it, Control or Command and Z to undo.");
}
