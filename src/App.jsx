import { useState } from 'react'
import './App.css'

// USED WEB3FORMS FOR E-MAIL CONNECTION
// used web3forms
function App() {
  const [count, setCount] = useState(0)

  const [result, setResult] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    formData.append("access_key", "eeda37d9-e108-4a89-87a3-84d4759d7015");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();
    setResult(data.success ? "Success!" : "Error");
  };

  return (
    <>
    <div className='navbar'>
      <div className='logo'>
        <img src="https://imgs.search.brave.com/HngEob1uYL-W7zT_9YlC1MtwwMCpaHBY-26_yZaaPN4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNTUv/MjM0LzEzOS9zbWFs/bC9mLW91dGxpbmUt/bG9nby1kZXNpZ24t/c3VpdGFibGUtZm9y/LWNvbXBhbmllcy1n/YW1lcnMtb3ItdC1z/aGlydC1kZXNpZ25z/LW11Z3MtaGF0cy1h/bmQtc28tb24tdGhp/cy1kZXNpZ24tYWxz/by1sb29rcy1taW5p/bWFsaXN0LWFlc3Ro/ZXRpYy1wcm9mZXNz/aW9uYWwtc3BvcnR5/LXVuaXF1ZS1hbmQt/b2YtY291cnNlLXZl/cnktY29vbC12ZWN0/b3IuanBn" alt="" />
      </div>
      <div className='list'>
        <div>home</div>
        <div>about</div>
        <div>contact</div>
      </div>
    </div>
    <form onSubmit={onSubmit} className='container'>
      <input type="text" placeholder='Name' name="name" className='pad' required/>
      <input type="email" placeholder='email' name="email" className='pad' required/>
      <textarea name="message" placeholder='message' className='pad pad2' required></textarea>
      <button type="submit" className='but'>Submit</button>
      <p>{result}</p>
    </form>
    </>
    
  )
}

export default App
