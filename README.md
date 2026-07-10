# Production Control Board - Daily Dashboard

A modern, responsive web-based dashboard for tracking daily production metrics, quality control, and operational issues in real-time.

## 📊 Features

- **Real-time Dashboard**: Live production metrics with auto-updating clock
- **Production Tracking**: Monitor production by line, model, and time shift
- **Quality Metrics**: Track pass/fail rates with visual status indicators
- **Performance Analytics**: 
  - Total production vs target
  - Achievement percentage
  - Quality pass rate
  - Downtime tracking
- **Issues & Remarks**: Centralized view of all production issues and notes
- **Data Management**:
  - Add new production entries
  - Filter by production line
  - Export data to CSV
  - Print-friendly reports
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Local Storage**: Data persists in browser

## 🚀 Quick Start

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No server required - runs entirely in the browser

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Ainurr190/Production-Control-Board.git
cd Production-Control-Board
```

2. Open in browser:
```bash
# Simply open the index.html file in your web browser
# Or use a local server:
python -m http.server 8000
# Then navigate to http://localhost:8000
```

## 📋 Dashboard Structure

### Summary Cards
- **Total Production**: Units produced today
- **Target**: Target production units
- **Achievement**: Percentage of target achieved
- **Quality Pass Rate**: Percentage of items passing QC
- **Total Downtime**: Minutes of production downtime

### Production Details Table
Displays detailed metrics for each production shift:
- Line number and model
- Time shift period
- Cycle time and sample size
- Quality metrics (Pass/Fail counts and rates)
- Production target vs actual
- Break time and downtime
- Remarks and notes

### Issues & Remarks Section
Centralized view of all production issues

## 🎯 How to Use

### Adding Production Data
1. Click the **➕ Add Entry** button
2. Fill in the production details
3. Click **Save**

### Filtering Data
Use the **Filter by Line** dropdown to view metrics for a specific production line.

### Exporting Data
1. Click **📥 Export CSV** to download data
2. Use for further analysis in Excel

### Printing Reports
1. Click **🖨️ Print**
2. Customize print settings as needed

## 🔧 Technical Details

### Files Structure
```
Production-Control-Board/
├── index.html           # Main HTML structure
├── styles.css           # Styling and responsive design
├── script.js            # JavaScript logic and data management
├── data/
│   └── sample-data.json # Sample production data
└── README.md            # Documentation
```

### Technology Stack
- **HTML5**: Semantic markup
- **CSS3**: Modern styling with gradients and animations
- **Vanilla JavaScript**: No frameworks required
- **LocalStorage API**: Data persistence

## 📱 Responsive Design

- **Desktop**: Full-featured dashboard (1024px+)
- **Tablet**: Optimized grid layout (768px - 1023px)
- **Mobile**: Single-column layout (< 768px)
- **Print**: Optimized for paper output

## 🎨 Color Scheme

- **Primary**: Purple gradient (#667eea - #764ba2)
- **Success**: Green (#28a745)
- **Warning**: Yellow (#ffc107)
- **Danger**: Red (#dc3545)

## 🚀 Future Enhancements

- [ ] Backend database integration
- [ ] User authentication & multi-user support
- [ ] Real-time data sync across multiple devices
- [ ] Advanced analytics and reporting
- [ ] Mobile app
- [ ] API integration with production equipment
- [ ] Email/SMS alerts for critical issues
- [ ] Historical data tracking and trends

## 📝 Data Entry Guidelines

### Quality Control
- **Sample**: Total items checked
- **Pass**: Items meeting quality standards
- **Fail**: Items not meeting standards

### Production Metrics
- **Target**: Expected number of units for the shift
- **Actual**: Actual number of units produced

### Time Tracking
- **Break Time**: Scheduled rest periods (minutes)
- **Down Time**: Equipment or process downtime (minutes)

## 📄 License

This project is open source and available under the MIT License.

## 📞 Support

For issues, questions, or suggestions, please create an issue in the repository.

---

**Made with ❤️ for Production Excellence**

Last Updated: 2026-07-10
