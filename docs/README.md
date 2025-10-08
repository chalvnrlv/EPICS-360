# EPICS-360 Virtual Tour

🌿 **Kebun Raya Balikpapan Virtual Tour 360°**

A comprehensive virtual tour experience showcasing the natural beauty of Kebun Raya Balikpapan through immersive 360° panoramic views.

## 🚀 Features

- **360° Panoramic Views**: Immersive virtual tour experience
- **Multiple Tracks**: Explore different areas of the botanical garden
  - 🏞️ Track Embung (51 scenes)
  - 🌲 Track Hutan Paping (55 scenes)
  - 🌺 Track Orchidarium (coming soon)
- **Interactive Navigation**: Scene-by-scene exploration with hotspots
- **Responsive Design**: Optimized for desktop and mobile devices
- **Professional UI**: Modern and intuitive user interface

## 📁 Project Structure

```
EPICS-360/
├── src/                    # Source code
│   ├── assets/            # Static assets
│   │   ├── icons/         # UI icons and images
│   │   ├── tiles/         # 360° panoramic image tiles
│   │   └── vendor/        # Third-party libraries
│   ├── data/              # Tour configuration data
│   │   ├── data.js        # Embung track data
│   │   └── data-hutan-paping.js  # Hutan Paping track data
│   ├── scripts/           # JavaScript files
│   │   ├── index.js       # Main tour functionality
│   │   └── landing.js     # Landing page interactions
│   ├── styles/            # CSS stylesheets
│   │   ├── style.css      # Main tour styles
│   │   └── landing-style.css  # Landing page styles
│   └── views/             # HTML templates
│       ├── landing.html   # Main landing page
│       ├── track-embung.html        # Embung track tour
│       ├── track-hutan-paping.html  # Hutan Paping track tour
│       └── track-orchidarium.html   # Orchidarium track (placeholder)
├── public/                # Public assets (build output)
├── docs/                  # Documentation
├── package.json           # Project dependencies
└── README.md             # Project documentation
```

## 🛠️ Technologies Used

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **360° Engine**: Marzipano.js
- **Build Tool**: Vite
- **Dependencies**: 
  - Marzipano (360° panoramic viewer)
  - Screenfull (fullscreen API)
  - Bowser (browser detection)

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm or yarn package manager
- Modern web browser with WebGL support

## ⚡ Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/chalvnrlv/EPICS-360.git
   cd EPICS-360
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:3000`

## 🏗️ Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run code linting

### Adding New Tracks

1. **Prepare 360° images**: Convert panoramic images to cube tiles
2. **Create data file**: Generate scene configuration in `src/data/`
3. **Add HTML view**: Create new track template in `src/views/`
4. **Update landing page**: Add track card and navigation logic

### Development Guidelines

- Follow ES6+ JavaScript standards
- Use semantic HTML5 elements
- Implement responsive CSS design
- Maintain consistent code formatting
- Add comments for complex logic

## 🌐 Deployment

### Production Build

```bash
npm run build
```

The built files will be in the `dist/` directory, ready for deployment to any static hosting service.

### Hosting Options

- GitHub Pages
- Netlify
- Vercel
- AWS S3 + CloudFront

## 📊 Performance

- **Optimized Tile Loading**: Progressive image loading for smooth performance
- **Responsive Images**: Multiple resolution levels for different devices
- **Caching Strategy**: Browser caching for faster subsequent visits
- **Bundle Optimization**: Minified and compressed assets

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Team

- **Developer**: Chalvin
- **Institution**: Universitas Balikpapan
- **Course**: EPICS AR - Semester 7

## 📞 Support

For support or questions, please contact:
- Email: [your-email@example.com]
- GitHub Issues: [Create an issue](https://github.com/chalvnrlv/EPICS-360/issues)

## 🙏 Acknowledgments

- Kebun Raya Balikpapan for providing access and content
- Marzipano.js team for the excellent 360° viewer
- Open source community for tools and libraries

---

**Built with ❤️ for environmental education and virtual exploration**