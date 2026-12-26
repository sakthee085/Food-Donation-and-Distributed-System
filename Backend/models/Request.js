import mongoose from "mongoose";

const requestSchema = new mongoose.Schema(
  {
    beneficiaryId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    // Set only when this request was created by claiming a specific
    // donation from the Browse Donations page. Left null for a plain
    // "general need" request with no linked donation.
    donationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Donation",
      default: null
    },

    volunteerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null
    },

    foodType: {
      type: String,
      required: true
    },

    quantity: {
      type: Number,
      required: true
    },

    address: {
      type: String,
      required: true
    },

    status: {
      type: String,
      enum: [
        "Pending",
        "Assigned",
        "Delivered",
        "Rejected"
      ],
      default: "Pending"
    }

  },
  {
    timestamps: true
  }
);

export default mongoose.model("Request", requestSchema);