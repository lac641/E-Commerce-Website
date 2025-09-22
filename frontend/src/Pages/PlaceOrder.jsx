/* eslint-disable no-case-declarations */
import React, { useContext, useState } from 'react'
import Title from '../Components/title'
import CartTotal from '../Components/CartTotal'
import { assets } from '../assets/assets'
import { ShopContext } from '../context/ShopContext'
import axios from 'axios'
import { toast } from 'react-toastify'

const PlaceOrder = () => {



  const [method,setMethod] = useState('cod')
  const {navigate,backendUrl,token,cartItems,setCartItems,getCartAmount,delivery_fee,products} = useContext(ShopContext)
  const [formData,setFormData] = useState({
    firstName:'',
    lastName:'',
    email:'',
    street:'',
    city:'',
    state:'',
    zipcode:'',
    country:'',
    phone:''
  })

  const onChangeHandler = (event) => {
const name = event.target.name;
const value = event.target.value

setFormData(data => ({...data,[name]:value}))

  }

 const onSubmitHandler = async (event) => {
  event.preventDefault();
  try {
    let orderItems = [];

    for (const items in cartItems) {
      for (const item in cartItems[items]) {
        if (cartItems[items][item] > 0) {
          const itemInfo = products.find(product => product._id === items);
          if (itemInfo) {
            orderItems.push({
              productId: itemInfo._id,
              size: item,
              quantity: cartItems[items][item],
            });
          }
        }
      }
    }

  let orderData = {
  address: {
    firstName: formData.firstName,
    lastName: formData.lastName,
    email: formData.email,
    street: formData.street,
    city: formData.city,
    state: formData.state,
    zipcode: formData.zipcode,
    country: formData.country,
    phone: formData.phone,
  },
  items: orderItems,
  amount: Number(getCartAmount() + delivery_fee),
};

console.log("Token being sent:", token);
console.log("Order Data being sent:", orderData);


    switch (method) {
      case "cod":
        const response = await axios.post(
          backendUrl + "/api/order/place",
          orderData,
          { headers: { token } }
        );

        console.log("Order Response:", response.data);

        if (response.data.success) {
          setCartItems({});
          navigate("/orders");
        } else {
          toast.error(response.data.message);
        }
        break;
case "paystack":
  const responsePaystack = await axios.post(
    backendUrl + "/api/order/paystack", // make sure backend route matches
    orderData,
    { headers: { token } }
  );

  if (responsePaystack.data.success && responsePaystack.data.url) {
    window.location.href = responsePaystack.data.url; // redirect to Paystack
  } else {
    toast.error(responsePaystack.data.message || "Payment initialization failed");
  }
  break;

  

      default:
        break;
    }
  } catch (error) {
    console.error("Order Error:", error);
    toast.error("Something went wrong while placing order");
  }
};


  return (
    <form onSubmit={onSubmitHandler} className='flex flex-col sm:flex-row justify-between gap-4 pt-5 sm:pt-14 min-h-[80vh] border-t'>
      {/* Left syd */}
      <div className='flex flex-col gap-4 w-full sm:max-w-[480px]'>
<div className='text-xl sm:text-2xl my-3'>
  <Title text1={'DELIVERY'} text2={'INFORMATION'}/>
</div>

<div className='flex gap-3'>
  <input required  onChange={onChangeHandler} name='firstName' value={formData.firstName} className='border border-gray-600 rounded py-1.5 px-3.5 w-full' placeholder='First name' type="text" />
  <input required  onChange={onChangeHandler} name='lastName' value={formData.lastName} className='border border-gray-600 rounded py-1.5 px-3.5 w-full' placeholder='Last name' type="text" />
</div>

<input  required onChange={onChangeHandler} name='email' value={formData.email} className='border border-gray-600 rounded py-1.5 px-3.5 w-full' placeholder='Email adress' type="email" />
<input  required onChange={onChangeHandler} name='street' value={formData.street} className='border border-gray-600 rounded py-1.5 px-3.5 w-full' placeholder='Street' type="text" />

<div className='flex gap-3'>
  <input required  onChange={onChangeHandler} name='city' value={formData.city} className='border border-gray-600 rounded py-1.5 px-3.5 w-full' placeholder='City' type="text" />
  <input required  onChange={onChangeHandler} name='state' value={formData.state} className='border border-gray-600 rounded py-1.5 px-3.5 w-full' placeholder='State' type="text" />
</div>
<div className='flex gap-3'>
  <input required  onChange={onChangeHandler} name='zipcode' value={formData.zipcode} className='border border-gray-600 rounded py-1.5 px-3.5 w-full' placeholder='Zipcode' type="number" />
  <input required  onChange={onChangeHandler} name='country' value={formData.country} className='border border-gray-600 rounded py-1.5 px-3.5 w-full' placeholder='Country' type="text" />
</div>
  <input  required onChange={onChangeHandler} name='phone' value={formData.phone} className='border border-gray-600 rounded py-1.5 px-3.5 w-full' placeholder='Phone-number' type="number" />
      </div>


      {/* Right Side */}
      <div className='mt-8'>
        <div className='mt-8 min-w-80'>
          <CartTotal/>
        </div>

        <div className='mt-12'>
          <Title text1={'PAYMENT'} text2={'METHOD'}/>
          {/* Payment method selection */}
          <div className='flex gap-3 flex-col lg:flex-row'>
{/* <div onClick={()=>setMethod('opay')} className='flex items-center gap-3 border p-2 px-3 cursor-pointer'>
<p className={`min-w-3.5 h-7.5 border w-full ${method === 'opay' ? 'bg-green-400' : ''}`}>
  <img className='h-6 mx-4 ' src={assets.opay_logo} alt="" />
</p>
</div> */}

<div onClick={()=>setMethod('paystack')} className='flex items-center gap-3 border p-2 px-3 cursor-pointer'>
<p className={`min-w-3.5 h-7.5 border ${method === 'paystack' ? 'bg-green-400' : ''}`}>
  <img className='h-6 mx-4 w-19' src={assets.palmpay} alt="" />
</p>
</div>

<div onClick={()=>setMethod('cod')} className='flex items-center gap-3 border p-2 px-3 cursor-pointer'>
<p className={`min-w-3.5 h-7.5 border rounded-full ${method === 'cod' ? 'bg-green-400' : ''} `}>
<p className='text-black-600 text-sm font-medium mx-4'>CASH ON DELIVERY</p>
</p>
</div>
          </div>

          <div className='w-full text-end mt-8'>
<button type='submit' className='bg-black text-white px-16 py-3 text-sm'>PLACE ORDER</button>
          </div>
        </div>
      </div>
    </form>
  )
}

export default PlaceOrder