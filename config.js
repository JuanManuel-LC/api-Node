import mongoose from "mongoose";

const uri = "mongodb+srv://user:12345@cluster0.1tvp32i.mongodb.net/user_prueba";

export const conectarDB = async () => {
    try {
        await mongoose.connect(uri);
        console.log("MongoDB conectado a la base de datos ...");
    }
    catch (error) {
        console.error("Error de conexion: ", error);
    }
}