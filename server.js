const express= require("express");
const app = express();
app.use(express.static("frontend"));
const port =3000||process.env.PORT;

app.listen(port,function (){
    console.log("Server is running on Port: http://localhost:"+port);
});