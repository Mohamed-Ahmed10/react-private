import { useReducer } from "react"

function counterReducer(state: any, action: any) {
    // switch (action) {
    //     case action.type === 'INCREASE': { return { count: state.count + 1 } }
    //     case action.type === 'DECREASE': { return { count: state.count - 1 } }
    //     case action.type === 'RESET': { return { count: 0 } }
    //     default: return { count: state.count }
    // }
    if (action.type === 'INCREASE') { return { count: state.count + 1 } }
    if (action.type === 'DECREASE') { return { count: state.count - 1 } }
    if (action.type === 'RESET') { return { count: 0 } }
    else return { count: state.count }
}
export default function Home() {
    // const [counter, setCounter] = useState<number>(0)
    const [state, dispatch] = useReducer(counterReducer, { count: 0 })


    // function increase() {
    //     setCounter(c => c + 1)
    // }
    // function decrease() {
    //     setCounter(c => c - 1)
    // }
    // function reset() {
    //     setCounter(0)
    // }
    return (
        <div>Home
            {/* <h1>{counter}</h1>
            <button onClick={increase}>Increase</button>
            <button onClick={decrease}>Decrease</button>
            <button onClick={reset}>Reset</button> */}

            <h1>{state?.count}</h1>
            <button onClick={() => dispatch({ type: "INCREASE" })}>Increase</button>
            <button onClick={() => dispatch({ type: "DECREASE" })}>Decrease</button>
            <button onClick={() => dispatch({ type: "RESET" })}>Reset</button>
        </div>
    )
}
