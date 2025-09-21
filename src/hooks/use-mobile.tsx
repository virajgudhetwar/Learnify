
import * as React from "react"

// Define standard breakpoints for consistent use across the application
export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
}

/**
 * Hook to detect if the current viewport is mobile-sized
 * @param breakpoint The breakpoint to use for mobile detection (defaults to md: 768px)
 * @returns boolean indicating if the viewport is mobile-sized
 */
export function useIsMobile(breakpoint = BREAKPOINTS.md) {
  const [isMobile, setIsMobile] = React.useState<boolean | undefined>(undefined)
  const [windowWidth, setWindowWidth] = React.useState<number | undefined>(undefined)

  React.useEffect(() => {
    // Function to update state based on window size
    const updateSize = () => {
      setWindowWidth(window.innerWidth)
      setIsMobile(window.innerWidth < breakpoint)
    }

    // Initial size update
    updateSize()

    // Create a debounced version of updateSize
    let timeoutId: ReturnType<typeof setTimeout>
    const debouncedUpdateSize = () => {
      clearTimeout(timeoutId)
      timeoutId = setTimeout(updateSize, 100)
    }

    window.addEventListener("resize", debouncedUpdateSize)
    return () => {
      window.removeEventListener("resize", debouncedUpdateSize)
      clearTimeout(timeoutId)
    }
  }, [breakpoint])

  return {
    isMobile: !!isMobile,
    windowWidth,
    breakpoint,
  }
}
