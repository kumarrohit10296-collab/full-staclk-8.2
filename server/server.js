const express=require('express');
const jwt=require('jsonwebtoken');
const cors=require('cors');
const app=express();
app.use(express.json());
app.use(cors());

const SECRET="secret123";

app.post("/login",(req,res)=>{
  const token=jwt.sign({user:"rohit"},SECRET,{expiresIn:"1h"});
  res.json({token});
});

app.get("/protected",(req,res)=>{
  const auth=req.headers.authorization;
  if(!auth) return res.status(401).json({msg:"no token"});
  try{
    jwt.verify(auth.split(" ")[1],SECRET);
    res.json({msg:"Protected data success"});
  }catch(e){res.status(401).json({msg:"invalid token"})}
});

app.listen(4000);