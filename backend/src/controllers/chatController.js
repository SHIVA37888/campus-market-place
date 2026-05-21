import Message from "../models/Meassage.model.js"; // Note: Check your exact sidebar filename/spelling!

// @desc    Get chat history between two users
// @route   GET /api/chat/:userId
// @access  Private
export const getChatHistory = async (req, res) => {
  try {
    const currentUserId = req.user._id;
    const chatPartnerId = req.params.userId;

    // Find messages where (sender is me AND receiver is them) OR (sender is them AND receiver is me)
    const messages = await Message.find({
      $or: [
        { sender: currentUserId, receiver: chatPartnerId },
        { sender: chatPartnerId, receiver: currentUserId }
      ]
    }).sort({ createdAt: 1 }); // Oldest to newest so it reads like a normal chat script

    return res.json(messages);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};