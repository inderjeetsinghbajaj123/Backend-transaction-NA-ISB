import mongoose from "mongoose";
import bcrypt from "bcryptjs";
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Name is required"],
    },
    email: {
        type: String,
        required: [true, "Email is required"],
        trim: true,
        lowercase: true,
        match: [/\S+@\S+\.\S+/, "Please use a valid email address"],
        unique: true
    },
    password: {
        type: String,   
        required: [true, "Password is required"],
        minlength: [6, "Password must be at least 6 characters long"],
        select: false //user password will not be returned by default when querying the database
    }
},{timestamps: true});

//before saving the user to the database, hash the password if it has been modified
userSchema.pre("save", async function(next) {
    if (!this.isModified("password")) {
        return next();
    }
    const hash = await bcrypt.hash(this.password, 10);
    this.password = hash;
    next();
});


//used for comparing the password entered by the user with the hashed password stored in the database
userSchema.methods.comparePassword = async function(password) {
    return await bcrypt.compare(password, this.password);
}


const User = mongoose.model("User", userSchema);
export default User