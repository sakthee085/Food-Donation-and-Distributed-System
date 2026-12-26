import mongoose from "mongoose";

const donationSchema = new mongoose.Schema(
  {
    donorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    foodName: {
      type: String,
      required: true
    },

    quantity: {
      type: Number,
      required: true
    },

    category: {
      type: String,
      required: true
    },

    pickupLocation: {
      type: String,
      required: true
    },

    expiryDate: {
      type: Date,
      required: true
    },

    foodImage: {

    type: String,

    default: ""

},

    status: {
      type: String,
      enum: ["Available", "Assigned", "Collected", "Delivered"],
      default: "Available"
    }

  },
  {
    timestamps: true
  }
);

export default mongoose.model("Donation", donationSchema);