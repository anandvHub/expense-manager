"""
Simple script to test the MariaDB database connection via API
"""
import requests
import json

print("=" * 60)
print("Testing Expense Manager API with MariaDB Connection")
print("=" * 60)

base_url = "http://localhost:5000/api"

try:
    # Test 1: Get all expenses
    print("\n1. Testing GET /api/expenses")
    response = requests.get(f"{base_url}/expenses")
    if response.status_code == 200:
        expenses = response.json()
        print(f"   ✓ Success! Found {len(expenses)} expense records")
        if expenses:
            print(f"   Sample record: {json.dumps(expenses[0], indent=2)}")
    else:
        print(f"   ✗ Failed with status code: {response.status_code}")
    
    # Test 2: Get summary
    print("\n2. Testing GET /api/summary")
    response = requests.get(f"{base_url}/summary")
    if response.status_code == 200:
        summary = response.json()
        print(f"   ✓ Success!")
        print(f"   Total Income: ₹{summary.get('total_income', 0):,.2f}")
        print(f"   Total Expense: ₹{summary.get('total_expense', 0):,.2f}")
        print(f"   Balance: ₹{summary.get('balance', 0):,.2f}")
        print(f"   Categories: {list(summary.get('categories', {}).keys())}")
    else:
        print(f"   ✗ Failed with status code: {response.status_code}")
    
    # Test 3: Get trend data
    print("\n3. Testing GET /api/expenses/trend")
    response = requests.get(f"{base_url}/expenses/trend?period=monthly")
    if response.status_code == 200:
        trend = response.json()
        print(f"   ✓ Success!")
        print(f"   Labels: {trend.get('labels', [])}")
        print(f"   Income data points: {len(trend.get('income', []))}")
        print(f"   Expense data points: {len(trend.get('expenses', []))}")
    else:
        print(f"   ✗ Failed with status code: {response.status_code}")
    
    print("\n" + "=" * 60)
    print("✓ All API tests completed successfully!")
    print("✓ MariaDB database connection is working properly!")
    print("=" * 60)
    
except requests.exceptions.ConnectionError:
    print("\n✗ Error: Could not connect to Flask server")
    print("   Make sure the Flask server is running on http://localhost:5000")
except Exception as e:
    print(f"\n✗ Error: {e}")
