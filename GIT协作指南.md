# 多电脑协作指南

## 📌 项目信息

- **远程仓库**: https://github.com/zoezou8/codebuddy-mini-p--app-test--supabase--meituan-
- **主分支**: `main`
- **Git用户**: zoezou8

---

## 🚀 快速开始（新电脑配置）

### 1. 安装Git

**Windows**: 下载 [Git for Windows](https://git-scm.com/download/win) 并安装

**Mac**: 
```bash
# 如果未安装Homebrew
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# 安装Git
brew install git
```

### 2. 配置Git用户信息

```bash
git config --global user.name "zoezou8"
git config --global user.email "zoezou8@users.noreply.github.com"
```

### 3. 克隆项目

```bash
# 克隆到指定目录
cd d:/codebuddy/
git clone https://github.com/zoezou8/codebuddy-mini-p--app-test--supabase--meituan-
```

---

## 🔄 日常工作流程

### 📥 拉取最新代码（每天开始工作前执行）

```bash
cd "d:/codebuddy/小程序  app  测试 supabase  APP"
git pull origin main
```

### ✏️ 提交代码修改

**步骤1: 查看修改状态**
```bash
git status
```

**步骤2: 添加修改的文件**
```bash
# 添加所有修改
git add .

# 或只添加特定文件
git add 微信小程序/miniprogram/pages/goods/goods-detail.js
```

**步骤3: 提交修改**
```bash
git commit -m "描述修改内容"
```

**提交消息规范**：
- 简洁明了，使用中文
- 例如："修改商品详情页弹窗样式"、"新增购物车功能"、"修复首页分类跳转bug"

**步骤4: 推送到远程仓库**
```bash
git push origin main
```

---

## ⚡ 完整操作流程示例

### 场景：在电脑A修改商品详情页

```bash
# 1. 拉取最新代码
cd "d:/codebuddy/小程序  app  测试 supabase  APP"
git pull origin main

# 2. 编辑文件（例如修改 goods-detail.js）
# ... 修改代码 ...

# 3. 查看修改状态
git status

# 4. 添加并提交修改
git add .
git commit -m "修改商品详情页弹窗交互：规格选中变橙色，显示已选规格"

# 5. 推送到远程仓库
git push origin main
```

### 场景：在电脑B同步最新代码

```bash
# 1. 拉取电脑A的最新修改
cd "d:/codebuddy/小程序  app  测试 supabase  APP"
git pull origin main

# 2. 继续开发或查看修改
# ...
```

---

## ⚠️ 冲突解决

### 如果推送时提示冲突

```bash
# 1. 先拉取远程最新代码
git pull origin main

# 2. Git会自动尝试合并（如果有冲突）
# 如果提示冲突，需要手动解决

# 3. 解决冲突后，再次提交
git add .
git commit -m "解决合并冲突"
git push origin main
```

### 手动解决冲突示例

当出现冲突时，文件中会显示：
```javascript
<<<<<<< HEAD
// 你的修改
console.log('电脑A修改');
=======
// 电脑B的修改
console.log('电脑B修改');
>>>>>>> origin/main
```

**解决步骤**：
1. 编辑文件，删除冲突标记，保留需要的代码
2. 修改为：
```javascript
console.log('电脑A修改');
console.log('电脑B修改');
```
3. 保存文件
4. 执行 `git add .` 和 `git commit`
5. 推送 `git push origin main`

---

## 📋 常用命令速查

| 命令 | 说明 |
|--------|------|
| `git pull origin main` | 拉取远程最新代码 |
| `git status` | 查看文件修改状态 |
| `git add .` | 添加所有修改到暂存区 |
| `git add 文件名` | 添加指定文件 |
| `git commit -m "说明"` | 提交修改 |
| `git push origin main` | 推送到远程仓库 |
| `git log --oneline -5` | 查看最近5次提交 |
| `git diff` | 查看具体修改内容 |

---

## 💡 最佳实践

### ✅ 推荐做法

1. **每日开始工作前**：先执行 `git pull` 拉取最新代码
2. **完成一个功能后**：立即提交并推送，不要积累太多未提交的修改
3. **提交消息规范**：清晰描述修改内容，便于后续追溯
4. **修改前备份**：重要修改前可以先创建备份分支

### ❌ 避免的做法

1. **不要在他人修改时**修改同一文件，容易产生冲突
2. **不要推送未测试的代码**：确保功能正常再推送
3. **不要提交敏感信息**：如API密钥、密码等（已在.gitignore中配置）

---

## 🔒 安全注意事项

### 已忽略的文件（不会提交到Git）

- `/app/build/` - Flutter构建产物
- `/后台/node_modules/` - Node.js依赖
- `/微信小程序/project.private.config.json` - 微信小程序私密配置
- `.DS_Store` - Mac系统文件
- `*.log` - 日志文件

**如果需要提交私密配置**，请手动添加并确保文件名不被忽略。

---

## 🆘 故障排除

### 问题1：提示 "Permission denied"

**原因**：没有GitHub登录凭证
**解决**：
```bash
# 配置GitHub身份验证（建议使用SSH密钥）
# 参考：https://docs.github.com/zh/authentication
```

### 问题2：提示 "remote contains work"

**原因**：远程仓库有新提交
**解决**：
```bash
git pull origin main
git push origin main
```

### 问题3：推送后文件未显示在GitHub

**原因**：可能需要等待几秒，或刷新页面
**解决**：稍等片刻后刷新GitHub页面

---

## 📞 获取帮助

如有问题，可以：
1. 查看项目 `README.md` 了解项目结构
2. 查看提交历史：`git log --oneline`
3. 查看修改对比：`git diff HEAD~1`

---

**最后更新**: 2026-01-19
**维护者**: zoezou8
