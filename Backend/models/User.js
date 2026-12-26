import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true
    },

    password: {
      type: String,
      required: true
    },

    phone: {
      type: String,
      required: true
    },

    address: {
      type: String,
      required: true
    },

    role: {
      type: String,
      enum: ["donor", "beneficiary", "volunteer", "admin"],
      default: "donor"
    }

  },
  {
    timestamps: true
  }
);

export default mongoose.model("User", userSchema);