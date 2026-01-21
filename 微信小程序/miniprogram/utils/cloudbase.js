// CloudBase SDK 封装工具类
const app = getApp();

class CloudBase {
  constructor() {
    this.envId = app.globalData.envId;
    this.db = null;
    this.storage = null;
  }

  // 初始化数据库
  getDatabase() {
    if (!this.db) {
      this.db = wx.cloud.database();
    }
    return this.db;
  }

  // 添加数据
  async add(collection, data) {
    try {
      const db = this.getDatabase();
      const result = await db.collection(collection).add({
        data: data
      });
      return result;
    } catch (error) {
      console.error('添加数据失败:', error);
      throw error;
    }
  }

  // 获取数据
  async get(collection, query = {}, limit = 20) {
    try {
      const db = this.getDatabase();
      const result = await db.collection(collection)
        .where(query)
        .limit(limit)
        .get();
      return result.data;
    } catch (error) {
      console.error('获取数据失败:', error);
      throw error;
    }
  }

  // 更新数据
  async update(collection, id, data) {
    try {
      const db = this.getDatabase();
      const result = await db.collection(collection).doc(id).update({
        data: data
      });
      return result;
    } catch (error) {
      console.error('更新数据失败:', error);
      throw error;
    }
  }

  // 删除数据
  async remove(collection, id) {
    try {
      const db = this.getDatabase();
      const result = await db.collection(collection).doc(id).remove();
      return result;
    } catch (error) {
      console.error('删除数据失败:', error);
      throw error;
    }
  }

  // 上传文件
  async uploadFile(filePath, cloudPath) {
    try {
      const result = await wx.cloud.uploadFile({
        cloudPath: cloudPath,
        filePath: filePath
      });
      return result;
    } catch (error) {
      console.error('上传文件失败:', error);
      throw error;
    }
  }

  // 下载文件
  async downloadFile(fileID) {
    try {
      const result = await wx.cloud.downloadFile({
        fileID: fileID
      });
      return result.tempFilePath;
    } catch (error) {
      console.error('下载文件失败:', error);
      throw error;
    }
  }

  // 删除文件
  async deleteFile(fileList) {
    try {
      const result = await wx.cloud.deleteFile({
        fileList: fileList
      });
      return result;
    } catch (error) {
      console.error('删除文件失败:', error);
      throw error;
    }
  }

  // 调用云函数
  async callFunction(name, data = {}) {
    try {
      const result = await wx.cloud.callFunction({
        name: name,
        data: data
      });
      return result.result;
    } catch (error) {
      console.error('调用云函数失败:', error);
      throw error;
    }
  }
}

// 导出单例
const cloudbase = new CloudBase();
module.exports = cloudbase;
