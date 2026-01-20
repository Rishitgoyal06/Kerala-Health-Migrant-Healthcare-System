#!/usr/bin/env python3
import sys
import os
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from database import newDatabase as db

def add_dummy_users():
    """Add dummy users for testing"""
    
    # Sample users with matching Aadhaar numbers from health records
    users = [
        [123456789012, "Rajesh Kumar", "9876543210", "rajesh@example.com", "12-3456-7890-1234", "patient", "password123"],
        [234567890123, "Priya Sharma", "9876543211", "priya@example.com", "12-3456-7890-1235", "patient", "password123"],
        [345678901234, "Amit Patel", "9876543212", "amit@example.com", "12-3456-7890-1236", "patient", "password123"],
        [456789012345, "Sunita Devi", "9876543213", "sunita@example.com", "12-3456-7890-1237", "patient", "password123"],
        [567890123456, "Ramesh Gupta", "9876543214", "ramesh@example.com", "12-3456-7890-1238", "patient", "password123"]
    ]
    
    print("Adding dummy users...")
    
    for user_data in users:
        try:
            result, status = db.insertUser(user_data)
            if status == 200:
                print(f"✓ Added user: {user_data[1]} (Aadhaar: {user_data[0]})")
            else:
                print(f"✗ Failed to add user {user_data[1]}: {result}")
        except Exception as e:
            print(f"✗ Error adding user {user_data[1]}: {e}")
    
    print("Dummy users added successfully!")

def add_dummy_doctors():
    """Add dummy doctors for testing"""
    
    doctors = [
        ("Dr. Priya Nair", "Government Medical College Hospital", "9876540001", 111111111111, "doctor123"),
        ("Dr. Rajesh Kumar", "Ernakulam General Hospital", "9876540002", 222222222222, "doctor123"),
        ("Dr. Meera Singh", "Kozhikode Medical College Hospital", "9876540003", 333333333333, "doctor123")
    ]
    
    print("Adding dummy doctors...")
    
    for doctor_data in doctors:
        try:
            result, status = db.insertDoctorTable(*doctor_data)
            if status == 200:
                print(f"✓ Added doctor: {doctor_data[0]}")
            else:
                print(f"✗ Failed to add doctor {doctor_data[0]}: {result}")
        except Exception as e:
            print(f"✗ Error adding doctor {doctor_data[0]}: {e}")

if __name__ == "__main__":
    try:
        # Initialize database
        db.createTable()
        
        # Add dummy users and doctors
        add_dummy_users()
        add_dummy_doctors()
        
        print("\n✅ All dummy users added successfully!")
        print("\nTest Login Credentials:")
        print("Patient: Phone: 9876543210, Password: password123")
        print("Doctor: Phone: 9876540001, Password: doctor123")
        
    except Exception as e:
        print(f"❌ Error: {e}")