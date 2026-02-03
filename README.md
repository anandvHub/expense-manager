# Expense Manager

A full-stack expense tracking application built with Angular and Flask, using MariaDB for data persistence.

## Features

- 📊 **Dashboard** - View income, expenses, and balance at a glance
- 💰 **Transaction Management** - Add, edit, and delete income/expense records
- 📈 **Charts & Analytics** - Visualize spending by category and trends over time
- 🗄️ **MariaDB Integration** - Persistent data storage with relational database
- 🎨 **Modern UI** - Premium, responsive design with smooth animations

## Tech Stack

### Frontend
- **Angular** - Modern web framework
- **TypeScript** - Type-safe development
- **Chart.js** - Data visualization
- **CSS3** - Custom styling with animations

### Backend
- **Flask** - Python web framework
- **SQLAlchemy** - ORM for database operations
- **PyMySQL** - MariaDB driver
- **Flask-CORS** - Cross-origin resource sharing

### Database
- **MariaDB** - Relational database management system

## Project Structure

```
expense-manager/
├── backend/
│   ├── app.py              # Flask application
│   ├── models.py           # Database models
│   ├── config.py           # Configuration
│   ├── init_db.py          # Database initialization script
│   ├── requirements.txt    # Python dependencies
│   ├── .env.example        # Environment variables template
│   └── DATABASE_SETUP.md   # Database setup guide
│
└── frontend/
    ├── src/
    │   ├── app/
    │   │   ├── app.ts              # Main component
    │   │   ├── app.html            # Component template
    │   │   ├── app.css             # Component styles
    │   │   └── expense.service.ts  # API service
    │   ├── styles.css              # Global styles
    │   └── main.ts                 # Application entry point
    ├── angular.json                # Angular configuration
    └── package.json                # Node dependencies
```

## Setup Instructions

### Prerequisites

- Node.js (v18 or higher)
- Python 3.8+
- MariaDB Server

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Create a virtual environment:
   ```bash
   python -m venv venv
   venv\Scripts\activate  # Windows
   ```

3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Configure environment variables:
   ```bash
   copy .env.example .env
   ```
   Edit `.env` and set your MariaDB credentials:
   ```env
   DB_USER=root
   DB_PASSWORD=your_password
   DB_HOST=localhost
   DB_PORT=3306
   DB_NAME=prabha
   ```

5. Initialize the database:
   ```bash
   python init_db.py
   ```

6. Start the Flask server:
   ```bash
   python app.py
   ```
   Backend will run on `http://localhost:5001`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```
   Frontend will run on `http://localhost:4201`

## Usage

1. Open your browser and navigate to `http://localhost:4201`
2. Use the dashboard to:
   - View your financial summary
   - Add new income or expense transactions
   - Edit or delete existing records
   - Analyze spending patterns with charts
   - Track trends over time

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/expenses` | Get all expenses |
| POST | `/api/expenses` | Add new expense |
| PUT | `/api/expenses/:id` | Update expense |
| DELETE | `/api/expenses/:id` | Delete expense |
| GET | `/api/summary` | Get financial summary |
| GET | `/api/expenses/trend` | Get trend data |

## Database Schema

**Table: `expense_transactions`**

| Column | Type | Description |
|--------|------|-------------|
| id | INT | Primary key (auto-increment) |
| description | VARCHAR(255) | Transaction description |
| amount | FLOAT | Transaction amount |
| type | VARCHAR(10) | 'income' or 'expense' |
| category | VARCHAR(50) | Transaction category |
| date | DATETIME | Transaction date |

## Configuration

### Port Configuration

- **Frontend:** Port 4201 (configured in `angular.json`)
- **Backend:** Port 5001 (configured in `app.py`)

### Database Configuration

Database connection is configured via environment variables in `.env` file. See `.env.example` for template.

## Development

### Running in Development Mode

Both servers support hot-reload:
- **Frontend:** Angular CLI watches for file changes
- **Backend:** Flask debug mode auto-reloads on code changes

### Adding New Features

1. **Backend:** Add routes in `app.py`, models in `models.py`
2. **Frontend:** Add components in `src/app/`, update service in `expense.service.ts`

## Security Notes

- Never commit `.env` files to version control
- Change `SECRET_KEY` in production
- Use strong database passwords
- Enable HTTPS in production
- Validate and sanitize all user inputs

## License

This project is open source and available under the MIT License.

## Author

Created as a personal expense tracking solution.
