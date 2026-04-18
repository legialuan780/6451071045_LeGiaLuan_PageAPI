const express = require("express");
const router = express.Router();
const controller = require("../controllers/page.controller");

/**
 * @swagger
 * /api/page/{pageId}:
 *   get:
 *     summary: Lấy thông tin Page
 *     tags: [Page]
 *     parameters:
 *       - in: path
 *         name: pageId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID của Facebook Page
 *     responses:
 *       200:
 *         description: Thành công
 */
router.get("/page/:pageId", controller.getPage);

/**
 * @swagger
 * /api/page/{pageId}/posts:
 *   get:
 *     summary: Lấy danh sách bài viết của Page
 *     tags: [Post]
 *     parameters:
 *       - in: path
 *         name: pageId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Thành công
 */
router.get("/page/:pageId/posts", controller.getPagePosts);

/**
 * @swagger
 * /api/page/{pageId}/posts:
 *   post:
 *     summary: Đăng bài lên Page
 *     tags: [Post]
 *     parameters:
 *       - in: path
 *         name: pageId
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               message:
 *                 type: string
 *             required:
 *               - message
 *     responses:
 *       200:
 *         description: Đăng bài thành công
 */
router.post("/page/:pageId/posts", controller.createPagePost);

/**
 * @swagger
 * /api/page/post/{postId}:
 *   delete:
 *     summary: Xóa bài viết
 *     tags: [Post]
 *     parameters:
 *       - in: path
 *         name: postId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Xóa thành công
 */
router.delete("/page/post/:postId", controller.deletePost);

/**
 * @swagger
 * /api/page/post/{postId}/comments:
 *   get:
 *     summary: Lấy comment của bài viết
 *     tags: [Comment]
 *     parameters:
 *       - in: path
 *         name: postId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Thành công
 */
router.get("/page/post/:postId/comments", controller.getPostComments);

/**
 * @swagger
 * /api/page/post/{postId}/likes:
 *   get:
 *     summary: Lấy likes của bài viết
 *     tags: [Like]
 *     parameters:
 *       - in: path
 *         name: postId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Thành công
 */
router.get("/page/post/:postId/likes", controller.getPostLikes);

/**
 * @swagger
 * /api/page/{pageId}/insights:
 *   get:
 *     summary: Lấy insights của Page
 *     tags: [Insight]
 *     parameters:
 *       - in: path
 *         name: pageId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Thành công
 */
router.get("/page/:pageId/insights", controller.getPageInsights);

module.exports = router;