import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  tableId: { type: mongoose.Schema.Types.ObjectId, ref: "Table", required: true },
  items: [
    {
      itemId: { type: mongoose.Schema.Types.ObjectId, ref: "MenuItem" },
      quantity: Number,
      totalPrice: Number,
    },
  ],
  status: { type: String, enum: ["Pending", "In Progress", "Completed"], default: "Pending" },
  paymentStatus: { type: String, enum: ["Unpaid", "Paid"], default: "Unpaid" },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Order", orderSchema);
