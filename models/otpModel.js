const mongoose = require("mongoose");

const otpSchema = mongoose.Schema({

   type:{

    type: String,
    required: true 
   },
   
   user_id:{

    type: String,
    ref : "user"
   },
   
   otp:{

    type: String,
    required: true 
   },

   expired_at: {
      type: Date
   }
   
 },  { timestamps : true 

});

const otpModel = mongoose.model("otp", otpSchema);

module.exports = otpModel