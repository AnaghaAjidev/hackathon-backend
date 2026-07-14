const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const app = express()

app.use(cors())
app.use(express.json())

mongoose.connect("mongodb://anaghaajidev:Anagha23@ac-agnsoij-shard-00-00.lk3iujt.mongodb.net:27017,ac-agnsoij-shard-00-01.lk3iujt.mongodb.net:27017,ac-agnsoij-shard-00-02.lk3iujt.mongodb.net:27017/course_db?ssl=true&replicaSet=atlas-bjgzxl-shard-0&authSource=admin&appName=Cluster0").then(
    () => {
        console.log("MongoDB created")
    }
).catch(
    (error) => {
        console.log(error)
    }
)

const Team = mongoose.model("Teams",new mongoose.Schema(
    {
        team_id : String,
        team_name : String,
        leader_name : String,
        leader_email : String,
        leader_phone : String,
        college_name : String,
        no_of_members : String,
        project_title : String,
        problem_track : String,
        tech_stack : String,
        mentor_name : String,
        reg_date : String,
        tableStation_no: String
    }
))

app.post("/add_team",async(req,res)=>{
    await Team.create(req.body)
    res.json({"status":"success"})
})

app.post("/view_team", async (req, res) => {
    const teams = await Team.find()
    res.json(teams)
})

app.listen(3000,()=>{
    console.log("server started")
})