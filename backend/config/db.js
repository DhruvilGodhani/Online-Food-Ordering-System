import mongoose from "mongoose";

export const connectDB = async () => {
    await mongoose.connect('mongodb+srv://FoodDelivery:FoodDelivery@cluster0.o4jc37k.mongodb.net/FoodDelivery').then(()=>console.log("DB Connected"));
}
