import {useAnecdoteActions} from '../store'

const AnecdoteForm=()=>{
  const {add}=useAnecdoteActions()

  const handle_add=async(e)=>{
    e.preventDefault()
    const content=e.target.anecdote.value
    await add(content)
    e.target.reset()
  }

  return(
    <div>
      <h2>create new</h2>
      <form onSubmit={handle_add}>
        <div>
          <input name="anecdote" data-testid="new"/>
        </div>
        <button type="submit">create</button>
      </form>
    </div>
  )
}

export default AnecdoteForm