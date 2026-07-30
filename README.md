# Chandra Villa - Premium Stay in Ambalangoda 🌴

A beautifully designed, premium landing page for **Chandra Villa**, a luxury tourist accommodation located in Ambalangoda, Sri Lanka. This project was built to provide an elegant and fast user experience to showcase the villa's amenities, gallery, and booking inquiries.

**🌐 Live Demo:** [https://chandrademovilla.lumnixsolutions.site](https://chandrademovilla.lumnixsolutions.site/)

## 📸 Screenshots
*(You can add your screenshots here later)*
<details>
<summary>Click to view screenshots</summary>

![Home Page](public/images/home-screenshot.jpg)
![Gallery](public/images/gallery-screenshot.jpg)

</details>

## ✨ Features

- **Modern & Premium Design**: Custom CSS with tropical color palettes and elegant typography (Playfair Display & Inter).
- **Smooth Animations**: Scroll-reveal animations and interactive elements powered by Framer Motion.
- **Fully Responsive**: Flawless experience across desktop, tablet, and mobile devices.
- **Optimized for Shared Hosting**: Custom server configuration to smoothly run a Next.js App on cPanel via Phusion Passenger without memory exhaustion (OOM) errors.

## 🛠️ Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **UI Library**: [React 18](https://reactjs.org/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Styling**: Pure CSS Modules & Global Vanilla CSS (No Tailwind)

## 🚀 Getting Started Locally

To run this project on your local machine:

1. **Clone the repository**
   ```bash
   git clone https://github.com/infor-abeysekara/Chandra-Villa-Landing.git
   cd Chandra-Villa-Landing
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```
   *Alternatively, you can just double-click the `run_dev.bat` script on Windows.*

4. Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## 🌍 Deployment (cPanel)

This app has been specifically customized to deploy on traditional **cPanel Shared Hosting** environments that support the *Setup Node.js App* feature.

1. Build the project using `npm run build` or by running the `build_for_cpanel.bat` file.
2. The `server.js` file handles the application initialization in production mode (`dev: false`).
3. It automatically fixes Linux `.next` folder permissions (chmod 755) on server startup to prevent `EACCES 503` errors.
4. Upload all files (including `.next`, `package.json`, and `server.js`) to the cPanel application folder and click **Restart** in the Node.js App Dashboard.

---
*Developed with ❤️ for Chandra Villa, Ambalangoda.*
