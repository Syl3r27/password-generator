import './App.css'
import {useState,useCallback,useEffect,useRef} from 'react'


function App() {
  const [length,setLength] = useState(8) 

  const [numberAllowed,setNumberAllowed] = useState(false)

  const [charAllowed,setCharAllowed] = useState(false)

  const [password,setPassword] = useState("")

    //! useRef Hook
    const passRef = useRef(null)

  const passWordGenerator = useCallback(()=>{
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if(numberAllowed) str+="0123456789"
    if(charAllowed) str+="!@#$%^&*(){}[];:?.><`~"

    for(let i = 0; i<=length;i++){
      let char = Math.floor(Math.random() * str.length + 1)

      pass += str.charAt(char)

    }

    setPassword (pass)


  },[length,numberAllowed,charAllowed,setPassword])

  const copyPasswordToClipboard = useCallback(()=>{
    passRef.current?.select();
    passRef.current?.setSelectionRange(0,100)
    window.navigator.clipboard.writeText(password)
  },[password])

  useEffect(()=>{passWordGenerator()},[length,numberAllowed,charAllowed,passWordGenerator])
  return (
    <>
      <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-6 py-8 my-8 text-white bg-gray-700'>
          <h1 className='text-white text-center my-3'>Password Generator</h1>
          <div className='flex shadow rounded-lg overflow-hidden mb-4  bg-gray-200'>
            <input
              type="text"
              value={password}
              className='outline-none w-full py-3 px-3 text-black'
              placeholder='password'
              readOnly
              ref={passRef}
            />
            <button 
            onClick={copyPasswordToClipboard}
            className='outline-none cursor-pointer  bg-sky-500 hover:bg-sky-700 rounded-lg px-8 py-2 '>Copy</button>
          </div>
          <div className='flex text-sm gap-x-2'>
            <div className='flex items-center gap-x-1'>
              <input
                type='range'
                min={6}
                max={100}
                value={length}
                className='cursor-pointer'
                onChange={(e)=>{setLength(e.target.value)}}
              />
              <label>Length : {length}</label>
            </div>
            <div className='flex items-center gap-x-1'>
                <input 
                type="checkbox"
                defaultChecked={numberAllowed}
                id = "numberInput"
                onChange={()=>{
                  setNumberAllowed((prev)=>!prev)
                }}
                 />
                 <label htmlFor='numberInput'>Numbers</label>
            </div>
            <div className='flex items-center gap-x-1'>
                <input 
                type="checkbox"
                defaultChecked={charAllowed}
                id = "charInput"
                onChange={()=>{
                  setCharAllowed((prev)=>!prev)
                }}
                 />
                 <label htmlFor='charInput'>Characters</label>
            </div>

            

          </div>
      </div>
    </>
  )
}

export default App
