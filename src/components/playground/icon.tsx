import { cn } from "cn"

const files = import.meta.glob<string>("../../assets/figma/*.svg", {
  eager: true,
  query: "?url",
  import: "default",
})

export function iconUrl(name: string) {
  return files[`../../assets/figma/${name}.svg`]
}

/** Icon exported from the Figma file, drawn in a square slot. */
export function Icon({
  name,
  size = 20,
  className,
}: {
  name: string
  size?: number
  className?: string
}) {
  return (
    <span
      className={cn("relative block shrink-0", className)}
      style={{ width: size, height: size }}
    >
      <img alt="" src={iconUrl(name)} className="absolute inset-0 size-full" />
    </span>
  )
}
