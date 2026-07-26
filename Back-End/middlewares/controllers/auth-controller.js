// // const User = require("../models/user-model");

// // // ======================
// // // REGISTER
// // // ======================
// // const register = async (req, res) => {
// //   try {
// //     const { username, email, phone, password } = req.body;

// //     // validation
// //     if (!username || !email || !password) {
// //       return res.status(400).json({
// //         message: "username, email and password are required",
// //       });
// //     }

// //     // check user exists
// //     const userExist = await User.findOne({ email });
// //     if (userExist) {
// //       return res.status(409).json({
// //         message: "Email already exists",
// //       });
// //     }

// //     // create user
// //     const userCreated = await User.create({
// //       username,
// //       email,
// //       phone,
// //       password,
// //     });

// //     // generate token safely
// //     const token = userCreated.generateToken();

// //     return res.status(201).json({
// //       message: "Registration Successful",
// //       token,
// //       user: {
// //         id: userCreated._id,
// //         name: userCreated.name,
// //         email: userCreated.email,
// //         isAdmin: userCreated.isAdmin,
// //       },
// //     });
// //   } catch (error) {
// //     console.log("REGISTER ERROR:", error);

// //     return res.status(500).json({
// //       message: error.message || "Internal server error",
// //     });
// //   }
// // };



// // // ======================
// // // LOGIN
// // // ======================
// // const login = async (req, res) => {
// //   try {
// //     const { email, password } = req.body;

// //     if (!email || !password) {
// //       return res.status(400).json({
// //         message: "Email and password are required",
// //       });
// //     }

// //     const userExist = await User.findOne({ email });

// //     if (!userExist) {
// //       return res.status(400).json({
// //         message: "Invalid Credentials",
// //       });
// //     }

// //     const isMatch = await userExist.comparePassword(password);

// //     if (!isMatch) {
// //       return res.status(401).json({
// //         message: "Invalid email or password",
// //       });
// //     }

// //     // admin check
// //     if (!userExist.isAdmin) {
// //       return res.status(403).json({
// //         message: "Access denied. Admins only.",
// //       });
// //     }

// //     const token = userExist.generateToken();

// //     return res.status(200).json({
// //       message: "Admin Login Successful",
// //       token,
// //       user: {
// //         id: userExist._id,
// //         name: userExist.name,
// //         email: userExist.email,
// //         isAdmin: userExist.isAdmin,
// //       },
// //     });
// //   } catch (error) {
// //     console.log("LOGIN ERROR:", error);

// //     return res.status(500).json({
// //       message: error.message || "Internal server error",
// //     });
// //   }
// // };



// // // ======================
// // // GET USER (PROTECTED)
// // // ======================
// // const user = async (req, res) => {
// //   try {
// //     return res.status(200).json({
// //       userData: req.user,
// //     });
// //   } catch (error) {
// //     console.log("USER ERROR:", error);

// //     return res.status(500).json({
// //       message: error.message || "Internal server error",
// //     });
// //   }
// // };

// // module.exports = { register, login, user };









const User = require("../models/user-model");

// ======================
// REGISTER
// ======================
const register = async (req, res) => {
  try {
    const { username, email, phone, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({
        message: "username, email and password are required",
      });
    }

    const userExist = await User.findOne({ email });

    if (userExist) {
      return res.status(409).json({
        message: "Email already exists",
      });
    }

    const userCreated = await User.create({
      username,
      email,
      phone,
      password,
    });

    // ✅ FIX: MUST use await
    const token = await userCreated.generateToken();

    return res.status(201).json({
      message: "Registration Successful",
      token,
      user: {
        id: userCreated._id,
        name: userCreated.username, // ✅ fixed
        email: userCreated.email,
        isAdmin: userCreated.isAdmin,
      },
    });

  } catch (error) {
    console.log("REGISTER ERROR:", error);
    return res.status(500).json({
      message: error.message || "Internal server error",
    });
  }
};


// ======================
// LOGIN
// ======================
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required",
      });
    }

    const userExist = await User.findOne({ email });

    if (!userExist) {
      return res.status(400).json({
        message: "Invalid Credentials",
      });
    }

    const isMatch = await userExist.comparePassword(password);

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    // admin check
    if (!userExist.isAdmin) {
      return res.status(403).json({
        message: "Access denied. Admins only.",
      });
    }

    // ✅ FIX: MUST use await
    const token = await userExist.generateToken();

    return res.status(200).json({
      message: "Admin Login Successful",
      token,
      user: {
        id: userExist._id,
        name: userExist.username, // ✅ fixed
        email: userExist.email,
        isAdmin: userExist.isAdmin,
      },
    });

  } catch (error) {
    console.log("LOGIN ERROR:", error);
    return res.status(500).json({
      message: error.message || "Internal server error",
    });
  }
};


// ======================
// GET USER
// ======================
const user = async (req, res) => {
  try {
    return res.status(200).json({
      userData: req.user,
    });
  } catch (error) {
    console.log("USER ERROR:", error);
    return res.status(500).json({
      message: error.message || "Internal server error",
    });
  }
};

module.exports = { register, login, user };