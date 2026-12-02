import React from "react"

const ArrowleftSm = React.forwardRef<HTMLSpanElement, React.HTMLAttributes<HTMLSpanElement>>(function ArrowleftSm(
  { ...otherProps },
  ref,
) {
  return (
    <span {...otherProps} ref={ref}>
      <svg width="1em" height="1em" viewBox="0 0 12 12"><rect x="2.35" y="5.4" width="7.9" height="1.2" rx="0" ry="0" fill="currentColor" fillOpacity="1"/>
<path d="m6.41 2.44-.82-.88L.88 6l4.71 4.44.82-.88L2.62 6Z" fill="currentColor" fillOpacity="1"/></svg>
    </span>
  )
})

export default ArrowleftSm
