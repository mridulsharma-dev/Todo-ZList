import express from "express";
import { collectionName, connection } from "./dbconfig.js";
import cors from 'cors'
import { ObjectId } from "mongodb";
import jwt from'jsonwebtoken'
import cookieParser from "cookie-parser";
const app = express();

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));
app.use(cookieParser());

// signup api using jwt token 

app.post("/signup",verifyJWTToken,async(req,res)=>{
    const userData=req.body;
if(userData.email && userData.password){
    const db=await connection();
    const collection=db.collection('users');
    const result=await collection.insertOne(userData);

    // users is basically the new colllection we created
    if(result){
         jwt.sign(userData,'Google',{expiresIn:'5d'},(error,token)=>{
        res.send({success:true,
            msg:'signup done',
            token:token
        })
    })
    }
}

else{
    res.send({
        msg:'signup failed',
        success:false
    })
}
})

// login api using jwt Token
app.post("/login",verifyJWTToken,async(req,res)=>{
    const userData=req.body;
if(userData.email && userData.password){
    const db=await connection();
    const collection=db.collection('users');
    const result=await collection.findOne({email:userData.email,password:userData.password});

    // users is basically the new colllection we created
    if(result){
         jwt.sign(userData,'Google',{expiresIn:'5d'},(error,token)=>{
        res.send({success:true,
            msg:'login done',
            token:token
        })
    })
    }
    else{
         res.send({
        msg:'user not found',
        success:false
    })
    }
}

else{
    res.send({
        msg:'login failed',
        success:false
    })
}
})

// Add task
app.post("/add-task", verifyJWTToken,async (req, res) => {
    const db = await connection();
    const collection = db.collection(collectionName);
    const result = await collection.insertOne(req.body);
    if(result){
        res.send({message:"new task added",success:true,result})
    }else{
        res.send({message:"task not added",success:false})
    }
});

// To display task on UI


// to delete task
app.delete("/delete/:id", verifyJWTToken,async (req, res) => {
    const db = await connection();
    const collection = db.collection(collectionName);
    const id=req.params.id
    const result = await collection.deleteOne({_id:new ObjectId(id)})
    // here _id because check the momgodb the id there is like _id:54644747474 
    if(result){
        res.send({message:"task deleted",success:true,result})
    }else{
        res.send({message:"error",success:false})
    }
});

// display title and discription on input field of update.jsx
app.get("/task/:id", verifyJWTToken,async (req, res) => {
    const db = await connection();
    const collection = db.collection(collectionName);
    const id=req.params.id
    const result = await collection.findOne({_id:new ObjectId(id)})
    // here _id because check the momgodb the id there is like _id:54644747474 
    if(result){
        res.send({message:"task updated",success:true,result})
    }else{
        res.send({message:"error",success:false})
    }
});

// update task
app.put("/update/:id", verifyJWTToken,async (req, res) => {
    const db = await connection();
    const collection = db.collection(collectionName);
    const id = req.params.id;   
    const {_id,...fields}=req.body;
    const update={$set:fields}
    const result = await collection.updateOne({_id:new ObjectId(id)},update)
    // here _id because check the momgodb the id there is like _id:54644747474 
    if(result){
        res.send({message:"task updated",success:true,result})
    }else{
        res.send({message:"error",success:false})
    }
});


app.get("/tasks", verifyJWTToken, async (req, res) => {
    const db = await connection();
    console.log("cookies test",req.cookies['token'])
    const collection = db.collection(collectionName);
    const result = await collection.find(req.body).toArray();
    if(result){
        res.send({message:"task list fetched",success:true,result})
    }else{
        res.send({message:"error",success:false})
    }
});

// delete multiple task
app.delete("/delete-multiple/",verifyJWTToken, async (req, res) => {
    const db = await connection();
    const collection = db.collection(collectionName);
    const Ids=req.body
    const deleteTaskIds=Ids.map((item)=>new ObjectId(item))
    const result = await collection.deleteMany({_id:{$in:deleteTaskIds}})
    // here _id because check the momgodb the id there is like _id:54644747474 
    if(result){
        res.send({message:"tasks deleted",success:true,})
    }else{
        res.send({message:"error",success:false})
    }
});


// middleware
function verifyJWTToken(req,res,next){
    const token=req.cookies['token']
    jwt.verify(token,'Google',(error,decoded)=>{
        if(error){
            return res.send("invalid token")
        }
        next()
    })
}


app.listen(4500, () => {
    console.log("Server running on port 4500");
});
