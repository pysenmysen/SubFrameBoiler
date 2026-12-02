import React from "react"

const SearchMd = React.forwardRef<HTMLSpanElement, React.HTMLAttributes<HTMLSpanElement>>(function SearchMd(
  { ...otherProps },
  ref,
) {
  return (
    <span {...otherProps} ref={ref}>
      <svg width="1em" height="1em" viewBox="0 0 16 16"><path d="M6.5 0a6.5 6.5 0 0 1 5.246 10.336q.011.007.022.018l3.533 3.533a.5.5 0 0 1 0 .707l-.707.707a.5.5 0 0 1-.707 0l-3.533-3.533-.018-.022A6.5 6.5 0 1 1 6.5 0m0 2a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9" fill="currentColor" fillOpacity="1"/></svg>
    </span>
  )
})

export default SearchMd
