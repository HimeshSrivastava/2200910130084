import express from 'express';
import Connect from './connection/connect.js';
import UrlRouter from './routes/UrlRoutes.js';
import dotenv from 'dotenv'

dotenv.config();

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.json("express server is running");
});

app.use('/', UrlRouter);

const startServer = async () => {
  await Connect();
  app.listen(process.env.PORT,(req,res)=>{
    console.log(" Express server is running on port 3000");
  });
};

startServer();
