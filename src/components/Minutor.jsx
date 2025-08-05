import { useEffect, useState } from "react"
export default function Minutor() {

    const [count, setCount] = useState(0)
    const [isRunning, setIsRunning] = useState(false)

    const toggle = () => {
        setIsRunning(!isRunning)
    }

    useEffect( () => {
        let time
        if (isRunning) {
            time = setInterval(() => {
                setCount((prevCount) => prevCount + 1)    
            }, 1000);
        }
        return () => {
            clearInterval(time)
        }
    }, [isRunning])

    return <div className="w-[40%] mx-auto rounded-lg bg-gray-700 my-5 p-5 flex flex-col gap-3 items-center">
        <h1 className="uppercase text-xl font-bold text-white">Minuteur</h1>
        <div className="bg-white rounded-md px-5 py-2">
            <span className="text-2xl text-sky-400 bg-red">{count}</span>
        </div>
        <div className="">
            <button className={`p-2 rounded-md ${isRunning ? 'bg-red-500' : 'bg-green-600'} cursor-pointer`} onClick={toggle}>{isRunning ? 'Arreter' : "Demarrer"}</button>
        </div>
    </div>
}