import {useAnecdoteActions} from '../store'

const Filter=()=>{
  const {setFilter}=useAnecdoteActions()

  const handle_change=(event)=>{
    setFilter(event.target.value)
  }

  const style={
    marginBottom:10
  }

  return(
    <div style={style}>
      filter <input onChange={handle_change} data-testid="filter"/>
    </div>
  )
}

export default Filter