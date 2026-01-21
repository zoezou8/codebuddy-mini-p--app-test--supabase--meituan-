---
name: 首页图片素材替换计划
overview: 将首页和相关分类页面的占位符图片替换为从免费商用图片网站（Pexels、Unsplash、Pixabay）获取的高清食品和水果图片素材。
todos:
  - id: explore-structure
    content: 使用 [subagent:code-explorer] 探索项目目录，定位首页和分类页图片文件
    status: completed
  - id: collect-banner-images
    content: 搜集3张750x400红色主题Banner图片
    status: completed
  - id: collect-food-images
    content: 搜集米粉、汉堡、披萨等食品分类高清图片
    status: completed
  - id: collect-fruit-images
    content: 搜集苹果、蓝莓、樱桃、橘子、橙子等水果分类高清图片
    status: completed
  - id: prepare-video
    content: 准备30秒商品视频素材
    status: completed
  - id: replace-assets
    content: 替换所有图片和视频素材文件
    status: completed
    dependencies:
      - explore-structure
      - collect-banner-images
      - collect-food-images
      - collect-fruit-images
      - prepare-video
---

## 产品概述

将小程序首页及相关分类页面的占位符图片替换为从免费商用图片网站获取的高清食品和水果图片素材，提升视觉效果。

## 核心功能

- 替换首页Banner图片（3张，尺寸750x400，红色主题背景）
- 准备30秒商品视频素材
- 替换食品分类图片（米粉、汉堡、披萨等）
- 替换水果分类图片（苹果、蓝莓、樱桃、橘子、橙子等）
- 确保所有图片为可商用高清素材

## 技术方案

- 工作区：现有小程序项目
- 资源类型：静态图片素材（JPG/PNG/WebP格式）、视频素材（MP4格式）
- 图片来源：Pexels、Unsplash、Pixabay等免费商用图库

## 技术架构

本项目为图片资源替换任务，无需修改技术架构，保持现有项目结构。

## 模块划分

- **图片资源模块**：存储Banner、分类页图片素材
- **视频资源模块**：存储商品视频素材
- **页面引用模块**：首页及分类页面的图片引用位置

## 数据流

图片素材准备 → 定位项目图片文件 → 替换占位符图片 → 更新页面引用

## Agent Extensions

### SubAgent

- **code-explorer**
- 用途：探索项目目录结构，查找首页、分类页的图片存放位置和引用文件
- 预期结果：明确所有需要替换的图片文件路径和引用代码位置