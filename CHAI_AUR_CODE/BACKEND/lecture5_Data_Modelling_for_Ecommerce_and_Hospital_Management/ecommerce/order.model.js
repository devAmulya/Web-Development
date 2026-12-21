import mongoose from "mongoose"

const orderItemsSchema = new mongoose.Schema(
    {
       productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        required: true
       },
       quantity: {
        type: Number,
        required: true
       }
    }
)

const categorySchema = new mongoose.Schema(
    {
       orderPrice: {
        type: Number, 
        required: true
       },
       customer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
       },
       orderItems: {
        type: [orderItemsSchema]
       },
       address: {
        type: String,
        required: true
       }
    },
    {timestamps: true}
)

export const Category = mongoose.model("Category", categorySchema)