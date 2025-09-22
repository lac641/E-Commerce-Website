import userModel from "../models/userModel.js"
import jwt from'jsonwebtoken'

// Add product to user cart
const addToCart = async (req, res) => {
  try {
    const token = req.headers.token;
    if (!token) return res.json({ success: false, message: "No token provided" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const userId = decoded.id; // ✅ get userId from token

    const { itemId, size } = req.body;

    const userData = await userModel.findById(userId);
    if (!userData) return res.json({ success: false, message: "User not found" });

    let cartData = userData.cartData || {};

    if (cartData[itemId]) {
      if (cartData[itemId][size]) {
        cartData[itemId][size] += 1;
      } else {
        cartData[itemId][size] = 1;
      }
    } else {
      cartData[itemId] = {};
      cartData[itemId][size] = 1;
    }

    await userModel.findByIdAndUpdate(userId, { cartData });

    res.json({ success: true, message: "Added to cart" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// Get user cart data




//Update user cart
const updateCart = async (req,res) => {
try {
  
  const {userId, itemId, size, quantity} = req.body

  const userData = await userModel.findById(userId)
let cartData = await userData.cartData;

  cartData[itemId][size] = quantity

await userModel.findByIdAndUpdate(userId, {cartData}) 

res.json({success:true, message:'Cart Updated'})



} catch (error) {
   console.log(error);
  res.json({success:false, message:error.message}) 
}
}


//get user cart data
const getUserCart = async (req, res) => {
  try {
    const token = req.headers.token;
    if (!token) return res.json({ success: false, message: "No token provided" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const userId = decoded.id;

    const userData = await userModel.findById(userId);
    if (!userData) return res.json({ success: false, message: "User not found" });

    res.json({ success: true, cartData: userData.cartData });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};


export {addToCart, updateCart, getUserCart}