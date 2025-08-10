# Interactive Quadrant Chart Application

A dynamic 2x2 quadrant chart (bubble chart) web application built with Next.js and Recharts that allows users to select different axis statements and see the chart update in real-time.

## Features

### ✅ Core Requirements Implemented

1. **Dynamic Axis Selection**
   - Users can select one statement each for X-axis and Y-axis from a predefined list
   - Chart updates instantly when selections change
   - Axis labels update dynamically based on selected statements

2. **Quadrant Chart Output**
   - Displays a 2x2 quadrant scatter chart with bubbles
   - Each bubble represents a cluster with label and size
   - Bubble size and position derived from data associated with selected statements
   - Quadrant divisions clearly marked (Q1, Q2, Q3, Q4)

3. **Responsiveness**
   - Interface supports re-selection of statements
   - Chart updates on-the-fly without page refresh
   - Responsive design that works on different screen sizes

4. **Interactive Features**
   - Hover tooltips showing detailed information about each bubble
   - Interactive axis selectors with visual feedback
   - Real-time data table updates

### 🎯 Bonus Features

- **Interactive Tooltips**: Hover over bubbles to see cluster details
- **Modern UI**: Clean, professional design with Tailwind CSS
- **Data Table**: Synchronized table showing current axis data
- **Responsive Layout**: Works on desktop and mobile devices

## Technology Stack

- **Frontend Framework**: Next.js 15.4.6 (App Router)
- **Charting Library**: Recharts 2.12.7
- **Styling**: Tailwind CSS
- **Language**: JavaScript
- **Package Manager**: npm

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm

### Installation

1. Clone or download the project
2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Data Structure

The application uses sample data with 8 bubbles, each containing:
- **ID**: Unique identifier
- **Name**: Bubble label (Bubble 1-8)
- **Population**: Size of the bubble
- **Statement Values**: 8 different statement scores for each bubble
- **X/Y Coordinates**: Dynamically calculated based on selected statements

## How It Works

1. **Axis Selection**: Users select statements from dropdown menus for X and Y axes
2. **Data Mapping**: The application maps the selected statements to X and Y coordinates
3. **Chart Rendering**: Recharts renders the scatter plot with bubbles sized by population
4. **Real-time Updates**: Any change in axis selection immediately updates the chart and data table

## Project Structure

```
app/
├── components/
│   ├── QuadrantChart.js    # Main chart component
│   └── AxisSelector.js     # Axis selection component
├── data/
│   └── bubbleData.js       # Sample data and statements
├── globals.css             # Global styles
├── layout.js               # Root layout
└── page.js                 # Main page component
```

## Customization

### Adding New Data

To add new bubble data, modify `app/data/bubbleData.js`:

```javascript
export const bubbleData = [
  {
    id: 9,
    name: "Bubble 9",
    population: 150,
    statement1: 2.5,
    statement2: -1.8,
    // ... add all 8 statements
  }
];
```

### Adding New Statements

To add new axis statements, update the `axisStatements` array in the same file.

### Styling

The application uses Tailwind CSS for styling. Modify classes in the components to change appearance.

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Performance

- Optimized with Next.js App Router
- Efficient re-rendering with React hooks
- Responsive chart sizing
- Minimal bundle size

## Future Enhancements

- Export functionality (PNG, PDF)
- More chart types
- Data import/export
- Advanced filtering options
- Animation effects
- Dark mode support

## License

This project is created for demonstration purposes.

---

**Note**: This application fulfills all the requirements specified in the Senior Software Development Assignment, including the bonus interactive features.
