const express=require('express')
const router=express.Router()
router.use(express.json())


let userData=[{ id:1,image_name:"wow",image_url:"second",image_details:"fourth"},
    { id:2,image_name:"apple",image_url:"apple red",image_details:"red big apple"},
    { id:3,image_name:"orange",image_url:"orange orange",image_details:"fourth orange"}
]
router.get('/',(req,res)=>{
    res.json(userData)
})
router.post('/insert',(req,res)=>{
    const newUser=(req.body);
    userData.push(req.body);
    res.send(newUser)
    
})
router.put('/:id',(req,res)=>{
    const userId=parseInt(req.params.id);
    const updatedUser=req.body;
    const user=userData.find(user=>user.id===userId);
    if(user){
        Object.assign(user,updatedUser)
        res.status(200).send({message:"updated successfully", data:updatedUser})
    }else{
        res.status(401).send("user not found")
    }
});

router.delete('/:id',(req,res)=>{
    const userId=parseInt(req.params.id);
    const index=userData.findIndex(user=>user.id===userId)
    if(index!==-1){
        userData.splice(index,1)
        res.send("Deleted Successfully")
    }else{
        res.status(401).send({message:"deletion not happened"})
    }
});

module.exports=router