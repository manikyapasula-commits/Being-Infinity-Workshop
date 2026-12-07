const express= require("express");
const app = express();
app.use(express.static("frontend"));
app.use(express.json());
const port =3000||process.env.PORT;
const users =[
    {
        "id":1,
        "name":"John Doe",
        "image":"john.png",
        "gender":"Male"
    },

    {
        "id":2,
        "name":"Jane Doe",
        "image":"jane.png",
        "gender":"Female"
    }
   
]
var newid=3;
app.get("/api/users",function(req,res){
    if(users.length===0){
        res.status(200).json({
            "message":"0 users not found"
        });
    }
    res.status(200).json(users);
});
function findIndex(id){
    for(var i=0;i<users.length;i++){
        if(users[i].id == id){
            return i;
        }
    }return -1;
}

app.get("/api/users/:id",function(req,res){
    var id = Number(req.params.id);
    var index=findIndex(id);
    if(index==-1){
        res.status(400).json({"message":"user not found"});
    }
    return res.status(200).json(users[index]);
});

app.post("/api/users",function(req,res){
    const newuser={
        "id":"newid",
        "name":req.body.name,
        "gender":req.body.gender,
        "image":req.body.image
    };
    users.push(newuser);
    return res.status(201).json({
        "message":"user created successfully",
        newuser
    });
});

app.patch("/api/users/:id",function(req,res){
    var id =Number(req.params.id);
    var index=findIndex(id);
    if (index==-1){
        return req.status(404).json({
            "message":"User not found"
        });
    }
    if(req.body.name){
        users[index].name=req.body.name;
    }
    if(req.body.gender){
        users[index].gender=req.body.gender;
    }
    if(req.body.image){
        users[index].image=req.body.image;
    }
    return res.status(200).json({
        "message":"User updated successfully",
        "updated user": users[index]
    });
})
app.delete("/api/users/:id",function(req,res){
      var id=Number(req.params.id);
      var index=findIndex(id);
      if(index==-1){
          res.status(404).json({"message":"user not found"});
      }
      const deleteUser = users[index];
      users.splice(index,1);
      return res.status(200).json({"message":"user deleted successfully","Deleted user":deleteUser})
   });
app.listen(port,function (){
    console.log("Server is running on Port: http://localhost:"+port);
});