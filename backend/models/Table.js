import mongoose from "mongoose";

const tableSchema = new mongoose.Schema({
  tableNumber: { type: Number, required: true, unique: true },
  status: { type: String, enum: ["Available", "Occupied"], default: "Available" },
  currentOrderId: { type: mongoose.Schema.Types.ObjectId, ref: "Order" },
});

export default mongoose.model("Table", tableSchema);
