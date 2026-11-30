import React, { useContext, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";

const Verify = () => {
  const [searchParams] = useSearchParams();
  const success = searchParams.get("success");
  const appointmentId = searchParams.get("appointmentId");
  const { backendUrl, token } = useContext(AppContext);
  const navigate = useNavigate();

  const verifyPayment = async () => {
    try {
      const { data } = await axios.post(
        backendUrl + "/api/user/verify-stripe",
        { success, appointmentId },
        { headers: { token } }
      );
      if (data.success) {
        toast.success(data.message || "Payment Successful via Stripe!");
      } else {
        toast.error(data.message || "Payment Failed");
      }
      navigate("/my-appointments");
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || error.message);
      navigate("/my-appointments");
    }
  };

  useEffect(() => {
    if (token && appointmentId) {
      verifyPayment();
    }
  }, [token, appointmentId]);

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center">
      <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      <p className="mt-4 text-zinc-600 font-medium">Verifying Stripe Payment...</p>
    </div>
  );
};

export default Verify;
