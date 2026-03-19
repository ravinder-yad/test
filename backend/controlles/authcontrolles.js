const User = require("../models/auth");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// REGISTER
const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;


    const userExist = await User.findOne({ email });
  

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    const token = jwt.sign({ id: user._id }, "abcd", { expiresIn: "3d" });

  
  } catch (error) {
    console.log(error);
  }
};

// LOGIN
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    

    const user = await User.findOne({ email });
 

    const isMatch = await bcrypt.compare(password, user.password);
  

    const token = jwt.sign({ id: user._id }, "abcd", { expiresIn: "3d" });

  } catch (error) {
    console.log(error);
  }
};

module.exports = {
  register,
  login,
};
