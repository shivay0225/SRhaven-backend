const mongoose = require("mongoose");

const otpSchema = mongoose.Schema({

   type:{

    type: String,
    required: true 
   },
   
   email:{
    type: String,
   },
   
   otp:{
    type: String,
    required: true 
   },

   expired_at: {
      type: Date,
      index : {expires : 0}
   }
   
 },  { timestamps : true 

});

const otpModel = mongoose.model("Otp", otpSchema);

module.exports = otpModel