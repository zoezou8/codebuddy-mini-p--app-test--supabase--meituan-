// pages/like/like.js
Page({
  data: {
    leftItems: [],
    rightItems: []
  },

  onLoad() {
    this.loadImages();
  },

  onShow() {
    if (this.data.leftItems.length === 0) {
      this.loadImages();
    }
  },

  // 加载图片 - 按设计图风格匹配
  loadImages() {
    // 设计图中的AI艺术图片
    const images = [
      // 第一行
      {
        id: 1,
        url: 'https://image.pollinations.ai/prompt/anime%20girl%20purple%20hair%20bunny%20ears%20flowers%20cute?width=400&height=520&nologo=true',
        height: 520
      },
      {
        id: 2,
        url: 'https://image.pollinations.ai/prompt/scifi%20city%20sunset%20futuristic%20skyline%20beam%20of%20light?width=400&height=480&nologo=true',
        height: 480
      },
      // 第二行
      {
        id: 3,
        url: 'https://image.pollinations.ai/prompt/abstract%20blue%20balloons%20minimalist%203d%20art?width=400&height=500&nologo=true',
        height: 500
      },
      {
        id: 4,
        url: 'https://image.pollinations.ai/prompt/candy%20skull%20red%20background%20colorful%20sprinkles?width=400&height=540&nologo=true',
        height: 540
      },
      // 第三行
      {
        id: 5,
        url: 'https://image.pollinations.ai/prompt/retro%20spaceship%20moon%20planets%20scifi%20vintage?width=400&height=460&nologo=true',
        height: 460
      },
      {
        id: 6,
        url: 'https://image.pollinations.ai/prompt/anime%20girl%20winter%20snow%20red%20coat%20walking?width=400&height=580&nologo=true',
        height: 580
      },
      // 第四行
      {
        id: 7,
        url: 'https://image.pollinations.ai/prompt/abstract%20art%20colorful%20swirl%20digital%20painting?width=400&height=500&nologo=true',
        height: 500
      },
      {
        id: 8,
        url: 'https://image.pollinations.ai/prompt/cyberpunk%20neon%20city%20night%20rain%20reflection?width=400&height=480&nologo=true',
        height: 480
      },
      // 第五行
      {
        id: 9,
        url: 'https://image.pollinations.ai/prompt/fantasy%20forest%20magical%20glowing%20trees%20mystical?width=400&height=560&nologo=true',
        height: 560
      },
      {
        id: 10,
        url: 'https://image.pollinations.ai/prompt/abstract%20geometric%20shapes%203d%20render%20gradient?width=400&height=440&nologo=true',
        height: 440
      },
      // 第六行
      {
        id: 11,
        url: 'https://image.pollinations.ai/prompt/anime%20character%20ninja%20warrior%20dark%20moody?width=400&height=520&nologo=true',
        height: 520
      },
      {
        id: 12,
        url: 'https://image.pollinations.ai/prompt/ocean%20waves%20sunset%20dramatic%20sky%20seascape?width=400&height=500&nologo=true',
        height: 500
      }
    ];

    // 分配到左右两列
    const leftItems = [];
    const rightItems = [];

    images.forEach((item, index) => {
      if (index % 2 === 0) {
        leftItems.push(item);
      } else {
        rightItems.push(item);
      }
    });

    this.setData({
      leftItems,
      rightItems
    });
  },

  // 预览图片
  previewImage(e) {
    const { index, col } = e.currentTarget.dataset;
    const items = col === 'left' ? this.data.leftItems : this.data.rightItems;
    const currentUrl = items[index].url;
    const allUrls = [...this.data.leftItems, ...this.data.rightItems]
      .sort((a, b) => a.id - b.id)
      .map(item => item.url);

    wx.previewImage({
      current: currentUrl,
      urls: allUrls
    });
  },

  // 下拉刷新
  onPullDownRefresh() {
    this.loadImages();
    wx.stopPullDownRefresh();
  }
});