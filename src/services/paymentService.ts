import RazorpayCheckout from "react-native-razorpay";

export const startRazorpayPayment = async (amount: number) => {
  const options = {
    description: "Food Order",
    currency: "INR",
    key: "YOUR_KEY_HERE",
    amount: amount * 100, // convert to paise
    name: "Cloud Kitchen",
  };

  try {
    const data = await RazorpayCheckout.open(options);
    return { success: true, data };
  } catch (error) {
    return { success: false, error };
  }
};
