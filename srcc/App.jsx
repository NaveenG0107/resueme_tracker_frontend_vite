import { useState } from 'react';
import './App.css'

function App() {
  const [value, setValue] = useState('');
  return (
    <div className="text-2xl font-bold bg-black text-white p-4 md:bg-white md:text-black">
      Hello World
    </div>
  )
}

export default App
