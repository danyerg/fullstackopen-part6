import {useAcciones} from '../store'

const Buttons=()=>{
  const {incrementar_good,incrementar_neutral,incrementar_bad}=useAcciones()

  return(
    <div>
      <h2>give feedback</h2>
      <button onClick={incrementar_good}>good</button>
      <button onClick={incrementar_neutral}>neutral</button>
      <button onClick={incrementar_bad}>bad</button>
    </div>
  )
}

export default Buttons