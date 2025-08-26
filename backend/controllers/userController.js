// import jwt from "jsonwebtoken";
// import bcrypt from "bcrypt";
// import validator from "validator";
// import userModel from "../models/userModel.js";

// //create token
// const createToken = (id) => {
//     return jwt.sign({id}, process.env.JWT_SECRET);
// }

// //login user
// const loginUser = async (req,res) => {
//     const {email, password} = req.body;
//     try{
//         const user = await userModel.findOne({email})

//         if(!user){
//             return res.json({success:false,message: "User does not exist"})
//         }

//         const isMatch = await bcrypt.compare(password, user.password)

//         if(!isMatch){
//             return res.json({success:false,message: "Invalid credentials"})
//         }

//         const token = createToken(user._id)
//         res.json({success:true,token})
//     } catch (error) {
//         console.log(error);
//         res.json({success:false,message:"Error"})
//     }
// }

// //register user
// const registerUser = async (req,res) => {
//     const {name, email, password} = req.body;
//     try{
//         //check if user already exists
//         const exists = await userModel.findOne({email})
//         if(exists){
//             return res.json({success:false,message: "User already exists"})
//         }

//         // validating email format & strong password
//         if(!validator.isEmail(email)){
//             return res.json({success:false,message: "Please enter a valid email"})
//         }
//         if(password.length<8){
//             return res.json({success:false,message: "Please enter a strong password"})
//         }

//         // hashing user password
//         const salt = await bcrypt.genSalt(10); // the more no. round the more time it will take
//         const hashedPassword = await bcrypt.hash(password, salt)

//         const newUser = new userModel({name, email, password: hashedPassword})
//         const user = await newUser.save()
//         const token = createToken(user._id)
//         res.json({success:true,token})

//     } catch(error){
//         console.log(error);
//         res.json({success:false,message:"Error"})
//     }
// }

// export {loginUser, registerUser}









import mongoose from "mongoose";
import User from "../models/userModel.js";
import { Webhook } from 'svix'

const authenticateWithClerk = async(req, res) => {
  // generate payload and svix header for webhook connections
  const payload = JSON.stringify(req.body);
  const svixHeaders = {
    'svix-id': req.headers['svix-id'],
    'svix-timestamp': req.headers['svix-timestamp'],
    'svix-signature': req.headers['svix-signature']
  };

  const secrect = "whsec_RUcvlbjl2j+NE+dxAnArw6yhlZNEkuHN";
  const wh = new Webhook(secrect);
  const evt = wh.verify(payload, svixHeaders); // verify webhook
  
  console.log("evt is - ", evt);

  const {id, email_addresses, image_url, external_accounts, first_name, last_name, username, profile_image_url } = evt.data;

  console.log("evt is - ", evt);

  if(evt.type === 'user.created') {
    // create user on dbs
    const newUser = await User.create({
      clerkId: id,
      email: email_addresses[0]?.email_address,
      image: image_url,
      firstName: first_name,
      lastName: last_name,
      authProviders: [
        {
          provider: external_accounts?.length > 0 ? external_accounts[0].provider : "email",
          providerId: external_accounts?.length > 0 ? external_accounts[0].provider_user_id : email_addresses[0]?.id 
        }
      ]
    })

    if(!newUser) {
      throw new Error(400,
        "User is already have in dbs")
    }


    
    return res
    .status(200)
    .json(
         201,
        "User Create successfully"
    )
    
  } else if (evt.type === 'user.updated') {
      const updatedUser = await User.findOne(
        {
          clerkId: id
        }
      )
      if(profile_image_url) {
        updatedUser.image = profile_image_url;
        await updatedUser.save();
      }
      updatedUser.firstName = first_name;
      updatedUser.lastName = last_name;

      await updatedUser.save();

      return res
      .status(200)
      .json(
          200,
          "User profile update successfully"
      )
  } else {
      // user -> user profile -> post -> like -> comment -> user setting -> favorites -> postviews -> relationship

       await User.findOneAndDelete({
        clerkId: evt.data.id
      });
      
      return res
      .status(200)
      .json(
        200,
        "User delted successfully"
      )
  }
};


export { authenticateWithClerk };