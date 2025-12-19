const express=require('express');
const fs=require("fs");
const app=express();
app.use(express.json());
let users=[];
app.post('/POST/user',(req,res,next)=>{
    const {name,email,age}=req.body;
    console.log({name,email,age});
    const checkUserExist=users.find(user=>{
        return user.email==email
    })
    if(checkUserExist){
        return res.status(409).json({message:"Email already Exist"})
    }
    users.push({id:users.length+1,name,email,age});
    fs.writeFileSync("./users.json",JSON.stringify(users))
    return res.status(201).json({message:"User added successfully"});
})

app.get('/GET/user/getByName',(req,res,next)=>{
    users=JSON.parse(fs.readFileSync("./users.json","utf-8"));
    const {name}=req.query;
    const user=users.find(user=>user.name==name)
    if(!user){
        return res.json({message:"User name not found"})
    }
    return res.json({user})
})

app.get('/GET/user/getByAge',(req,res,next)=>{
    users=JSON.parse(fs.readFileSync("./users.json","utf-8"));
    const {minAge}=req.query;
    let usersAge=[];
    usersAge=users.filter(user=>user.age>=minAge)
    if(!usersAge){
        return res.json({message:"Not found the user"})
    }
    return res.json({usersAge})
})

app.get('/GET/user/:id',(req,res,next)=>{
    users=JSON.parse(fs.readFileSync("./users.json","utf-8"));
    const user=users.find((user)=>{ return user.id==req.params.id})
    console.log(user);
    if(!user){
        return res.json({message:"User id not found"})
    }
    return res.json({user})
})

app.get('/GET/users',(req,res,next)=>{
    users=JSON.parse(fs.readFileSync("./users.json","utf-8"));
    return res.json({users})
})


 app.patch('/PATCH/user/:id',(req,res,next)=>{
    users=JSON.parse(fs.readFileSync("./users.json","utf-8"));
    const user=users.find((user)=>{ return user.id==req.params.id})
    if(!user){
        return res.json({message:"User id not found"})
    }
    const updatedData=req.body;
    const userIndex=users.findIndex(user=>user.id==req.params.id);
    users[userIndex]={...users[userIndex],...updatedData}   
    //const theUpdatedData=users[userIndex];   
    fs.writeFileSync('./users.json',JSON.stringify(users));
    return res.json({message:`The user ${(Object.keys(updatedData))} updated successfully`})
})

app.delete('/DELETE/user/:id',(req,res,next)=>{
    users=JSON.parse(fs.readFileSync("./users.json","utf-8"));
    const user=users.find((user)=>{ return user.id==req.params.id})
    if(!user){
        return res.json({message:"User id not found"})
    }      
    const undeletedUsers=users.filter(user=>user.id!=req.params.id);
    console.log(undeletedUsers);     
    fs.writeFileSync('./users.json',JSON.stringify(undeletedUsers));
    return res.json({message:"User deleted successfully"});
})

app.listen(3000,()=>{
    console.log("Server is created, Done");
})
