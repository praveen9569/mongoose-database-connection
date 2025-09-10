import express from "express";
import 'dotenv/config';
import userRouter from './routes/user.routes.js';
import {connectMongoDb} from './connection.js';
const app = express();
const PORT = 3000 || process.env.PORT;

app.use(express.json());
connectMongoDb(process.env.MONGO_URL).then(()=>(console.log("MongoDB connected"))).catch((err)=>console.log(err));
app.use('/user',userRouter);

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
})