import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { IconAlert, IconCheckCircle } from './Icons'

const ToastContext = createContext(() => {})

export function useToast() {
  return useContext(ToastContext)
}

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null)
  const timerRef = useRef(null)

  const showToast = useCallback((text, type = 'success') => {
    window.clearTimeout(timerRef.current)
    setToast({ text, type })
    timerRef.current = window.setTimeout(() => setToast(null), 4000)
  }, [])

  useEffect(() => () => window.clearTimeout(timerRef.current), [])

  return (
    <ToastContext.Provider value={showToast}>
      {children}
      <div className="toast-region" role="region" aria-label="Notifications">
        {toast && (
          <div key={toast.text} className={`toast toast--${toast.type}`}>
            {toast.type === 'error' ? <IconAlert size={18} /> : <IconCheckCircle size={18} />}
            <p>{toast.text}</p>
          </div>
        )}
      </div>
    </ToastContext.Provider>
  )
}
