const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/leaderboard',(req,res)=>{res.json([{username:'Alice',score:120},{username:'Bob',score:95}]);});
app.get('/api/store',(req,res)=>{res.json([{id:1,name:'Double Points',description:'Double healthy points',price:50}]);});
app.post('/api/signup',(req,res)=>{res.json({token:'demo-token',username:req.body.username});});
app.post('/api/login',(req,res)=>{res.json({token:'demo-token',username:req.body.username});});

const PORT=4000; app.listen(PORT,()=>console.log('Server running on',PORT));
