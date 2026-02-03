"""
Database initialization script for Expense Manager
Creates tables in MariaDB database 'prabha' with 'expense_' prefix
"""
# Load environment variables BEFORE importing app
from dotenv import load_dotenv
load_dotenv()

from app import app, db
from models import Expense
from datetime import datetime


def init_database():
    """Initialize database tables"""
    with app.app_context():
        try:
            # Create all tables
            print("Creating database tables...")
            db.create_all()
            print("✓ Tables created successfully!")
            
            # Check if we need to add sample data
            existing_count = Expense.query.count()
            if existing_count == 0:
                print("\nNo existing data found. Would you like to add sample data? (y/n)")
                response = input().strip().lower()
                
                if response == 'y':
                    add_sample_data()
            else:
                print(f"\n✓ Database already contains {existing_count} expense records.")
                
        except Exception as e:
            print(f"✗ Error initializing database: {e}")
            print("\nTroubleshooting tips:")
            print("1. Ensure MariaDB is running")
            print("2. Check database credentials in .env file")
            print("3. Verify database 'prabha' exists")
            print("4. Ensure user has proper permissions")
            raise

def add_sample_data():
    """Add sample expense data for testing"""
    sample_expenses = [
        Expense(
            description="Grocery Shopping",
            amount=2500.00,
            type="expense",
            category="Food",
            date=datetime(2026, 1, 15)
        ),
        Expense(
            description="Salary",
            amount=50000.00,
            type="income",
            category="Salary",
            date=datetime(2026, 1, 1)
        ),
        Expense(
            description="Electricity Bill",
            amount=1200.00,
            type="expense",
            category="Utilities",
            date=datetime(2026, 1, 20)
        ),
        Expense(
            description="Freelance Project",
            amount=15000.00,
            type="income",
            category="Freelance",
            date=datetime(2026, 1, 25)
        ),
        Expense(
            description="Restaurant Dinner",
            amount=1800.00,
            type="expense",
            category="Food",
            date=datetime(2026, 2, 1)
        ),
    ]
    
    try:
        for expense in sample_expenses:
            db.session.add(expense)
        db.session.commit()
        print(f"✓ Added {len(sample_expenses)} sample expense records")
    except Exception as e:
        db.session.rollback()
        print(f"✗ Error adding sample data: {e}")
        raise

if __name__ == "__main__":
    print("=" * 50)
    print("Expense Manager - Database Initialization")
    print("=" * 50)
    init_database()
    print("\n" + "=" * 50)
    print("Database initialization complete!")
    print("=" * 50)
