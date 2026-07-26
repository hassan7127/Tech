import './counter.css'
import { useEffect, useState, useRef } from 'react'

const CounterBox = ({ end, label, startAnimation }) => {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!startAnimation) return

    let start = 0
    const duration = 2000
    const incrementTime = 20
    const step = end / (duration / incrementTime)

    const timer = setInterval(() => {
      start += step
      if (start >= end) {
        setCount(end)
        clearInterval(timer)
      } else {
        setCount(Math.ceil(start))
      }
    }, incrementTime)

    return () => clearInterval(timer)
  }, [startAnimation, end])

  return (
    <div className='counter_box'>
      <h2>{count.toLocaleString()}+</h2>
      <h4>{label}</h4>
    </div>
  )
}

const Counter = () => {
  const [startCount, setStartCount] = useState(false)
  const counterRef = useRef()

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setStartCount(true)
        }
      },
      { threshold: 0.4 } // 40% visible hone par start hoga
    )

    if (counterRef.current) {
      observer.observe(counterRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <div className='counter_main_div' ref={counterRef}>
      <CounterBox end={6561} label="Satisfied Clients" startAnimation={startCount} />
      <CounterBox end={600} label="Finished Projects" startAnimation={startCount} />
      <CounterBox end={250} label="Skilled Experts" startAnimation={startCount} />
      <CounterBox end={590} label="Media Posts" startAnimation={startCount} />
    </div>
  )
}

export default Counter