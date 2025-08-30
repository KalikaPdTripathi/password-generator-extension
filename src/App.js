
import { use, useCallback, useEffect, useRef, useState } from 'react';
import './App.css';

function App() {
  const[password, setpassword]=useState("");
  const[numberAllowed,setnumberAllowed]=useState(false);
  const[characterAllowed, setcharacterAllowed] = useState(false);
  const[length, setlength] = useState(8);
// useRef hook
const passwordRef =useRef(null);
  const passGenerator = useCallback(()=>{
     let pass="";
     let str="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

     if(numberAllowed) str=str+"0123456789"

     if (characterAllowed) str=str+"!@#$%&*()_-?,.~"

     for(let i=1;i<=length;i++)
     {
      let char=Math.floor(Math.random() * str.length);
      pass+=str.charAt(char);
     }

     setpassword(pass);
  },[length,numberAllowed,characterAllowed,setpassword])
useEffect(()=>{
  passGenerator()
},[length, numberAllowed, characterAllowed,passGenerator]);

const  copyPasswordToClipboard = useCallback(()=>{
  passwordRef.current?.select()
  window.navigator.clipboard.writeText(password)
},[password])
  return (
    <div className='bg-black h-screen w-full py-20'>
    <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3  text-orange-500 bg-gray-700">
      <h1 className='text-white text-center my-3'>Password Generator</h1>
      <div className='flex shadow rounded-lg overflow-hidden mb-4'>
        <input
        type="text"
        value={password}
        className='outline-none w-full px-3 py-1'
        placeholder='password'
        readOnly
        ref={passwordRef}
        />
        
        <button 
        onClick={copyPasswordToClipboard}
        className='outline-none text-white bg-blue-700 px-1 py-3 shrink-0'>copy</button>
      </div>
      <div className='flex gap-x-2 etxt-sm'>
        <div className='flex items-center gap-x-1'>
          <input
          type="range"
          min={8}
          max={20}
          value={length}
          className='cursor-pointer'
          onChange={(e)=> {setlength(Number(e.target.value))}}/>
            <label>Length:{length}</label>
        </div>
        <div className='flex items-center'>
          <input 
          type="checkbox"
          defaultChecked={numberAllowed}
          id="numberInput"
          onChange={()=>{ 
            setnumberAllowed((prev)=> !prev)
          }
        }
        />
        <label htmlFor="numberInput">Numbers</label>
        </div>
        <div className='flex items-center'>
          <input 
          type="checkbox"
          defaultChecked={characterAllowed}
          id="characterInput"
          onChange={()=>{ 
            setcharacterAllowed((prev)=> !prev)
          }
        }
        />
        <label htmlFor="characterInput">Character</label>
        </div>
      </div>
    </div>
    </div>
  );
}

export default App;
