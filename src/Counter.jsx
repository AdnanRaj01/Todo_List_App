import react from 'react'

export default function Counter() {
    const [count, setCount] = react.useState(0)

    function increment() {
        setCount(count + 1)
    }   

    return (
        <div>
            <p>Count: {count}</p>
            <button onClick={increment}>Increment</button>
        </div>
    )
}