import Message from "./messageModel.js";

export const sendMessage = async (req, res) => {
  if (!req.body.text) return res.status(400).json({ success: false, message: "Message text is required" });
  const message = await Message.create({ sender: req.userId, receiver: req.params.userId, text: req.body.text });
  res.status(201).json({ success: true, message });
};

export const getMessages = async (req, res) => {
  const messages = await Message.find({
    $or: [
      { sender: req.userId, receiver: req.params.userId },
      { sender: req.params.userId, receiver: req.userId }
    ]
  }).sort({ createdAt: 1 });
  res.json({ success: true, messages });
};
