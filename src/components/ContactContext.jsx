import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react'

// Lets any button on the page open the contact overlay.
const ContactContext = createContext(null)

export function ContactProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false)
  const [topic, setTopic] = useState('')
  const opener = useRef(null)

  const open = useCallback((newTopic = '') => {
    opener.current = document.activeElement
    setTopic(newTopic)
    setIsOpen(true)
  }, [])

  const close = useCallback(() => {
    setIsOpen(false)
    // Put keyboard focus back on the button that opened it
    requestAnimationFrame(() => opener.current?.focus?.())
  }, [])

  const value = useMemo(() => ({ isOpen, topic, open, close }), [isOpen, topic, open, close])
  return <ContactContext.Provider value={value}>{children}</ContactContext.Provider>
}

export function useContact() {
  return useContext(ContactContext)
}
