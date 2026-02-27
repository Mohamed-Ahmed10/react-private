import { useCallback, useState } from "react";
import Btn from "../components/Btn";

export default function About() {

    const [counter, setCounter] = useState<number>(0)

    function handleCounter() {
        setCounter(c => c + 1)
    }

    const incrementCallBack = useCallback(handleCounter, [])

    return (
        <div>
            Hello this is about
            <hr />
            <h1>{counter}</h1>
            <Btn handle={incrementCallBack} />
        </div>
    )
}
