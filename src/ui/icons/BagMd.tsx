import React from "react"

const BagMd = React.forwardRef<HTMLSpanElement, React.HTMLAttributes<HTMLSpanElement>>(function BagMd(
  { ...otherProps },
  ref,
) {
  return (
    <span {...otherProps} ref={ref}>
      <svg width="1em" height="1em" viewBox="0 0 16 16"><path d="M3 14h10V6H3zm12 1-.005.102a1 1 0 0 1-.893.893L14 16H2l-.103-.005A1 1 0 0 1 1 15V5a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1z" fill="currentColor" fillOpacity="1"/>
<path d="M6 4h4V2H6zm6 1a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V1a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1z" fill="currentColor" fillOpacity="1"/></svg>
    </span>
  )
})

export default BagMd
