import React from "react"

const UserMd = React.forwardRef<HTMLSpanElement, React.HTMLAttributes<HTMLSpanElement>>(function UserMd(
  { ...otherProps },
  ref,
) {
  return (
    <span {...otherProps} ref={ref}>
      <svg width="1em" height="1em" viewBox="0 0 16 16"><path d="M4 14h8v-4H4zm10 1a1 1 0 0 1-1 1H3l-.103-.005A1 1 0 0 1 2 15V9a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1z" fill="currentColor" fillOpacity="1"/>
<path d="M9.5 3.5A1.5 1.5 0 1 0 8 5v2a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7V5a1.5 1.5 0 0 0 1.5-1.5" fill="currentColor" fillOpacity="1"/></svg>
    </span>
  )
})

export default UserMd
