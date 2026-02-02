const userModel = require("../models/userModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { generateotp, verifyOtp } = require("../utils/otphandler");
const { Sendmail } = require("../services/mails");
const registerTokenModel = require("../models/registerToken");



const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const Exist = await userModel.findOne({ email })
    if (!Exist) {
      throw new Error("user not exist")
    }
    const comparepass = await bcrypt.compare(password, Exist.password)


    if (!comparepass) {

      throw new Error("user not found")
    }
    const otp = await generateotp("login", email)


    const message = `your 6 digit otp is here :${otp.otp.otp}`

    await Sendmail(email, "login otp", message)



    return res.status(200).json({ status: true, message: "login succsess", data: otp.data });



  } catch (error) {
    return res.status(500).json({ status: false, message: error.message });
  };
}


const register = async (req, res) => {

  try {

    const { firstname, lastname, email, password } = req.body;

    const Exist = await userModel.findOne({ email });

    if (firstname == "" && lastname == "" && email == "" && password == "") {
      throw new Error("Required filled empty!")
    }

    if (Exist) {
      throw new Error("user already exist")
    }



    const hashpassword = await bcrypt.hash(password, 16);
    const userdata = {
      firstname,
      lastname,
      email,
      password: hashpassword
    }

    var existRecord = await registerTokenModel.findOne({ email })
    if (existRecord) {
      existRecord.data = userdata;

    } else {
      existRecord = new registerTokenModel({
        email,
        data: userdata
      })
    }
  

    existRecord.save();


    const otp = await generateotp("register", email);
    //  console.log("OTP full object:", otp);

    const message = `your 6 digit otp is here :${otp.otp.otp}`
    await Sendmail(email, "register otp", message)
    return res.status(200).json({ status: true, message: "Register otp sent on you email", data: otp.data });
  }

  catch (error) {
    return res.status(500).json({ status: false, message: error.message });
  }

}



const verifyotp = async (req, res) => {

  try {
    const { type, email, otp } = req.body;

    if (type == "" && otp == "") {
      throw new Error("Required filled empty!")
    }

    const Existotp = await verifyOtp(type, email, otp);

    if (Existotp.status == false) {

      throw new Error(Existotp.message)

    }

    if (type == "register") {

      const Exist = await registerTokenModel.findOne({email});

      const user = new userModel(Exist.data);
      user.save();
      await registerTokenModel.findOneAndDelete({_id : Exist._id});

    }

    return res.status(200).json({ status: true, message: Existotp.message})


  } catch (error) {

    return res.status(500).json({ status: false, message: error.message })

  }


}

  const resendOtp = async (req,res) =>{

    const {email,type} = req.body;
    if(!email || !type){
    
      return res.status(200).json({  message: "All fields are required"})
    }
  try {
        
        const result = await generateotp(type,email);
        

    if (!result?.otp) {
      console.log("reuslt:", result)
      return res.status(500).json({
        status: false,
        message: "OTP generation failed"
      });
    }

    console.log("mess:", result)
    // ✅ SEND EMAIL (IMPORTANT)
    await Sendmail(email, result.otp);
        
      return res.status(200).json({ status: true, message:"OTP Sent Successfully" , data: result})
        
      } catch (error) {
        
        console.log('resend opt error:', error)
      return res.status(500).json({ status: false, message:error.message})
      }

  }



const forgotPassword = async (req, res) => {
  const { email } = req.body;

  try {
    const Exist = await userModel.findOne({ email: email })


    if (Exist) {
      const token = jwt.sign(Exist.toObject(), 'forgotpasswordkey');
      const message = `<p>Your forgot password link : <br/> <a href="http://localhost:5173/resetpassword/${token}">Click to forgot</a><p>`;
      await Sendmail(Exist.email, "Your Forgot Password Request", message)

    }


    return res.json({ status: true, message: "if found your email then you will receive forgot password link?" })

  } catch (error) {

  }
}

const resetPassword = async (req, res) => {
  const { token, password } = req.body;

  try {

    if (token) {
      const user = jwt.verify(token, 'forgotpasswordkey');
      const Exist = await userModel.findById(user._id)
      if (!Exist) {
        throw new Error("user not exist")
      }

      const hashpassword = await bcrypt.hash(password, 16);
      Exist.password = hashpassword;
      Exist.save()
      const message = `<p>Your password reseted<p>`;
      await Sendmail(Exist.email, "Your Password Changed", message)

    }


    return res.json({ status: true, message: "pass changed" })

  } catch (error) {
    return res.json({ status: false, message: error.message });
  }
}



module.exports = {
  login,
  register,
  verifyotp,
  forgotPassword,
  resetPassword,
  resendOtp
}