import { createContext, useCallback, useContext, useState } from 'react'
import EnrollModal from './EnrollModal.jsx'

const EnrollContext = createContext({ openEnroll: () => {}, closeEnroll: () => {} })

/**
 * Holds the enrolment modal at app level so the navbar, the route banner and
 * any page button can all open the same one.
 */
export function EnrollProvider({ children }) {
  const [open, setOpen] = useState(false)
  const [preset, setPreset] = useState([])

  const openEnroll = useCallback((skills = []) => {
    setPreset(Array.isArray(skills) ? skills : [skills])
    setOpen(true)
  }, [])

  const closeEnroll = useCallback(() => setOpen(false), [])

  return (
    <EnrollContext.Provider value={{ openEnroll, closeEnroll }}>
      {children}
      <EnrollModal open={open} onClose={closeEnroll} presetSkills={preset} />
    </EnrollContext.Provider>
  )
}

export const useEnroll = () => useContext(EnrollContext)
