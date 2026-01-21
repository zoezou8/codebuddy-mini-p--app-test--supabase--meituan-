// pages/storage/storage.js
Page({
  data: {
    fileList: [],
    isUploading: false,
    imageUrl: ''
  },

  onLoad() {
    this.loadFiles();
  },

  // 加载文件列表
  async loadFiles() {
    try {
      const res = await wx.cloud.getTempFileURL({
        fileList: this.data.fileList
      });
      
      console.log('文件列表加载成功', res);
    } catch (err) {
      console.error('文件列表加载失败', err);
    }
  },

  // 选择图片
  chooseImage() {
    wx.chooseImage({
      count: 1,
      sizeType: ['original', 'compressed'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        const filePath = res.tempFilePaths[0];
        this.uploadFile(filePath);
      }
    });
  },

  // 上传文件
  async uploadFile(filePath) {
    this.setData({ isUploading: true });

    const cloudPath = `uploads/${Date.now()}.jpg`;
    
    try {
      const res = await wx.cloud.uploadFile({
        cloudPath: cloudPath,
        filePath: filePath
      });
      
      console.log('文件上传成功', res);
      
      // 获取文件下载链接
      const fileUrl = await wx.cloud.getTempFileURL({
        fileList: [res.fileID]
      });
      
      this.setData({
        fileList: [...this.data.fileList, res.fileID],
        imageUrl: fileUrl.fileList[0].tempFileURL,
        isUploading: false
      });
      
      wx.showToast({
        title: '上传成功',
        icon: 'success'
      });
    } catch (err) {
      console.error('文件上传失败', err);
      this.setData({ isUploading: false });
      wx.showToast({
        title: '上传失败',
        icon: 'none'
      });
    }
  },

  // 下载文件
  async downloadFile(fileID) {
    try {
      const res = await wx.cloud.downloadFile({
        fileID: fileID
      });
      
      console.log('文件下载成功', res);
      
      // 保存到相册
      wx.saveImageToPhotosAlbum({
        filePath: res.tempFilePath,
        success: () => {
          wx.showToast({
            title: '保存成功',
            icon: 'success'
          });
        },
        fail: (err) => {
          console.error('保存失败', err);
        }
      });
    } catch (err) {
      console.error('文件下载失败', err);
      wx.showToast({
        title: '下载失败',
        icon: 'none'
      });
    }
  }
});
