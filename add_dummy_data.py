#!/usr/bin/env python3
import sys
import os
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from database import newDatabase as db
from datetime import datetime, timedelta
import random

def add_dummy_health_records():
    """Add dummy health records for testing"""
    
    # Sample Aadhaar numbers (12 digits)
    aadhaar_numbers = [
        123456789012,
        234567890123,
        345678901234,
        456789012345,
        567890123456
    ]
    
    # Sample hospitals
    hospitals = [
        "Government Medical College Hospital, Thiruvananthapuram",
        "Ernakulam General Hospital",
        "Kozhikode Medical College Hospital",
        "Government General Hospital, Chennai",
        "Victoria Hospital, Bangalore"
    ]
    
    # Sample diseases and reports
    conditions = [
        {"disease": "Hypertension", "report": "Blood pressure elevated, medication prescribed", "medications": "Amlodipine 5mg daily"},
        {"disease": "Diabetes Type 2", "report": "Blood sugar levels high, diet control advised", "medications": "Metformin 500mg twice daily"},
        {"disease": "Common Cold", "report": "Viral infection, rest recommended", "medications": "Paracetamol 500mg as needed"},
        {"disease": "Gastritis", "report": "Stomach inflammation, dietary changes needed", "medications": "Omeprazole 20mg daily"},
        {"disease": "Migraine", "report": "Severe headache, stress management advised", "medications": "Sumatriptan 50mg as needed"},
        {"disease": "Asthma", "report": "Breathing difficulties, inhaler prescribed", "medications": "Salbutamol inhaler"},
        {"disease": "Back Pain", "report": "Lower back strain, physiotherapy recommended", "medications": "Ibuprofen 400mg twice daily"},
        {"disease": "Fever", "report": "High temperature, viral infection suspected", "medications": "Paracetamol 500mg every 6 hours"}
    ]
    
    print("Adding dummy health records...")
    
    # Add records for each Aadhaar number
    for aadhaar in aadhaar_numbers:
        # Add 2-4 random records per person
        num_records = random.randint(2, 4)
        
        for i in range(num_records):
            condition = random.choice(conditions)
            hospital = random.choice(hospitals)
            
            # Generate random date within last 2 years
            days_ago = random.randint(1, 730)
            record_date = (datetime.now() - timedelta(days=days_ago)).strftime('%Y-%m-%d')
            
            record_data = [
                aadhaar,
                hospital,
                condition["report"],
                condition["disease"],
                condition["medications"],
                record_date
            ]
            
            try:
                result, status = db.insertHealthRecord(record_data)
                if status == 200:
                    print(f"✓ Added record for {aadhaar}: {condition['disease']}")
                else:
                    print(f"✗ Failed to add record for {aadhaar}: {result}")
            except Exception as e:
                print(f"✗ Error adding record for {aadhaar}: {e}")
    
    print("Dummy health records added successfully!")

def add_dummy_vitals():
    """Add dummy vital signs for testing"""
    
    aadhaar_numbers = [123456789012, 234567890123, 345678901234]
    
    print("Adding dummy vital signs...")
    
    for aadhaar in aadhaar_numbers:
        # Add 2-3 vital records per person
        for i in range(random.randint(2, 3)):
            vitals_data = [
                aadhaar,
                random.randint(110, 140),  # systolic BP
                random.randint(70, 90),    # diastolic BP
                random.randint(60, 100),   # heart rate
                random.randint(150, 180),  # height cm
                random.randint(50, 80),    # weight kg
                random.randint(95, 100)    # oxygen saturation
            ]
            
            try:
                result, status = db.insertVitals(vitals_data)
                if status == 200:
                    print(f"✓ Added vitals for {aadhaar}")
                else:
                    print(f"✗ Failed to add vitals for {aadhaar}: {result}")
            except Exception as e:
                print(f"✗ Error adding vitals for {aadhaar}: {e}")

if __name__ == "__main__":
    try:
        # Initialize database
        db.createTable()
        
        # Add dummy data
        add_dummy_health_records()
        add_dummy_vitals()
        
        print("\n✅ All dummy data added successfully!")
        
    except Exception as e:
        print(f"❌ Error: {e}")