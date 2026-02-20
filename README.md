# Simple React App - Azure Deployment

A simple React application deployed on Azure Static Web Apps for Cloud Computing assignment.

## Features
- Interactive counter component
- Modern gradient UI design
- Responsive layout
- React 18 with hooks

## Local Development

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation
```bash
npm install
```

### Run Development Server
```bash
npm start
```
The app will open at [http://localhost:3000](http://localhost:3000)

### Build for Production
```bash
npm run build
```

## Deployment to Azure Static Web Apps

1. Push this code to GitHub
2. Create an Azure Static Web App resource
3. Connect your GitHub repository
4. Configure build settings:
   - **App location**: `/`
   - **Api location**: (leave empty)
   - **Output location**: `build`

Azure will automatically:
- Install dependencies using `npm install`
- Build the app using `npm run build`
- Deploy the `build` folder

## Technologies Used
- React 18
- React Scripts 5
- Azure Static Web Apps
- GitHub Actions (for CI/CD)

## Project Structure
```
ankita_cc2/
├── public/
│   └── index.html
├── src/
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── .gitignore
├── package.json
└── README.md
```

## License
MIT
