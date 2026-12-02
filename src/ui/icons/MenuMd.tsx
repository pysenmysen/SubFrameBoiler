import React from "react"

const MenuMd = React.forwardRef<HTMLSpanElement, React.HTMLAttributes<HTMLSpanElement>>(function MenuMd(
  { ...otherProps },
  ref,
) {
  return (
    <span {...otherProps} ref={ref}>
      <svg width="1em" height="1em" viewBox="0 0 16 16"><path d="M13.5 11.5a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5H.5A.5.5 0 0 1 0 13v-1a.5.5 0 0 1 .5-.5zM9.5 7a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5v-1A.5.5 0 0 1 .5 7zm6-4.5a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5H.5A.5.5 0 0 1 0 4V3a.5.5 0 0 1 .5-.5z" fill="currentColor" fillOpacity="1"/></svg>
    </span>
  )
})

export default MenuMd
