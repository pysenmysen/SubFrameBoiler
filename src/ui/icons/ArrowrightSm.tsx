import React from "react"

const ArrowrightSm = React.forwardRef<HTMLSpanElement, React.HTMLAttributes<HTMLSpanElement>>(function ArrowrightSm(
  { ...otherProps },
  ref,
) {
  return (
    <span {...otherProps} ref={ref}>
      <svg width="1em" height="1em" viewBox="0 0 12 12"><rect x="1.75" y="5.4" width="7.9" height="1.2" rx="0" ry="0" fill="currentColor" fillOpacity="1"/>
<path d="m5.59 2.44.82-.88L11.12 6l-4.71 4.44-.82-.88L9.38 6Z" fill="currentColor" fillOpacity="1"/></svg>
    </span>
  )
})

export default ArrowrightSm
