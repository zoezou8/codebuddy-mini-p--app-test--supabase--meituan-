---
name: 在Android Studio中打开Flutter项目
overview: 关闭当前空项目，在Android Studio中打开正确的Flutter App项目目录，并完成首次运行配置。
todos:
  - id: close-current-project
    content: 关闭Android Studio中当前打开的空项目
    status: pending
  - id: open-flutter-project
    content: 在Android Studio中打开Flutter项目目录
    status: pending
    dependencies:
      - close-current-project
  - id: configure-flutter-sdk
    content: 检查并配置Flutter SDK路径
    status: pending
    dependencies:
      - open-flutter-project
  - id: sync-dependencies
    content: 执行flutter pub get同步项目依赖
    status: pending
    dependencies:
      - configure-flutter-sdk
  - id: verify-launch
    content: 选择设备并运行Flutter应用验证配置
    status: pending
    dependencies:
      - sync-dependencies
---

## 产品概述

在Android Studio中打开Flutter项目并进行首次运行配置，确保开发环境就绪。

## 核心功能

- 关闭Android Studio当前打开的空项目
- 打开正确的Flutter项目目录（d:/codebuddy/小程序  app  测试 supabase  APP/app）
- 完成Flutter SDK配置和依赖下载
- 验证Flutter开发环境配置成功

## 技术栈

- 开发工具：Android Studio
- 项目类型：Flutter应用程序（Dart语言）
- Flutter SDK：需要已安装并配置

## 技术架构

### 系统架构

这是一个单项目配置任务，主要涉及：

- Android Studio项目打开流程
- Flutter SDK配置流程
- 依赖下载和同步流程

### 配置流程图

```mermaid
flowchart TD
    A[开始] --> B[关闭Android Studio当前项目]
    B --> C[File -> Open]
    C --> D[选择Flutter项目目录]
    D --> E[等待Gradle和Flutter依赖同步]
    E --> F{配置检查}
    F -->|Flutter SDK未配置| G[配置Flutter SDK路径]
    F -->|已配置| H[验证项目配置]
    G --> H
    H --> I[选择运行设备]
    I --> J[点击运行按钮]
    J --> K[验证应用启动成功]
    K --> L[完成]
```

## 实施细节

### 项目路径

- Flutter项目根目录：`d:/codebuddy/小程序  app  测试 supabase  APP/app`
- 关键文件：
- `pubspec.yaml`：Flutter项目配置文件，包含依赖项
- `lib/main.dart`：应用程序入口文件
- `android/` 和 `ios/`：平台特定配置

### 首次运行配置步骤

1. **打开Flutter项目**

- 在Android Studio中执行 File -> Open
- 导航至 `d:/codebuddy/小程序  app  测试 supabase  APP/app`
- 选择该目录并确认打开

2. **Flutter SDK配置**（如未配置）

- 打开 File -> Settings -> Languages & Frameworks -> Flutter
- 设置Flutter SDK路径（指向Flutter安装目录）
- 确认Dart SDK路径自动检测

3. **依赖同步**

- 打开终端窗口（Terminal标签）
- 执行 `flutter pub get` 命令下载依赖
- 等待Gradle构建完成

4. **运行配置**

- 在设备列表中选择运行设备（模拟器或真机）
- 点击运行按钮（绿色三角形）启动应用
- 首次运行可能需要较长时间进行编译

### 集成点

- **Android Studio集成**：通过Flutter插件提供Flutter开发支持
- **模拟器/真机**：需要配置Android模拟器或连接真机设备
- **Gradle构建系统**：负责Android平台的构建配置

## Agent Extensions

无需使用任何扩展。这是一个纯项目配置任务，涉及Android Studio和Flutter工具链的配置，可以通过标准操作完成。