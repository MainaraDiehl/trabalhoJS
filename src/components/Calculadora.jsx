import react, { useState } from 'react'
import './Calculadora.css'
import Container from '@mui/material/Container'
import { Box } from '@mui/material'

export default function Calculator() {
    const[n, setN]=useState(0)
    const[oldn, setOldN]=useState(0)
    const[operador, setOperador]=useState()

    function inputN(e){
      let input = e.target.value
      if(n===0){
        setN(input)
      }else{
        setN(n+input)
      }
    }

    function clear(e){
      setN(0)
    }

    function porcentagem(){
      setN(n / 100)
    }
    
    function calculate() {
      let resultado

      if (operador === "/") {
        resultado = parseFloat(oldn) / parseFloat(n)
      } else if (operador === "X") {
        resultado = parseFloat(oldn) * parseFloat(n)
      } else if (operador === "-") {
        resultado = parseFloat(oldn) - parseFloat(n)
      } else if (operador === "+") {
        resultado = parseFloat(oldn) + parseFloat(n)
      }
      
      if (!Number.isInteger(resultado)) {
        resultado = Math.round(resultado * 100000) / 100000
      }
      setN(resultado)
      }

    function operadores(e){
      let operadorInput = e.target.value
      setOperador(operadorInput)
      setOldN(n)
      setN(0)
    }

  return (
    <div className="content">
    <div style={{marginTop:"5em"}}></div>
      <Container maxWidth="xs">
    <div className="wrapper">
      <Box m={12} />
      <h1 className="result">{n}</h1>
        <button onClick={inputN} value={1}>1</button>
        <button onClick={inputN} value={2}>2</button>
        <button onClick={inputN} value={3}>3</button>
        <button onClick={inputN} value={4}>4</button>
        <button onClick={inputN} value={5}>5</button>
        <button onClick={inputN} value={6}>6</button>
        <button onClick={inputN} value={7}>7</button>
        <button onClick={inputN} value={8}>8</button>
        <button onClick={inputN} value={9}>9</button>
        <button onClick={inputN} value={0}>0</button>
        <button onClick={inputN} value={"."}>.</button>
        <button onClick={clear}>AC</button>
        <button onClick={porcentagem}>%</button>
        <button className="pink" onClick={operadores} value="+">+</button>
        <button className="pink" onClick={operadores} value="-">-</button>
        <button className="pink" onClick={operadores} value="X">X</button>
        <button className="pink" onClick={operadores} value="/">/</button>
        <button className="pink" onClick={calculate}>=</button>
    </div>
    </Container>
    </div>
  )

}
