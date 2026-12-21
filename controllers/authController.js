const User = require("../models/User");
const bcrypt = require("bcryptjs");

const jwt = require("jsonwebtoken");

const register = async (req, res, next) => {
    try{
        const {name, email, password, phone} = req.body;

        const existing = await User.findOne({email});
        if(existing) {
            return res.status(409).json({message: "Email already registered"});
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name, email, password: hashedPassword, phone
        });

        

        res.status(201).json({
            message: "Registered successfully"
        });

    }
    catch(e){
        next(e);
    }
};

const login = async(req, res, next) => {
    try{
        const {email, password} = req.body;

        const user = await User.findOne({email}).select("+password");
        if(!user || !(await bcrypt.compare(password, user.password))){
            return res.status(401).json({message: "Invalid email or password"});
        }

        const token = jwt.sign(
            {
                userId: user.id,
                email: user.email,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn : "1h"
            }
        );


    
        res.status(200).json({
            message: "Login successful",
            token : token,

            user: {
                id: user.id,
                name: user.name,
                email: user.email,
            }

        });
    }
    catch(e){
       next(e);
    }
};

module.exports = {register, login};



