import mongoose from 'mongoose'; // <-- ADD THIS IMPORT AT THE TOP!

const messageSchema = new mongoose.Schema({
  sender: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  receiver: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  messageText: {
    type: String,
    required: true,
    trim: true
  }
}, { timestamps: true });

const Message = mongoose.model("Message", messageSchema);
export default Message;