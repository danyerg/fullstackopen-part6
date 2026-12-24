import {create} from 'zustand'

const useNotificationStore=create(set=>({
  message:null,
  show:(texto)=>{
    set(()=>({message:texto}))
    setTimeout(()=>{
      set(()=>({message:null}))
    },5000)
  }
}))

export const useNotification=()=>useNotificationStore(state=>state.message)
export const showNotification=(texto)=>useNotificationStore.getState().show(texto)