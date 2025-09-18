import mongoose from "mongoose"

export const connectDB =async ()=>{
    await mongoose.connect('mongodb+srv://indarawasthi2002_db_user:HEdS*_Cw_f_UP8m@cluster0.heipz4v.mongodb.net/food_del').then(()=>console.log("DB Connected"));

}