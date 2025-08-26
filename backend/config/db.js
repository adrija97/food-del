import mongoose from "mongoose";
import ngrok from 'ngrok'
export const  connectDB = async () =>{

    await mongoose.connect('mongodb+srv://rudrameher28x:7751004383@cluster0.gz5eo.mongodb.net/food-del').then(()=>console.log("DB Connected"));

    // 31bcielWU2bNLw8Ojll0J2tUcVn_3dg4sWYU39TyrDhmN4La9
    ngrok.connect({ addr: 4000, authtoken: "31bcielWU2bNLw8Ojll0J2tUcVn_3dg4sWYU39TyrDhmN4La9" })
	.then(listener => console.log(listener));
   
}


