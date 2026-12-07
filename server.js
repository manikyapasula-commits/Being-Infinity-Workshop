const express= require("express");
const app = express();
app.use(express.static("frontend"));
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

app.get("/api/users",function(req,res){
    res.status(200).json(users);
})

app.listen(port,function (){
    console.log("Server is running on Port: http://localhost:"+port);
});