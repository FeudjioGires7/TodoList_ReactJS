import { useState } from "react"
// eslint-disable-next-line react/prop-types
export default function Button({initialCount}) {

    const [count, setCount] = useState(initialCount)

    const handleClick = () => {
        setCount(count + 1)
    }

    const handleClickDecret = () => {
        setCount(count - 1)
    }

    const reset = () => {
        setCount(initialCount)
    }

    return <div className="flex gap-3 items-center my-3 mx-2">
        <button className="p-2 rounded-md bg-green-400 cursor-pointer" onClick={handleClick}>Incrementer</button>
        <button className="p-2 rounded-md bg-red-600 cursor-pointer" onClick={handleClickDecret}>Decrementer</button>
        <button className="p-2 rounded-md bg-purple-600 cursor-pointer" onClick={reset}>Reinitialiser</button>
        <span>{count}</span>
    </div>
}