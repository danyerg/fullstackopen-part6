import {useMutation,useQuery,useQueryClient} from '@tanstack/react-query'
import {getAnecdotes,createAnecdote,updateAnecdote} from '../services/anecdotes'
import useNotify from './useNotify'

export const useAnecdotes=()=>{
  const queryClient=useQueryClient()
  const {notify}=useNotify()

  const result=useQuery({
    queryKey:['anecdotes'],
    queryFn:getAnecdotes,
    retry:false
  })

  const newAnecdoteMutation=useMutation({
    mutationFn:createAnecdote,
    onSuccess:(newAnecdote)=>{
      queryClient.invalidateQueries({queryKey:['anecdotes']})
      notify(`anecdote '${newAnecdote.content}' created`)
    },
    onError:(error)=>{
      notify(error.message)
    }
  })

  const updateAnecdoteMutation=useMutation({
    mutationFn:updateAnecdote,
    onSuccess:(updatedAnecdote)=>{
      queryClient.invalidateQueries({queryKey:['anecdotes']})
      notify(`anecdote '${updatedAnecdote.content}' voted`)
    }
  })

  return{
    anecdotes:result.data,
    isPending:result.isPending,
    isError:result.isError,
    addAnecdote:(content)=>newAnecdoteMutation.mutate({content,votes:0}),
    voteAnecdote:(anecdote)=>updateAnecdoteMutation.mutate({...anecdote,votes:anecdote.votes+1})
  }
}