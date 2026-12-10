const heading = "mb-3 text-base font-semibold"
const caption = "text-xs text-muted-foreground"

/*
 * Cursors (Figma page 51) are the standard system cursors drawn for the library (the mouse pointer sprites). On the web a cursor is the CSS `cursor` property,
 * so no component is needed: this page maps each Figma name to its CSS value. Hover a cell to see it. The browser draws the pointer in the user's own system style. "Poof" (the disappearing cloud) has no CSS equivalent and is not listed.
 */
const cursors: [string, string][] = [
  ["Default", "default"],
  ["Pointing hand", "pointer"],
  ["Open hand", "grab"],
  ["Closed hand", "grabbing"],
  ["Text", "text"],
  ["Cross", "crosshair"],
  ["Cell", "cell"],
  ["Move", "move"],
  ["Help", "help"],
  ["Not allowed", "not-allowed"],
  ["Copy", "copy"],
  ["Contextual menu", "context-menu"],
  ["Busy but clickable", "progress"],
  ["Zoom in", "zoom-in"],
  ["Zoom out", "zoom-out"],
  ["Resize north", "n-resize"],
  ["Resize south", "s-resize"],
  ["Resize east", "e-resize"],
  ["Resize west", "w-resize"],
  ["Resize north east", "ne-resize"],
  ["Resize north west", "nw-resize"],
  ["Resize south east", "se-resize"],
  ["Resize south west", "sw-resize"],
  ["Resize east west", "ew-resize"],
  ["Resize north south", "ns-resize"],
  ["Resize north east south west", "nesw-resize"],
  ["Resize north west south east", "nwse-resize"],
  ["Resize left right (columns)", "col-resize"],
  ["Resize up down (rows)", "row-resize"],
]

export function CursorsPage() {
  return (
    <main className="mx-auto flex max-w-4xl flex-col gap-8 p-8 text-sm">
      <header>
        <h1 className="text-base font-semibold">Cursors</h1>
        <a href="#components" className="text-primary">
          ← В каталог
        </a>
      </header>
      <section>
        <h2 className={heading}>Курсоры и значения CSS</h2>
        <div className="grid grid-cols-3 gap-2">
          {cursors.map(([name, css]) => (
            <div
              key={css}
              style={{ cursor: css }}
              className="flex flex-col rounded-md border border-border bg-card px-3 py-2 hover:bg-overlay-hover"
            >
              <span>{name}</span>
              <code className="text-xs text-muted-foreground">
                cursor: {css}
              </code>
            </div>
          ))}
        </div>
        <p className={`${caption} mt-3`}>
          В Tailwind это классы вида <code>cursor-pointer</code>,{" "}
          <code>cursor-grab</code>, <code>cursor-not-allowed</code>. Пары вроде
          left / right / up / down в Figma дают те же ew-, ns-, col- и
          row-resize.
        </p>
      </section>
    </main>
  )
}
