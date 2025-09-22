import orderModel from "../model/orderModel.js";
import userModel from "../models/userModel.js";
import jwt from "jsonwebtoken";
import productModel from "../models/productModel.js";
import axios from "axios";



const currency = 'USDT'
const deliveryCharge = 10

// gateway Initialize

const PAYSTACK_SECRET_KEY = process.env.PAYSTACK_SECRET_KEY;

// Placing order using COD method
const placeOrder = async (req, res) => {
  try {
    const token = req.headers.token;
    if (!token) return res.status(401).json({ success: false, message: "No token provided" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const userId = decoded.id || decoded.userId || decoded._id;

    const { items, amount, address } = req.body;

    // ✅ Fetch full product info for each item
    const detailedItems = await Promise.all(
      items.map(async (cartItem) => {
        const product = await productModel.findById(cartItem.productId); // assumes you store productId
        return {
          ...cartItem,
          name: product.name,
          price: product.price,
          image: product.image, // ✅ include image array
        };
      })
    );

    const orderData = {
      userId,
      items: detailedItems, // ✅ now includes image & name
      address,
      amount,
      paymentMethod: "COD",
      payment: false,
    };

    const newOrder = new orderModel(orderData);
    await newOrder.save();

    await userModel.findByIdAndUpdate(userId, { cartData: {} });

    res.json({ success: true, message: "Order Placed", order: newOrder });
  } catch (error) {
    console.error("Order placement error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// other order functions
const placeOrderPaystack = async (req, res) => {
  try {
    const token = req.headers.token;
    if (!token) return res.status(401).json({ success: false, message: "No token provided" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const userId = decoded.id || decoded.userId || decoded._id;

    const { items, amount, address } = req.body;
    const { origin } = req.headers;

    // Fetch user for email
    const user = await userModel.findById(userId);
    if (!user?.email) {
      return res.status(400).json({ success: false, message: "User email is required for Paystack" });
    }

    // ✅ Fetch full product info for each item (add this block)
    const detailedItems = await Promise.all(
      items.map(async (cartItem) => {
        const product = await productModel.findById(cartItem.productId);
        return {
          ...cartItem,
          name: product.name,
          price: product.price,
          image: product.image, // include image array
        };
      })
    );

    const orderData = {
      userId,
      items: detailedItems, // use detailedItems instead of items
      address,
      amount,
      paymentMethod: "Paystack",
      payment: true,
    };

    const newOrder = new orderModel(orderData);
    await newOrder.save();

    // ✅ Call Paystack
    const response = await axios.post(
      "https://api.paystack.co/transaction/initialize",
      {
        email: user.email,
        amount: (amount + deliveryCharge) * 100, // Paystack requires kobo
        callback_url: `${origin}/verify?orderId=${newOrder._id}`,
      },
      {
        headers: {
          Authorization: `Bearer ${PAYSTACK_SECRET_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    if (!response.data.status) {
      console.error("Paystack init failed:", response.data);
      return res.status(400).json({ success: false, message: "Payment init failed" });
    }

    res.json({
      success: true,
      url: response.data.data.authorization_url,
    });
  } catch (error) {
    console.error("Paystack Order error:", error.response?.data || error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};

//verify paystack payment



// Verify Paystack payment
const verifyPaystackPayment = async (req, res) => {
  try {
    // ✅ Check token first
    const token = req.headers.token;
    if (!token) {
      return res.status(401).json({ success: false, message: "No token provided" });
    }

    // ✅ Decode token
    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (err) {
      return res.status(401).json({ success: false, message: "Invalid token" });
    }
    const userId = decoded.id || decoded.userId || decoded._id;

    // ✅ Get reference and orderId from query
    const { reference, orderId } = req.query;
    if (!reference || !orderId) {
      return res.status(400).json({ success: false, message: "Missing reference or orderId" });
    }

    console.log("Verifying Paystack payment:", { reference, orderId, userId });

    // ✅ Find the order first
    const order = await orderModel.findById(orderId);
    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }

    if (order.userId.toString() !== userId.toString()) {
      return res.status(403).json({ success: false, message: "You are not authorized to verify this order" });
    }

    // ✅ Call Paystack verify endpoint
    const response = await axios.get(`https://api.paystack.co/transaction/verify/${reference}`, {
      headers: {
        Authorization: `Bearer ${PAYSTACK_SECRET_KEY}`,
        "Content-Type": "application/json",
      },
    });

    const data = response.data;

    console.log("Paystack response:", data);

    if (data.status && data.data.status === "success") {
      // ✅ Update order as paid
      const updatedOrder = await orderModel.findByIdAndUpdate(
        orderId,
        {
          payment: true,
          paymentMethod: "Paystack",
          status: "Paid",
          reference: reference,
        },
        { new: true }
      );

      return res.json({
        success: true,
        message: "Payment verified successfully",
        order: updatedOrder,
      });
    } else {
      console.error("Payment verification failed on Paystack:", data);
      return res.status(400).json({ success: false, message: "Payment verification failed" });
    }
  } catch (error) {
    console.error("Paystack verification error:", error.response?.data || error.message);
    res.status(500).json({ success: false, message: error.response?.data?.message || error.message });
  }
};






const placeOrderRazorpay = async (req, res) => {};



const userOrders = async (req, res) => {
  try {
    const token = req.headers.token;
    if (!token) {
      return res.status(401).json({ success: false, message: "No token provided" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // ✅ Support different payload formats
    const userId = decoded.id || decoded.userId || decoded._id;
    if (!userId) {
      return res.status(400).json({ success: false, message: "Invalid token payload" });
    }

    const orders = await orderModel.find({ userId });

    res.json({ success: true, orders });
  } catch (error) {
    console.error("Error fetching user orders:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};
const allOrders = async (req, res) => {

  try {
    
    const orders = await orderModel.find({});
    res.json({success:true, orders})

  } catch (error) {
        console.error("Error fetching user orders:", error);
    res.status(500).json({ success: false, message: error.message });
  }

};



const updateStatus = async (req, res) => {
  try {
    
const {orderId, status} = req.body;
await orderModel.findByIdAndUpdate(orderId, {status});
res.json({success:true, message:"Order status updated"});

  } catch (error) {
      console.error("Error fetching user orders:", error);
    res.status(500).json({ success: false, message: error.message });
  }  
};

export {
  placeOrder,
  placeOrderPaystack,
  placeOrderRazorpay,
  allOrders,
  userOrders,
  updateStatus,
  verifyPaystackPayment
};
