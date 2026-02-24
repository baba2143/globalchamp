# Circle Chart - Global K-pop Streaming Chart

Circle Chart（써클차트）のストリーミングチャート表示アプリケーション。
元のVanilla JS実装をNext.js 15でピクセルパーフェクトに再現。

## 🎯 Features

- ✅ Next.js 15 (App Router) + TypeScript + Tailwind CSS
- ✅ 6色グラデーションサイドバー（CSS Modules）
- ✅ 50色アルバムアートグラデーション（循環ロジック）
- ✅ レスポンシブデザイン（900px, 640px ブレークポイント）
- ✅ 静的データで50曲表示
- 🔜 Vercel Postgres + Drizzle ORM（Phase 2）
- 🔜 NextAuth.js認証（Phase 2）
- 🔜 Spotify/YouTube API連携（Phase 3）

## 🚀 Getting Started

### Prerequisites
- Node.js 18.x 以上
- npm または yarn

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
# Open http://localhost:3000
```

### Environment Variables
```bash
cp .env.example .env.local
# Edit .env.local with your credentials
```

## 📂 Project Structure
```
circle-chart/
├── app/              # Next.js App Router
├── components/       # React components
│   ├── layout/      # Sidebar, TopBar, Footer
│   └── chart/       # Chart components
├── lib/             # Utilities and constants
├── types/           # TypeScript definitions
└── styles/          # CSS Modules
```

## 🎨 Design System

- **Sidebar**: 6色グラデーション (#0d1117 → #e74c3c)
- **Album Art**: 50色ペア循環（135度対角線）
- **Typography**: Noto Sans KR + Roboto
- **Colors**: Tailwind custom colors

## 🛠 Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS 4, CSS Modules
- **Icons**: lucide-react
- **Future**: Vercel Postgres, Drizzle ORM, NextAuth.js

## 📝 License

ISC
