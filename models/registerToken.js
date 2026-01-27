const mongoose = require("mongoose");

const registerTokenSchema = mongoose.Schema({
  
    email:{
    type: String,
    required: true 
   },
   
   data:{
    type: Object,
    required: true 
   },
   
 },  { timestamps : true 

});

const registerTokenModel = mongoose.model("registerToken",registerTokenSchema);

module.exports = registerTokenModel;