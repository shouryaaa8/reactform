import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    formData.append("access_key", "eeda37d9-e108-4a89-87a3-84d4759d7015");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();
    setResult(data.success ? "Success!" : "Error");
  };

  return (
    <form onSubmit={onSubmit} className='container'>
      <input type="text" placeholder='Name' name="name" className='pad' required/>
      <input type="email" placeholder='email' name="email" className='pad' required/>
      <textarea name="message" placeholder='message' className='pad pad2' required></textarea>
      <button type="submit" className='but'>Submit</button>
      <p>{result}</p>
    </form>
  )
}

export default App
