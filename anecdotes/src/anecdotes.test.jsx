import {afterEach,beforeEach,describe,expect,it,vi} from 'vitest'
import {act,cleanup,render,renderHook,screen} from '@testing-library/react'

vi.mock('./services/anecdotes',()=>({
  default:{
    getAll:vi.fn(),
    createNew:vi.fn(),
    update:vi.fn(),
    remove:vi.fn()
  }
}))

vi.mock('./notificationStore',()=>({
  showNotification:vi.fn()
}))

import anecdote_services from './services/anecdotes'
import useAnecdoteStore,{useAnecdotes,useAnecdoteActions} from './store'
import AnecdoteList from './components/AnecdoteList'

beforeEach(()=>{
  useAnecdoteStore.setState({anecdotes:[],filter:''})
  vi.clearAllMocks()
})

afterEach(()=>{
  cleanup()
})

describe('anecdotes store y componentes',()=>{
  it('initialize loads anecdotes returned by the backend',async()=>{
    const anecdote={id:'1',content:'Backend anecdote',votes:0}
    anecdote_services.getAll.mockResolvedValue([anecdote])

    const {result}=renderHook(()=>useAnecdoteActions())
    await act(async()=>{
      await result.current.initialize()
    })

    const {result:anecdotes_result}=renderHook(()=>useAnecdotes())
    expect(anecdotes_result.current).toEqual([anecdote])
  })

  it('voting increases the votes of an anecdote',async()=>{
    const anecdote={id:'1',content:'Vote me',votes:0}
    useAnecdoteStore.setState({anecdotes:[anecdote],filter:''})
    anecdote_services.update.mockResolvedValue({...anecdote,votes:1})

    const {result}=renderHook(()=>useAnecdoteActions())
    await act(async()=>{
      await result.current.vote('1')
    })

    const {result:anecdotes_result}=renderHook(()=>useAnecdotes())
    expect(anecdotes_result.current[0].votes).toBe(1)
  })

  it('AnecdoteList displays anecdotes sorted by votes descending',()=>{
    useAnecdoteStore.setState({
      anecdotes:[
        {id:'low',content:'Low votes',votes:1},
        {id:'high',content:'High votes',votes:5}
      ],
      filter:''
    })

    render(<AnecdoteList />)
    const items=screen.getAllByText(/Low votes|High votes/)
    expect(items[0].textContent).toBe('High votes')
  })

  it('AnecdoteList displays only anecdotes that match the filter',()=>{
    useAnecdoteStore.setState({
      anecdotes:[
        {id:'1',content:'code anecdote',votes:0},
        {id:'2',content:'other anecdote',votes:0}
      ],
      filter:'code'
    })

    render(<AnecdoteList />)
    expect(screen.getByText('code anecdote')).toBeDefined()
    expect(screen.queryByText('other anecdote')).toBeNull()
  })
})