import React, { useContext, useState, useEffect } from "react";
import { ShopContext } from "../context/ShopContext";
import axios from "axios";
import Title from "../Components/Title";

const Orders = () => {
  const { backendUrl, token, currency } = useContext(ShopContext);
  const [orderData, setOrderData] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadOrderData = async () => {
    try {
      if (!token) {
        setLoading(false);
        return;
      }

      const response = await axios.post(
        backendUrl + "/api/order/userorders",
        {},
        { headers: { token } }
      );

      if (response.data.success) {
        let allOrdersItem = [];
        response.data.orders.forEach((order) => {
          order.items.forEach((item) => {
            item.status = order.status;
            item.payment = order.payment;
            item.paymentMethod = order.paymentMethod;
            item.date = order.date;
            allOrdersItem.push(item);
          });
        });
        setOrderData(allOrdersItem.reverse());
      }
    } catch (error) {
      console.error("Error loading orders:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrderData();
  }, [token]);

  if (loading) return <p className="text-center py-10">Loading orders...</p>;

  if (!token) return <p className="text-center py-10">Please log in to view your orders.</p>;

  return (
    <div className="border-t pt-16">
      <div className="text-2xl">
        <Title text1={"MY"} text2={"ORDERS"} />
      </div>

      <div>
        {orderData.length > 0 ? (
          orderData.map((item, index) => (
            <div
              key={index}
              className="py-4 border-t text-black-700 flex flex-col md:flex-row md:items-center md:justify-between gap-4 "
            >
              <div className="flex items-start gap-6 text-sm">
            <img
  className="w-16 sm:w-20"
  src={
    Array.isArray(item.image) && item.image[0]
      ? item.image[0]
      : "/placeholder.png" // fallback image
  }
  alt={item.name || "Product"}
/>
                <div>
                  <p className="sm:text-base font-medium">{item.name}</p>
                  <div className="flex items-center gap-3 mt-1 text-base text-gray-700">
                    <p className="text-lg">
                      {currency} {item.price}
                    </p>
                    <p>Quantity: {item.quantity || 1}</p>
                    <p>Size: {item.size || "M"}</p>
                  </div>
<p className="mt-1 text-sm text-gray-500">
Date:  
<span className="text-gray-600 ml-2">
  
  {item.date
    ? new Date(item.date).toLocaleString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "N/A"}
</span>
</p>





<p className="mt-2 text-sm text-gray-500">
Payment:  
<span className="text-gray-600 ml-2">
  
{item.paymentMethod}
</span>
</p>


                </div>
              </div>

              <div className="md:w-1/2 flex justify-between">
                <div className="flex items-center gap-2">
                  <p className="min-w-2 h-2 rounded-full bg-green-500"></p>
                  <p className="text-sm md:text-base">
                    {item.status || "Ready to ship"}
                  </p>
                </div>

                <button onClick={loadOrderData} className="border px-4 py-2 text-sm font-medium rounded-sm ">
                  Track Order
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center py-10">No orders placed yet.</p> // ✅ empty state
        )}
      </div>
    </div>
  );
};

export default Orders;
