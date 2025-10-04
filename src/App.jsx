import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

const Button = (props) => (
  <button onClick={props.onClick}>{props.text}</button>
)

const StatisticLine = (props) => (
  <div>
    <p>{props.text} {props.value}</p>
  </div>
)

const Statistics = (props) => {
  const all = props.good + props.neutral + props.bad
  const average = (props.good - props.bad) / all
  const positive = (props.good / all) * 100

  if (all > 0) {
    return (
      <div>
        <h1>Statistics</h1>
        <table>
          <tr>
            <td><StatisticLine text="Good" value={props.good}/></td>
          </tr>
          <tr>
            <td><StatisticLine text="Neutral" value={props.neutral}/></td>
          </tr>
          <tr>
            <td><StatisticLine text="Bad" value={props.bad}/></td>
          </tr>
          <tr>
            <td><StatisticLine text="All" value={all}/></td>
          </tr>
          <tr>
            <td><StatisticLine text="Average" value={average}/></td>
          </tr>
          <tr>
            <td><StatisticLine text="Positive" value={`${positive} %`}/></td>
          </tr>
        </table>
      </div>
    )
  } else {
    return (
      <div>
        <h1>Statistics</h1>
        <p>No feedback given</p>
      </div>
    )
  }
}

function App() {
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)
  
  return (
    <>
      <div>
        <h1>Give Feedback</h1>
        <Button onClick={() => setGood(good + 1)} text="Good" />
        <Button onClick={() => setNeutral(neutral + 1)} text="Neutral" />
        <Button onClick={() => setBad(bad + 1)} text="Bad" />
      </div>
      <div>
        <Statistics good={good} neutral={neutral} bad={bad} />
      </div>
    </>
  )
}

export default App
