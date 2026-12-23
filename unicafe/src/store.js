import {create} from 'zustand'

const useUnicafeStore=create(set=>({
    good:0,
    neutral:0,
    bad:0,
    actions:{
        incrementar_good:()=>set(state=>({good:state.good+1})),
        incrementar_neutral:()=>set(state=>({neutral:state.neutral+1})),
        incrementar_bad:()=>set(state=>({bad:state.bad+1}))
    }
}))

export const useBueno=()=>useUnicafeStore(state=>state.good)
export const useNeutral=()=>useUnicafeStore(state=>state.neutral)
export const useMalo=()=>useUnicafeStore(state=>state.bad)
export const useAcciones=()=>useUnicafeStore(state=>state.actions)