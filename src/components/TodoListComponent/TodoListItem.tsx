class Task {
    id: number
    title: string
    checked: boolean
}
import React, { useState } from 'react'

const TodoListItem = () => {
    const [todos, setTodos] = useState<Task[]>([])
    const [task, setTask] = useState<string>('')
    const [finalzed, setFinalized] = useState<boolean>(false)
    const [filter, setFilter] = useState<'all'|'finished'|'running'>('all')


    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setTask(e.target.value)
        if(e.target.value.length > 4) {
            setFinalized(true)
        }
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if(task.trim() && task.length > 4) {
            const newTask: Task = {
                id: todos.length + 1,
                title: task,
                checked: false
            }
            setTodos([...todos, newTask])
        } 
        setTask('')
        setFinalized(false)
    }

    const finished = (id: number) => {
        setTodos(todos.map(todo => {
            if(todo.id === id) {
                return {...todo, checked: true}
            }else {
                return todo
            }
        }))
    }

    const annulate = (id: number) => {
        setTodos(todos.map(todo => {
            if(todo.id === id) {
                return {...todo, checked: false}
            }else {
                return todo
            }
        }))
    }

    const deleteTodo = (id: number) => {
        setTodos(todos.filter((todo) => {
            if(todo.id !== id) return todo
        }))
    }

    const allTasks = () => {
        setFilter('all')
        
    }

    const finishedTasks = () => {
        setFilter('finished')
    }

    const runningTasks = () => {
        setFilter('running')
    }

    const fileteredTodos = filter === 'all' 
    ? todos 
    : filter === 'finished' 
        ? todos.filter(todo => todo.checked)
        : todos.filter(todo => !todo.checked)


  return (
    <div className='w-[60%] mx-auto my-3 flex flex-col gap-5'>
        <form action="" onSubmit={handleSubmit}>
            <div className='flex flex-row gap-2 p-4 bg-white rounded-lg shadow-md mt-4'>
                <input type="text" name="task" id="task" value={task} placeholder='Entrer une tache a faire' className='bg-gray-50 border rounded-lg p-2 w-[80%]' onChange={handleChange} />
                <button className='bg-green-600 p-2 rounded-lg w-[20%] cursor-pointer' disabled={!finalzed}>Ajouter</button>
            </div>
        </form>

        <div className='flex flex-row w-[50%] justify-between items-center bg-gray-100  rounded-lg shadow-md'>
            <button className='bg-blue-700 rounded-l-lg w-1/3 cursor-pointer' onClick={allTasks}>All</button>
            <button className='bg-green-700 w-1/3 cursor-pointer' onClick={finishedTasks}>Finish</button>
            <button className='bg-yellow-700 rounded-r-lg w-1/3 cursor-pointer' onClick={runningTasks}>Running</button>
        </div>

        <ul className="flex flex-col gap-5 rounded-lg bg-gray-50 p-2">
            {fileteredTodos.map((todo) => {
                return <li key={todo.id} className="flex items-center border border-black rounded-lg p-2 my-2 justify-between">
                            <input type="checkbox" checked={todo.checked} name={todo.title} id={todo.id.toString()} />
                            <label htmlFor={todo.id.toString()}>{todo.title}</label>
                            <div className='flex flex row gap-2'>
                                {todo.checked ?
                                    <button className='bg-yellow-700 p-2 w-1/2 rounded-lg cursor-pointer' onClick={() => annulate(todo.id)}>Annuler</button>:
                                    <button className='bg-green-700 p-2 w-1/2 rounded-lg cursor-pointer' onClick={() => finished(todo.id)}>Terminer</button>
                                }
                                
                                <button className="bg-red-700 p-2 w-1/2 rounded-lg cursor-pointer" onClick={() => deleteTodo(todo.id)}>Delete</button>
                            </div>
                        </li>
            })}
        </ul>
    </div>
  )
}

export default TodoListItem