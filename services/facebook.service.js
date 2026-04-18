const axios = require("axios");

const GRAPH_VERSION = process.env.FB_GRAPH_VERSION || "v25.0";
const ACCESS_TOKEN = process.env.FB_PAGE_ACCESS_TOKEN;
const BASE_URL = `https://graph.facebook.com/${GRAPH_VERSION}`;

const fb = axios.create({
  baseURL: BASE_URL,
  timeout: 20000
});

function withToken(params = {}) {
  return {
    ...params,
    access_token: ACCESS_TOKEN
  };
}

async function getPage(pageId) {
  const { data } = await fb.get(`/${pageId}`, {
    params: withToken({
      fields: "id,name,fan_count,followers_count,link,about"
    })
  });
  return data;
}

async function getPagePosts(pageId) {
  const { data } = await fb.get(`/${pageId}/feed`, {
    params: withToken({
      fields: "id,message,created_time,permalink_url"
    })
  });
  return data;
}

async function createPagePost(pageId, message) {
  const { data } = await fb.post(`/${pageId}/feed`, null, {
    params: withToken({ message })
  });
  return data;
}

async function deletePost(postId) {
  const { data } = await fb.delete(`/${postId}`, {
    params: withToken() // Thêm page access token vào
  });
  return data;
}

async function getPostComments(postId) {
  const { data } = await fb.get(`/${postId}/comments`, {
    params: withToken({
      fields: "id,message,from,created_time"
    })
  });
  return data;
}

async function getPostLikes(postId) {
  const { data } = await fb.get(`/${postId}/likes`, {
    params: withToken({
      summary: true
    })
  });
  return data;
}

async function getPageInsights(pageId) {
  const { data } = await fb.get(`/${pageId}/insights`, {
    params: withToken({
      metric: "page_impressions,page_post_engagements,page_follows"
    })
  });
  return data;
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