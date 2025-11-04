import {useState} from 'react';

export default function App(){
  const[token,setToken]=useState("");
  const api="http://localhost:4000";

  const login=async()=>{
    const r=await fetch(api+"/login",{method:"POST"});
    const d=await r.json();
    setToken(d.token);
  }

  const protectedCall=async()=>{
    const r=await fetch(api+"/protected",{headers:{Authorization:"Bearer "+token}});
    const d=await r.json();
    alert(JSON.stringify(d));
  }

  return <div style={{padding:30}}>
    <h3>JWT Protected Route</h3>
    <button onClick={login}>Login get Token</button><br/><br/>
    {token && <button onClick={protectedCall}>Call Protected</button>}
  </div>
}