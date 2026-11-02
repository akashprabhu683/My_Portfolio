# Akash Prabhu P — Personal Portfolio

> A clean, responsive, and modern personal portfolio showcasing my projects, hackathon achievements, and technical scope as a Frontend-Focused Full Stack Developer.

Check out the live site: [akashprabhu-portfolio.vercel.app](https://akashprabhu-portfolio.vercel.app)

## 🚀 Features

- **Modern Tech Stack**: Built with Next.js 16 (App Router), React 19, and Tailwind CSS v4.
- **Data-Driven Architecture**: All portfolio content (projects, experience, skills) is cleanly separated in `data/portfolio.ts` for easy updates without touching the UI components.
- **Fully Responsive**: Optimized for all devices, from mobile phones to large desktop screens.
- **Accessible**: Includes skip links, ARIA labels, and semantic HTML for screen readers and keyboard navigation.
- **Sleek UI**: Minimalist design with smooth scrolling, careful typography, and customized color themes.

## 🛠️ Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router, Turbopack)
- **Library**: [React 19](https://react.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Deployment**: [Vercel](https://vercel.com/)

## 📂 Project Structure

```text
├── app/                  # Next.js App Router pages (layout, page)
├── components/           # Reusable UI sections (Hero, About, Projects, etc.)
├── data/                 # portfolio.ts - Single source of truth for content
├── public/               # Static assets (images, certificates, resume)
└── package.json          # Project dependencies and scripts
```

## 💻 Getting Started

To run this project locally, follow these steps:

1. **Clone the repository**
   ```bash
   git clone https://github.com/akashprabhu683/My_Portfolio.git
   cd akash-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **View the site**
   Open [http://localhost:3000](http://localhost:3000) in your browser.

## ✍️ Customizing Content

If you want to use this template or update the information, simply edit the `data/portfolio.ts` file. 
The entire application pulls data dynamically from this file, meaning you rarely need to modify the React components to update your resume, add new projects, or change your bio.

## 📬 Contact

- **Email**: akashprabhu0302@gmail.com
- **LinkedIn**: [Akash Daniel Prabhu](https://www.linkedin.com/in/akash-daniel-prabhu)
- **GitHub**: [@akashprabhu683](https://github.com/akashprabhu683)
