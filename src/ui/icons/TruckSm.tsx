import React from "react"

const TruckSm = React.forwardRef<HTMLSpanElement, React.HTMLAttributes<HTMLSpanElement>>(function TruckSm(
  { ...otherProps },
  ref,
) {
  return (
    <span {...otherProps} ref={ref}>
      <svg width="1em" height="1em" viewBox="0 0 12 12"><path d="M.5 2h7v1.5H2v4h.6a1.5 1.5 0 0 1 2.8 0H7v-5a.5.5 0 0 1 .5-.5h1L12 5.5v3a.5.5 0 0 1-.5.5h-.6a1.5 1.5 0 0 1-2.8 0H5.4a1.5 1.5 0 0 1-2.8 0H.5a.5.5 0 0 1-.5-.5v-6A.5.5 0 0 1 .5 2m8 1.5v4.1a1.5 1.5 0 0 1 2 .4V6.1z" fill="currentColor" fillOpacity="1"/></svg>
    </span>
  )
})

export default TruckSm
