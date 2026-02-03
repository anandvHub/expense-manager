# MariaDB Database Setup Guide

This guide will help you configure the Expense Manager application to connect to your MariaDB database.

## Prerequisites

- MariaDB server installed and running
- Database `prabha` already created
- Python 3.8 or higher

## Step 1: Install Dependencies

Navigate to the backend directory and install required packages:

```bash
cd backend
pip install -r requirements.txt
```

This will install:
- `PyMySQL` - Python MariaDB/MySQL driver (Windows-compatible)
- `python-dotenv` - Environment variable management
- All other Flask dependencies

## Step 2: Configure Database Credentials

1. Copy the example environment file:
   ```bash
   copy .env.example .env
   ```

2. Edit `.env` file with your MariaDB credentials:
   ```env
   DB_USER=root
   DB_PASSWORD=your_actual_password
   DB_HOST=localhost
   DB_PORT=3306
   DB_NAME=prabha
   SECRET_KEY=your-secret-key-here
   ```

   **Important**: Replace `your_actual_password` with your actual MariaDB password.

## Step 3: Verify Database Access

Ensure you can connect to MariaDB:

```bash
mysql -u root -p
```

Then verify the database exists:
```sql
SHOW DATABASES;
USE prabha;
```

## Step 4: Initialize Database Tables

Run the initialization script to create tables with `expense_` prefix:

```bash
python init_db.py
```

This will:
- Create the `expense_transactions` table
- Optionally add sample data for testing

### Table Structure

The script creates the following table:

**expense_transactions**
- `id` (INT, Primary Key, Auto Increment)
- `description` (VARCHAR(255), NOT NULL)
- `amount` (FLOAT, NOT NULL)
- `type` (VARCHAR(10), NOT NULL) - 'income' or 'expense'
- `category` (VARCHAR(50), NOT NULL)
- `date` (DATETIME, DEFAULT CURRENT_TIMESTAMP)

## Step 5: Start the Application

```bash
python app.py
```

The Flask server will start on `http://localhost:5000`

## Troubleshooting

### Connection Refused Error

**Problem**: `Can't connect to MySQL server on 'localhost'`

**Solutions**:
1. Verify MariaDB is running:
   ```bash
   # Windows
   net start MariaDB
   ```
2. Check if MariaDB is listening on port 3306
3. Try using `127.0.0.1` instead of `localhost` in `.env`

### Authentication Error

**Problem**: `Access denied for user 'root'@'localhost'`

**Solutions**:
1. Verify password in `.env` file is correct
2. Check user permissions:
   ```sql
   GRANT ALL PRIVILEGES ON prabha.* TO 'root'@'localhost';
   FLUSH PRIVILEGES;
   ```

### Database Does Not Exist

**Problem**: `Unknown database 'prabha'`

**Solution**: Create the database:
```sql
CREATE DATABASE prabha CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### PyMySQL Installation Issues

**Problem**: Error installing PyMySQL

**Solution**: Try upgrading pip first:
```bash
python -m pip install --upgrade pip
pip install PyMySQL
```

## Verifying the Setup

1. Start the backend server: `python app.py`
2. Test the API endpoints:
   ```bash
   # Get all expenses
   curl http://localhost:5000/api/expenses
   
   # Get summary
   curl http://localhost:5000/api/summary
   ```

3. You should see JSON responses with your data

## Environment Variables Reference

| Variable | Description | Default |
|----------|-------------|---------|
| `DB_USER` | MariaDB username | `root` |
| `DB_PASSWORD` | MariaDB password | `` (empty) |
| `DB_HOST` | Database host | `localhost` |
| `DB_PORT` | Database port | `3306` |
| `DB_NAME` | Database name | `prabha` |
| `SECRET_KEY` | Flask secret key | `dev-secret-key` |

## Security Notes

- **Never commit `.env` file** to version control (already in `.gitignore`)
- Use strong passwords for production
- Change `SECRET_KEY` to a random string in production
- Consider using environment-specific configuration files

## Next Steps

Once the database is configured and running:
1. Start the backend server: `python app.py`
2. Navigate to the frontend directory
3. Start the Angular development server: `npm start`
4. Access the application at `http://localhost:4200`
