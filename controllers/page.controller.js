const facebookService = require("../services/facebook.service");

function handleError(res, error) {
  const status = error?.response?.status || 500;
  const payload = error?.response?.data || { message: error.message };

  return res.status(status).json({
    success: false,
    error: payload
  });
}

async function getPage(req, res) {
  try {
    const data = await facebookService.getPage(req.params.pageId);
    res.json({ success: true, data });
  } catch (error) {
    handleError(res, error);
  }
}

async function getPagePosts(req, res) {
  try {
    const data = await facebookService.getPagePosts(req.params.pageId);
    res.json({ success: true, data });
  } catch (error) {
    handleError(res, error);
  }
}

async function createPagePost(req, res) {
  try {
    const { message } = req.body;
    if (!message || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: "message là bắt buộc"
      });
    }

    const data = await facebookService.createPagePost(req.params.pageId, message);
    res.json({ success: true, data });
  } catch (error) {
    handleError(res, error);
  }
}

async function deletePost(req, res) {
  try {
    const { postId } = req.params;
    const data = await facebookService.deletePost(postId);
    res.json({ success: true, data });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Error occurred while deleting the post."
    });
  }
}

async function getPostComments(req, res) {
  try {
    const data = await facebookService.getPostComments(req.params.postId);
    res.json({ success: true, data });
  } catch (error) {
    handleError(res, error);
  }
}

async function getPostLikes(req, res) {
  try {
    const data = await facebookService.getPostLikes(req.params.postId);
    res.json({ success: true, data });
  } catch (error) {
    handleError(res, error);
  }
}

async function getPageInsights(req, res) {
  try {
    const data = await facebookService.getPageInsights(req.params.pageId);
    res.json({ success: true, data });
  } catch (error) {
    handleError(res, error);
  }
}

module.exports = {
  getPage,
  getPagePosts,
  createPagePost,
  deletePost,
  getPostComments,
  getPostLikes,
  getPageInsights
};