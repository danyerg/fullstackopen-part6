import {createContext,useCallback,useRef,useState} from 'react'

const NotificationContext=createContext()

export const NotificationContextProvider=({children})=>{
  const [message,setMessage]=useState(null)
  const timer_ref=useRef(null)

  const notify=useCallback((texto)=>{
    if(timer_ref.current){
      clearTimeout(timer_ref.current)
    }
    setMessage(texto)
    timer_ref.current=setTimeout(()=>{
      setMessage(null)
    },5000)
  },[])

  return(
    <NotificationContext.Provider value={{message,notify}}>
      {children}
    </NotificationContext.Provider>
  )
}

export default NotificationContext