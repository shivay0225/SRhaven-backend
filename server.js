const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
require("dotenv").config();
require("./database/index");

const  app = express();
app.use(express.json());
app.use(bodyParser.urlencoded({extended:true}));
app.use(cors());

const Authroutes = require("./routes/Authroutes")
app.use("/auth" , Authroutes);

app.get("/" , (req,res) => {
 
 return res.send("api is working");

});

const HOST  = process.env.HOST;
const PORT = process.env.PORT;

app.listen(PORT, HOST, () => {
  console.log(`api is working on http://${HOST}:${PORT}`);
});


