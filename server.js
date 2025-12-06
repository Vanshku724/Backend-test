const express = require('express')
const dotenv = require('dotenv')
const cors = require('cors')
dotenv.config()
const connectDb = require('./config/db.js')
const app = express()
const authRoutes = require('./routes/auth.js')
const noteRoutes = require('./routes/notes.js')

app.use(cors());
app.use(express.json());

connectDb();
app.use("/", authRoutes);
app.use("/notes", noteRoutes);

const PORT = process.env.PORT
app.listen(PORT , ()=>{
    console.log(`Serve in running on https://localhost :: ${PORT}`)
})
