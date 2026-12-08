import {useState} from 'react'

const Toggle = () => {
    const [on, setOn] = useState(false)
    const [count, setCount] = useState(0)

    function handleClick() {
        setOn(!on)
        setCount(count + 1)
    }

    // notice that if you make the func inside the component then you don't need () => buffer
    return (
        <button onClick={handleClick} className={on ? 'on' : 'off'} disabled={count >= 10}>{on ? 'ON' : 'OFF'} Count: {count}</button>
    )
}

export default Toggle