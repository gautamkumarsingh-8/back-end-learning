const express = require("express");
const noteModle = require("./models/note.model")

const app = express()

app.use(express.json());


// notes =  title , description 

//Post Data Send kar rah hai ok  !

app.post("/notes", async (req, res) => {

    try {


        const data = req.body;
        await noteModle.create({
            title: data.title,
            description: data.description
        })
        res.status(201).json({
            message: "note create successfully !"
        });
    } catch (error) {
        console.log("error", error.message)
    }
})

//Get karne ke liye api create karnge ham 

app.get("/notes", async (req, res) => {
    const notes = await noteModle.find()

    res.status(200).json({
        message: "Data is Fatch",
        notes: notes
    })
})

// Data Delete Karne ke liye use karete hai !


app.delete("/notes/:id", async (req, res) => {
    const id = req.params.id
    await noteModle.findOneAndDelete({
        _id: id
    })
    res.status(200).json({
        message: "Delete Successfully"

    })
})

// Update karne ke liye use 

app.patch("/notes/:id", async (req, res) => {
    const id = req.params.id
    const description = req.body.description

    await noteModle.findOneAndUpdate({
        _id: id
    }, {
        description: description
    })

    res.status(200).json({
        message: "Update Successfully "
    })
})
module.exports = app;