import "./App.css";
import {useState} from "react";

function App() {
  const [message,setMessage] = useState("")
  const [showMessage,setShowMessage] = useState("Greeting Message")

  console.log(message)

  function handleClick() {
    setShowMessage(message)
  }

  return (
    <div className="App">
      <div className="greeting-container">{showMessage}</div>
      <div className="input-container">
        <label htmlFor="greeting-message">New Greeting Message</label>
        <input id="greeting-message" type="text" value={message} onChange={(e) => setMessage(e.target.value)} />
      </div>

      <div className="buttons">
        <button onClick={handleClick}>Update text</button>
      </div>
    </div>
  );
}

export default App;
