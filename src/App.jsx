

import { useDispatch, useSelector } from 'react-redux'
import './App.css'
import { toggle } from './themeReducer'

function App() {
 
  const theme=useSelector((state)=>state.theme.mode)
  const dispatch=useDispatch()
  return (
    <div style={{textAlign:'center',backgroundColor:theme==="light" ? "whitesmoke" : "black",height: "100vh"}}
    
    >  
    <h1 style={{color:theme==="light" ? "black" : "whitesmoke"}}>THEME SWITCHER</h1> <br/><br/>
    <button 
    style={{backgroundColor:theme==="light"?"black":'whitesmoke',color:theme==="light" ? "whitesmoke" :"black", borderRadius:"6px", width:"80px",height:"25px"}}
    onClick={()=>dispatch(toggle())}
    >
       Switch
   </button>
    </div>
  )
}

export default App
