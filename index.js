const express =require('express')
const PORT=3000;
const app=express();
app.use(express.json())//parse jaison

app.get("/", (req,res) => {
    res.json(message"welcome ")

})

app.listen(PORT,()=>{
console.log(`sucess,running in http://locahost:${PORT}`)
})
