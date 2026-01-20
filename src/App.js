import { useState } from "react";
import Button from "./components/Button";
import Input from "./components/Input";
import { Container, Content, Keys } from "./styles";

function App() {
  const [currentNumber, setCurrentNumber] = useState("0")
  const [firstNumber, setFirstNumber] = useState("0")
  const [operator, setOperator] = useState("")
  const [typingSecondNumber, setTypingSecondNumber] = useState(false)

  const handleAddNumber = number => {
    setCurrentNumber(prev => {
      if (number === ".") {
        return (prev + (!prev.includes(number) ? number : ""))
      }

      if (prev === "0") {
        return number
      }

      if (operator && typingSecondNumber) {
        setTypingSecondNumber(false)
        return number
      }

      return prev + number
    })
  }

  const handleClear = () => {
    setCurrentNumber("0")
    setFirstNumber("0")
    setOperator("")
    setTypingSecondNumber(false)
  }

  const handleSum = () => {
    if (operator && operator !== "+") {
      handleEquals()
      setOperator("+")
      return
    }

    setOperator("+")

    if (firstNumber === "0") {
      setFirstNumber(currentNumber)
      setTypingSecondNumber(true)
      return
    }

    const sum = String(Number(firstNumber) + Number(currentNumber))

    setCurrentNumber(sum)
    setFirstNumber(sum)
    setTypingSecondNumber(true)
  }

  const handleSubtract = () => {
    if (operator && operator !== "-") {
      handleEquals()
      setOperator("-")
      return
    }

    setOperator("-")

    if (firstNumber === "0") {
      setFirstNumber(currentNumber)
      setTypingSecondNumber(true)
      return
    }

    const subtraction = String(Number(firstNumber) - Number(currentNumber))

    setCurrentNumber(subtraction)
    setFirstNumber(subtraction)
    setTypingSecondNumber(true)
  }

  const handleMultiply = () => {
    if (operator && operator !== "x") {
      handleEquals()
      setOperator("x")
      return
    }

    setOperator("x")

    if (firstNumber === "0") {
      setFirstNumber(currentNumber)
      setTypingSecondNumber(true)
      return
    }

    const product = String(Number(firstNumber) * Number(currentNumber))

    setCurrentNumber(product)
    setFirstNumber(product)
    setTypingSecondNumber(true)
  }

  const handleDivide = () => {
    if (operator && operator !== "/") {
      handleEquals()
      setOperator("/")
      return
    }

    setOperator("/")

    if (firstNumber === "0") {
      setFirstNumber(currentNumber)
      setTypingSecondNumber(true)
      return
    }

    if (currentNumber === "0") {
      setFirstNumber("0")
      setOperator("")
      setTypingSecondNumber(false)
      setCurrentNumber("Erro")
      return
    }

    const quotient = String(Number(firstNumber) / Number(currentNumber))

    setCurrentNumber(quotient)
    setFirstNumber(quotient)
    setTypingSecondNumber(true)
  }

  const handleEquals = () => {
    if (firstNumber !== "0" && currentNumber !== "0" && operator) {
      switch (operator) {
        case "+":
          handleSum()
          break

        case "-":
          handleSubtract()
          break

        case "x":
          handleMultiply()
          break

        case "/":
          handleDivide()
          break

        default:
          break
      }

      setFirstNumber("0")
      setOperator("")
    }
  }

  console.log(firstNumber, currentNumber, operator)

  return (
    <div className="App">
      <Container>
        <Content>
          <Input value={currentNumber} />
          <Keys>
            <Button label="c" onClick={handleClear} />
            <Button label="/" onClick={handleDivide} />
            <Button label="x" onClick={handleMultiply} />
            <Button label="-" onClick={handleSubtract} />
            <Button label="7" onClick={() => handleAddNumber("7")} />
            <Button label="8" onClick={() => handleAddNumber("8")} />
            <Button label="9" onClick={() => handleAddNumber("9")} />
            <Button label="+" onClick={handleSum} />
            <Button label="4" onClick={() => handleAddNumber("4")} />
            <Button label="5" onClick={() => handleAddNumber("5")} />
            <Button label="6" onClick={() => handleAddNumber("6")} />
            <Button label="=" onClick={handleEquals} />
            <Button label="1" onClick={() => handleAddNumber("1")} />
            <Button label="2" onClick={() => handleAddNumber("2")} />
            <Button label="3" onClick={() => handleAddNumber("3")} />
            <Button label="." onClick={() => handleAddNumber(".")} />
            <Button label="0" onClick={() => handleAddNumber("0")} />
          </Keys>
        </Content>
      </Container>
    </div>
  );
}

export default App;
