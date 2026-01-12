const mongoose = require("mongoose");
require("dotenv").config();

try {
    

    if(!process.env.MONGO_URL) {
         throw new  Error ("api is not working ")

    }

    mongoose.connect(process.env.MONGO_URL);

    const db = mongoose.connection;

    db.on("error" , (error)=>{

         throw new Error(error);

    })

    db.once("open" , () => {

      console.log("database is connected");

    })
}
 catch (error) {

      console.log(error);

}