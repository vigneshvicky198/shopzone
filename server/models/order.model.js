import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },

  items: [
    {
      productId: String,
      name: String,
      price: Number,
      quantity: Number,
    }
  ],

  totalAmount: Number,
  paymentStatus: String,
  stripeSessionId: String,
}, { timestamps: true });

export default mongoose.model("Order", orderSchema);