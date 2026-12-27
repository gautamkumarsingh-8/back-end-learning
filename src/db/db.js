const mongoose = require('mongoose')

async function connectDB() {

    await mongoose.connect("mongodb+srv://gautamsingh802114_db_user:k7RLClzVh4BUxxjg@cluster0.ckroo0y.mongodb.net/notes")
    console.log("connect to DB")

}

module.exports = connectDB;
