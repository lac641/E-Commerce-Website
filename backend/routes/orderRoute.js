import express from 'express'
import {placeOrder,placeOrderRazorpay,allOrders,userOrders,updateStatus, placeOrderPaystack, verifyPaystackPayment} from '../controllers/orderController.js'
import adminAuth from '../middleware/adminAuth.js'
import authUser from '../middleware/auth.js'

const orderRouter = express.Router()

//Admin Features
orderRouter.post('/list',adminAuth,allOrders)
orderRouter.post('/status',adminAuth,updateStatus)

//payment features
orderRouter.post('/place',authUser,placeOrder)
orderRouter.post('/paystack',authUser,placeOrderPaystack)
orderRouter.post('/razorpay',authUser,placeOrderRazorpay)

//User Feature
orderRouter.post('/userorders',authUser,userOrders)

//verify payment
orderRouter.get('/verifypaystack', authUser, verifyPaystackPayment)


export default orderRouter;