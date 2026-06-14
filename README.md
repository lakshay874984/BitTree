# 🌳 BitTree - Your All-in-One Link-in-Bio Platform

> **One link to share everything you create, curate, and sell from your social media profiles.**

BitTree is a modern, open-source link-in-bio platform built with cutting-edge web technologies. Create a personalized landing page with a unique handle and manage all your important links in one beautiful, shareable URL.

## ✨ Features

- 🚀 **One-Click Handle Creation** - Claim your unique BitTree handle in seconds (e.g., `bittree.com/Lakshay`)
- 👤 **Profile Customization** - Add your profile picture, bio, and personal description
- 🔗 **Unlimited Links** - Manage multiple links with custom text labels
- 🎨 **Beautiful UI** - Modern, gradient-based design with smooth animations
- 📱 **Fully Responsive** - Works seamlessly on mobile, tablet, and desktop
- ⚡ **Lightning-Fast** - Built with Next.js 15 and optimized performance
- 🔒 **Free Forever** - No credit card required to get started
- 💾 **MongoDB Backend** - Reliable data persistence

## 🛠️ Tech Stack

- **Frontend**: [Next.js 15.5](https://nextjs.org) with React 19
- **Styling**: [Tailwind CSS](https://tailwindcss.com) 4.1 + PostCSS
- **Database**: [MongoDB](https://www.mongodb.com)
- **Notifications**: [React Toastify](https://fkhadra.github.io/react-toastify/)
- **Linting**: ESLint 9
- **Package Manager**: npm

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (version 16 or higher)
- **npm** or **yarn**
- **MongoDB** (local instance or MongoDB Atlas cloud account)

## 🚀 Getting Started

### 1. Clone the Repository
```bash
git clone https://github.com/lakshay874984/BitTree.git
cd linkree
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Set Up Environment Variables
Create a `.env.local` file in the root directory:
```env
MONGODB_URI=your_mongodb_connection_string_here
```

Replace `your_mongodb_connection_string_here` with your MongoDB connection string. Example:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/bittree
```

### 4. Run the Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The page will auto-update as you edit files.

## 📦 Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 📁 Project Structure

```
linkree/
├── app/
│   ├── page.js                 # Landing page
│   ├── layout.js               # Root layout
│   ├── [handle]/page.js        # Dynamic profile page
│   ├── generate/page.js        # BitTree creation form
│   ├── api/generate/route.js   # API endpoint for creating BitTrees
│   ├── cartpage/page.js        # Cart/checkout page
│   └── globals.css             # Global styles
├── components/
│   └── Navbar.js               # Navigation component
├── lib/
│   └── mongodb.js              # MongoDB connection utility
├── public/                     # Static assets
├── package.json                # Dependencies
├── next.config.mjs             # Next.js configuration
├── tailwind.config.js          # Tailwind CSS config
└── README.md                   # This file
```

## 🎯 How It Works

1. **Create a BitTree**: Visit the homepage and claim a unique handle
2. **Customize Your Profile**: Add your picture, bio, and upload your links
3. **Share Your Link**: Get a unique URL (e.g., `bittree.com/yourname`) to share on all social platforms
4. **Track Everything**: All your important links are accessible from one beautiful page

## 🔌 API Endpoints

### POST `/api/generate`
Create a new BitTree profile.

**Request Body:**
```json
{
  "handle": "yourname",
  "pic": "https://example.com/profile-pic.jpg",
  "desc": "My bio description",
  "links": [
    { "linktext": "My Blog", "link": "https://myblog.com" },
    { "linktext": "Twitter", "link": "https://twitter.com/myhandle" }
  ]
}
```

**Response:**
```json
{
  "success": true,
  "message": "Your Bittree has been generated!",
  "result": { /* MongoDB document */ }
}
```

## 🎨 Customization

### Tailwind CSS
Modify `tailwind.config.js` to customize colors, fonts, and more.

### Colors & Styling
Main colors are defined in the CSS files and component inline Tailwind classes:
- Primary: Purple/Pink gradients
- Background: Dark gradients for profile pages
- Accents: Yellow/Golden tones

## 🚀 Deployment

### Deploy to Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Add your environment variables in Vercel dashboard
4. Deploy with a single click

### Deploy to Other Platforms
The project can be deployed to any Node.js hosting platform (Heroku, Railway, AWS, etc.).

**Build steps:**
```bash
npm run build
npm start
```

## 📝 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `MONGODB_URI` | MongoDB connection string | Yes |

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the MIT License - see the LICENSE file for details.

## 🐛 Known Issues & Future Enhancements

- [ ] User authentication & dashboard
- [ ] Analytics tracking
- [ ] Custom domain support
- [ ] Social media preview cards
- [ ] Link click tracking
- [ ] Custom themes/templates
- [ ] Bulk link import
- [ ] QR code generation

## 💬 Support

For issues, questions, or suggestions, please:
- Open a [GitHub Issue](https://github.com/yourusername/linkree/issues)
- Reach out via email or social media

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org)
- Styled with [Tailwind CSS](https://tailwindcss.com)
- Powered by [MongoDB](https://www.mongodb.com)
- UI inspired by modern design trends

---

**Made with ❤️ by [Your Name]**
