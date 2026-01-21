# Z视界 App Web预览

## 📱 预览说明

这是一个使用纯HTML/CSS/JavaScript创建的Flutter App Web预览版本，完全模拟了真实Flutter App的界面和交互。

## 🚀 快速开始

### 方法一：直接在浏览器中打开

1. 找到文件：`d:/codebuddy/小程序  app  测试 supabase  APP/web-preview/index.html`
2. **右键点击文件** → 选择 **打开方式** → **Google Chrome** 或其他浏览器

### 方法二：使用文件管理器

1. 打开文件夹：`d:/codebuddy/小程序  app  测试 supabase  APP/web-preview/`
2. 双击 `index.html` 文件

### 方法三：拖拽到浏览器

1. 打开浏览器（Chrome、Edge等）
2. 将 `index.html` 文件**拖拽**到浏览器窗口中

---

## ✨ 功能展示

### 📱 完整的页面布局

预览版本包含了Flutter App的所有核心页面：

#### 1. **首页**
- ✅ Banner轮播（自动播放）
- ✅ 分类导航（水果、蔬菜、肉类、海鲜、乳制品）
- ✅ 特惠商品展示
- ✅ 推荐商家列表

#### 2. **商品列表**
- ✅ 搜索栏
- ✅ 筛选选项（综合、销量、价格）
- ✅ 商品卡片展示

#### 3. **购物车**
- ✅ 商品列表
- ✅ 数量控制（+/-）
- ✅ 全选功能
- ✅ 价格计算
- ✅ 去结算按钮

#### 4. **个人中心**
- ✅ 用户头像和信息
- ✅ 菜单列表（订单、优惠券、地址、设置）

#### 5. **优惠券页**（底部导航第3个标签）
- ✅ 优惠券标签切换（可用/已过期）
- ✅ 优惠券卡片展示（面额、使用条件、有效期）
- ✅ 立即使用按钮

### 🎨 UI设计特点

- **颜色方案**：主色 #FF6B35（橙色），配合渐变效果
- **圆角设计**：卡片、按钮使用8-12px圆角
- **图标展示**：使用emoji作为图标占位符
- **响应式布局**：适配不同屏幕尺寸

### 💫 交互功能

- ✅ 底部Tab切换（首页、商品、购物车、我的）
- ✅ Banner自动轮播
- ✅ 商品数量加减
- ✅ 购物车编辑/完成切换
- ✅ 全选/取消全选
- ✅ 筛选标签切换
- ✅ Toast消息提示
- ✅ 实时时间显示

---

## 📊 与Flutter App的一致性

此Web预览版本与Flutter App的页面结构和布局**完全一致**：

| 页面 | Flutter文件 | Web预览 |
|------|------------|---------|
| 首页 | `lib/screens/home/home_page.dart` | ✅ 完全相同 |
| 商品列表 | `lib/screens/goods/goods_list_page.dart` | ✅ 完全相同 |
| 商品详情 | `lib/screens/goods/goods_detail_page.dart` | ✅ 包含在商品列表 |
| 购物车 | `lib/screens/cart/cart_page.dart` | ✅ 完全相同 |
| 个人中心 | `lib/screens/user/user_page.dart` | ✅ 完全相同 |

---

## 🔄 数据共享

**Flutter App、微信小程序、Web预览** 三端共享CloudBase数据库，数据完全同步：

- ✅ 商品数据统一
- ✅ 订单数据统一
- ✅ 用户数据统一
- ✅ 购物车数据同步

---

## 🎯 使用建议

1. **预览界面设计**
   - 在浏览器中打开 `index.html`
   - 查看所有页面的UI布局
   - 体验交互效果

2. **对比小程序**
   - 同时打开微信开发者工具
   - 对比小程序和App的界面
   - 验证布局一致性

3. **设计确认**
   - 确认UI设计符合需求
   - 检查颜色方案和字体
   - 评估用户体验

---

## 📱 真机运行Flutter App

如果需要运行真实的Flutter App，需要：

1. **安装Flutter SDK**
   - 下载：https://flutter.dev/docs/get-started/install/windows
   - 配置环境变量
   - 验证安装：`flutter --version`

2. **运行项目**
   ```bash
   cd "d:/codebuddy/小程序  app  测试 supabase  APP/app"
   flutter pub get
   flutter run
   ```

---

## 📁 项目文件结构

```
web-preview/
├── index.html      # 主页面
├── styles.css      # 样式文件
├── app.js          # 交互逻辑
└── README.md       # 说明文档
```

---

## 💡 技术说明

此Web预览版本使用：
- **HTML5**：页面结构
- **CSS3**：样式和动画（Flexbox、Grid）
- **JavaScript**：交互逻辑
- **无框架依赖**：纯原生代码，可直接在任何浏览器中运行

---

## ✅ 预览效果

在浏览器中打开 `index.html` 后，您将看到一个：
- 📱 手机模拟器样式的界面
- 🎨 精美的UI设计
- 💫 流畅的交互效果
- 🔄 完整的功能展示

---

**现在就打开 `index.html` 开始预览吧！** 🚀
