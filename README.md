# Hogwarts Portraits - 陈墨瞳的魔法画像

> 一个受霍格沃茨魔法学校画像启发的交互式 AI 网页应用。

## 我的角色

我选择了**陈墨瞳（诺诺）**作为画像主角。

她是江南小说《龙族》中的角色，卡塞尔学院的"红发巫女"，拥有侧写能力的 A 级混血种。她表面上是傲娇张扬、我行我素的富家大小姐，内心却藏着不为人知的孤独与温柔。选她是因为她鲜明的性格层次——开心时的肆意张扬、愤怒时的锋芒毕露、悲伤时的沉默脆弱——非常适合做一个"会变表情"的魔法画像。

## 功能

- 与诺诺进行沉浸式对话，她会根据龙族世界观和自身经历回应你
- 画像会根据对话情绪实时变化表情（开心/平静/愤怒/悲伤）
- 情绪波动时，诺诺会在右侧"朋友圈"发布感想

## 在线体验

[部署后填入链接]

## 技术栈

- 前端：React + Vite + Tailwind CSS
- AI 后端：Dify Chatflow（RAG + 情绪评估 + 社交发帖）
- 部署：Zeabur

## 项目结构

```
├── public/images/          # 角色表情图片
│   ├── neutral.png         # 平静
│   ├── happy.png           # 开心
│   ├── angry.png           # 愤怒
│   └── sad.png             # 悲伤
├── src/
│   ├── app/
│   │   ├── App.tsx         # 主组件 & 状态管理
│   │   └── components/
│   │       ├── ChatColumn.tsx      # 左侧聊天区
│   │       ├── PortraitColumn.tsx  # 中间画像区
│   │       ├── SocialColumn.tsx    # 右侧社交区
│   │       └── OrnateFrame.tsx     # 金色画框组件
│   └── styles/             # 全局样式
├── .env                    # Dify API 配置（不提交到 Git）
└── package.json
```

## 本地运行

```bash
npm install
npm run dev
```

## 配置 Dify API

1. 在 Dify Cloud 创建 Chatflow 应用
2. 复制 `.env.example` 为 `.env`，填入你的 API Key
3. 重新启动开发服务器

```env
VITE_DIFY_API_URL=https://api.dify.ai/v1
VITE_DIFY_API_KEY=app-xxxxxxxxxxxxxxxx
```
