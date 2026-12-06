import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react'

// Lets any card on the page open the live site preview window.
const PreviewContext = createContext(null)

export function PreviewProvider({ children }) {
  const [project, setProject] = useState(null)
  const opener = useRef(null)

  const open = useCallback((nextProject) => {
    opener.current = document.activeElement
    setProject(nextProject)
  }, [])

  const close = useCallback(() => {
    setProject(null)
    // Put keyboard focus back on the button that opened it
    requestAnimationFrame(() => opener.current?.focus?.())
  }, [])

  const value = useMemo(() => ({ project, open, close }), [project, open, close])
  return <PreviewContext.Provider value={value}>{children}</PreviewContext.Provider>
}

export function usePreview() {
  return useContext(PreviewContext)
}
