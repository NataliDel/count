import "./App.css";
import { useState, useRef } from "react";

function Button() {
  const [stateCount, setStateCount] = useState(0);
  const buttonRef = useRef();
  // const [stateCounter, setStateCounter] = useState(0);

  function onHandleClick() {
    setStateCount(stateCount + 1);
    console.log(buttonRef);
    // setStateCounter(stateCounter + 1);
  }

  return (
    <button ref={buttonRef} onClick={onHandleClick}>
      {stateCount}
    </button>
  );
}

function Input({ inputValue, handleInputChange, handleCheckboxChange }) {
  return (
    <div>
      <input onChange={handleCheckboxChange} type="checkbox" />
      <input onChange={handleInputChange} />
      {inputValue}
    </div>
  );
}

function App() {
  const [inputValue, setInputValue] = useState(" ");
  const [checkboxValue, setCheckboxValue] = useState(false);

  function handleInputChange(changeEvent) {
    console.log(changeEvent.target.value);
    setInputValue(changeEvent.target.value);
    console.log(inputValue);
  }

  function handleCheckboxChange(changeEvent) {
    console.log(changeEvent.target.checked);
    setInputValue(changeEvent.target.checked);
    console.log(inputValue);
  }
  return (
    <div className="App">
      <Button />
      <Input handleInputChange={handleInputChange} inputValue={inputValue} />
    </div>
  );
}

export default App;
