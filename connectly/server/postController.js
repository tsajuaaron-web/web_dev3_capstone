import Post from "./postModel.js";

export const createPost = async (req, res) => {
  if (!req.body.text) return res.status(400).json({ success: false, message: "Post text is required" });
  const post = await Post.create({ user: req.userId, text: req.body.text });
  const newPost = await post.populate("user", "name username profilePicture");
  res.status(201).json({ success: true, post: newPost });
};

export const getPosts = async (req, res) => {
  const posts = await Post.find().populate("user", "name username profilePicture").populate("comments.user", "name username profilePicture").sort({ createdAt: -1 });
  res.json({ success: true, posts });
};

export const likePost = async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ success: false, message: "Post not found" });
  const alreadyLiked = post.likes.includes(req.userId);
  if (alreadyLiked) post.likes = post.likes.filter((id) => id.toString() !== req.userId);
  else post.likes.push(req.userId);
  await post.save();
  res.json({ success: true, likes: post.likes.length, liked: !alreadyLiked });
};

export const addComment = async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ success: false, message: "Post not found" });
  if (!req.body.text) return res.status(400).json({ success: false, message: "Comment is required" });
  post.comments.push({ user: req.userId, text: req.body.text });
  await post.save();
  const updatedPost = await Post.findById(post._id).populate("comments.user", "name username profilePicture");
  res.status(201).json({ success: true, comment: updatedPost.comments[updatedPost.comments.length - 1] });
};

export const deletePost = async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ success: false, message: "Post not found" });
  if (post.user.toString() !== req.userId) return res.status(403).json({ success: false, message: "You cannot delete this post" });
  await post.deleteOne();
  res.json({ success: true, message: "Post deleted" });
};
