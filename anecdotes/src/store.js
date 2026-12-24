import {create} from 'zustand'
import anecdote_services from './services/anecdotes'
import {showNotification} from './notificationStore'

const useAnecdoteStore=create((set,get)=>({
  anecdotes:[],
  filter:'',
  actions:{
    initialize:async()=>{
      const anecdotes=await anecdote_services.getAll()
      set(()=>({anecdotes}))
    },
    vote:async(id)=>{
      const anecdote=get().anecdotes.find(a=>a.id===id)
      const anecdote_actualizada={...anecdote,votes:anecdote.votes+1}
      const anecdote_guardada=await anecdote_services.update(id,anecdote_actualizada)
      set(state=>({
        anecdotes:state.anecdotes.map(a=>a.id===id?anecdote_guardada:a)
      }))
      showNotification(`you voted '${anecdote.content}'`)
    },
    add:async(content)=>{
      const anecdote_guardada=await anecdote_services.createNew(content)
      set(state=>({anecdotes:state.anecdotes.concat(anecdote_guardada)}))
      showNotification(`you created '${content}'`)
    },
    remove:async(id)=>{
      await anecdote_services.remove(id)
      set(state=>({
        anecdotes:state.anecdotes.filter(a=>a.id!==id)
      }))
    },
    setFilter:(value)=>set(()=>({filter:value}))
  }
}))

export const useAnecdotes=()=>{
  const anecdotes=useAnecdoteStore(state=>state.anecdotes)
  const filter=useAnecdoteStore(state=>state.filter)
  return anecdotes.filter(a=>a.content.toLowerCase().includes(filter.toLowerCase()))
}

export const useAnecdoteActions=()=>useAnecdoteStore(state=>state.actions)
export default useAnecdoteStore