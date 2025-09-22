import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const backendUrl = import.meta.env.VITE_BACKEND_URL || "http://localhost:4000";

const Verify = () => {
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const query = new URLSearchParams(location.search);
    const reference = query.get("reference");
    const orderId = query.get("orderId");

    if (!reference || !orderId) {
      toast.error("Missing payment reference or orderId");
      setLoading(false);
      setTimeout(() => navigate("/cart"), 3000);
      return;
    }

    const token = localStorage.getItem("token"); // get JWT from localStorage
    if (!token) {
      toast.error("You must be logged in to verify payment");
      setLoading(false);
      setTimeout(() => navigate("/login"), 3000);
      return;
    }

    const verifyPayment = async () => {
      try {
        const response = await axios.get(
          `${backendUrl}/api/order/verifypaystack?reference=${reference}&orderId=${orderId}`,
          { headers: { token } } // ✅ token must be sent
        );

        if (response.data.success) {
          toast.success("Payment verified successfully ✅");
          setTimeout(() => navigate("/orders"), 3000);
        } else {
          toast.error(response.data.message || "Payment verification failed ❌");
          setTimeout(() => navigate("/cart"), 3000);
        }
      } catch (err) {
        console.error(err.response?.data || err.message);
        toast.error(err.response?.data?.message || "Payment verification error");
        setTimeout(() => navigate("/cart"), 3000);
      } finally {
        setLoading(false);
      }
    };

    verifyPayment();
  }, [location, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      {loading && <p>Verifying your payment, please wait...</p>}
    </div>
  );
};

export default Verify;
