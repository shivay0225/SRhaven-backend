const userModel = require("../models/userModel");
const bcrypt  = require("bcryptjs");
const jwt  = require("jsonwebtoken");
const {generateotp, verifyOtp} = require("../utils/otphandler");
const { Sendmail } = require("../services/mails");



const login = async (req,res) => {
const  {email,password} = req.body;

try {
  const Exist =  await userModel.findOne({email})
    if(!Exist){
    throw new Error("user not exist")
    }
    const comparepass = await bcrypt.compare(password,Exist.password)
    

    if(!comparepass){

        throw new Error("user not found")
    }
          const otp = await generateotp("login", Exist._id)
           console.log("otp" , otp)
        
        const message = `your 6 digit otp is here :${otp.otp}`  
          await  Sendmail( email , "login otp", message )
       

  return res.json({status: true , message:"login succsess", data: otp.data });

    
} catch (error) {
      return res.json({status: false , message: error.message});
      };
}
      
const register = async (req,res) => {



 try {

   const {firstname,lastname, email, password} = req.body;


   const Exist = await userModel.findOne({email});
 
    if(Exist){

     throw new Error("user already exist")

    }
   const hashpassword = await bcrypt.hash(password, 16);
    const user = new userModel({
    firstname, 
    lastname,
     email,
     password: hashpassword

    });
    
    
      user.save();
          console.log("User saved");
   
  


    const otp = await generateotp("register", user._id); 
console.log("Dummy OTP:", otp);
                     
        const message = `your 6 digit otp is here :${otp.otp}`

          await  Sendmail( email , "register otp", message )

   
  

   return res.json ({status: true , message: "register succsess" , data: otp.data});

 } 
 catch (error) {

         return res.json({status: false , message: error.message});
 }

}




const verifyotp = async (req,res) => {

try {
        const {type,email,otp} = req.body;       

    const Exist = await userModel.findOne({email});
    
    if(!Exist){
   throw new Error("user not found");
    }

    const Existotp = await verifyOtp(type,Exist._id,otp);

    if(Existotp.status == false){
    
    throw new Error(Existotp.message)   

    }
    return  res.status(200).json({status: true , message: Existotp.message})

} catch (error) {
   return res.status(500).json({  status: false , message: error.message})
}

}


const forgotPassword = async(req,res) => {
  const {email}=req.body;

  try {
     const Exist = await userModel.findOne({email:email})
  

     if(Exist) {
      const token = jwt.sign(Exist.toObject(), 'forgotpasswordkey');
      const message = `<p>Your forgot password link : <br/> <a href="http://localhost:5173/resetpassword/${token}">Click to forgot</a><p>`;
       await  Sendmail( Exist.email , "Your Forgot Password Request", message )
  
    }

     
     return res.json({status : true , message : "if found your email then you will receive forgot password link?"})

  } catch (error) {
     
  }
}
const resetPassword = async(req,res) => {
  const {token,password}=req.body;

  try {
    
     if(token) {
      const user = jwt.verify(token, 'forgotpasswordkey');
       const Exist = await userModel.findById(user._id)
        if(!Exist){
    throw new Error("user not exist")
    }
    
   const hashpassword = await bcrypt.hash(password, 16);
       Exist.password = hashpassword;
       Exist.save()
      const message = `<p>Your password reseted<p>`;
       await  Sendmail( Exist.email , "Your Password Changed", message )
  
    }

     
     return res.json({status : true , message : "pass changed"})

  } catch (error) {
      return res.json({status: false , message: error.message});
  }
}



module.exports ={
    login,
    register,
verifyotp,
forgotPassword,
resetPassword
}