#!/usr/bin/env python3
"""
Add dummy prescription data to Kerala Health database
"""

import sys
import os
from datetime import datetime, timedelta
import random

# Add the project root to Python path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from database import newDatabase as db

def add_dummy_prescriptions():
    """Add sample prescription data"""
    
    # Sample patient data (Aadhaar numbers)
    patients = [
        (123456789012, "Rajesh Kumar"),
        (234567890123, "Priya Sharma"), 
        (345678901234, "Amit Patel"),
        (456789012345, "Sunita Devi"),
        (567890123456, "Ramesh Gupta"),
        (678901234567, "Kavita Singh"),
        (789012345678, "Mohan Das"),
        (890123456789, "Lakshmi Nair")
    ]
    
    # Sample doctors
    doctors = [
        (111111111111, "Dr. Priya Nair"),
        (222222222222, "Dr. Rajesh Menon"),
        (333333333333, "Dr. Sita Kumari"),
        (444444444444, "Dr. Arun Kumar"),
        (555555555555, "Dr. Maya Pillai")
    ]
    
    # Sample diagnoses and medications
    medical_data = [
        {
            "diagnosis": "Hypertension",
            "medications": "Amlodipine 5mg - Take once daily in the morning\nLisinopril 10mg - Take once daily",
            "instructions": "Monitor blood pressure daily. Avoid high sodium foods. Regular exercise recommended."
        },
        {
            "diagnosis": "Type 2 Diabetes",
            "medications": "Metformin 500mg - Take twice daily with meals\nGlimepiride 2mg - Take once daily before breakfast",
            "instructions": "Check blood sugar levels regularly. Follow diabetic diet. Take medications with food."
        },
        {
            "diagnosis": "Common Cold",
            "medications": "Paracetamol 500mg - Take as needed for fever (max 4 times daily)\nCetirizine 10mg - Take once daily for runny nose",
            "instructions": "Rest well. Drink plenty of fluids. Avoid cold foods and drinks."
        },
        {
            "diagnosis": "Gastritis",
            "medications": "Omeprazole 20mg - Take once daily before breakfast\nDomperidone 10mg - Take 30 minutes before meals",
            "instructions": "Avoid spicy and oily foods. Eat small frequent meals. Avoid smoking and alcohol."
        },
        {
            "diagnosis": "Migraine",
            "medications": "Sumatriptan 50mg - Take at onset of headache\nPropranolol 40mg - Take twice daily for prevention",
            "instructions": "Identify and avoid triggers. Maintain regular sleep schedule. Stay hydrated."
        },
        {
            "diagnosis": "Bronchitis",
            "medications": "Azithromycin 500mg - Take once daily for 3 days\nSalbutamol inhaler - 2 puffs as needed for breathing difficulty",
            "instructions": "Complete the antibiotic course. Use inhaler as directed. Avoid dust and smoke."
        },
        {
            "diagnosis": "Arthritis",
            "medications": "Diclofenac 50mg - Take twice daily after meals\nCalcium + Vitamin D3 - Take once daily",
            "instructions": "Apply hot/cold compress as needed. Gentle exercises recommended. Avoid prolonged standing."
        },
        {
            "diagnosis": "Anxiety",
            "medications": "Alprazolam 0.25mg - Take as needed (max twice daily)\nSertraline 25mg - Take once daily in morning",
            "instructions": "Practice relaxation techniques. Regular exercise helps. Avoid caffeine and alcohol."
        }
    ]
    
    print("Adding dummy prescription data...")
    
    # Generate prescriptions for each patient
    for patient_aadhaar, patient_name in patients:
        # Add 2-4 prescriptions per patient
        num_prescriptions = random.randint(2, 4)
        
        for i in range(num_prescriptions):
            # Random doctor
            doctor_aadhaar, doctor_name = random.choice(doctors)
            
            # Random medical condition
            medical_info = random.choice(medical_data)
            
            # Random dates (within last 6 months)
            days_ago = random.randint(1, 180)
            prescribed_date = (datetime.now() - timedelta(days=days_ago)).strftime('%Y-%m-%d')
            
            # Follow-up date (1-4 weeks after prescription)
            followup_days = random.randint(7, 28)
            followup_date = (datetime.now() - timedelta(days=days_ago) + timedelta(days=followup_days)).strftime('%Y-%m-%d')
            
            # Prescription data
            prescription_data = [
                patient_aadhaar,           # Patient Aadhaar
                patient_name,              # Patient Name
                doctor_name,               # Doctor Name
                doctor_aadhaar,            # Doctor Aadhaar
                medical_info["diagnosis"], # Diagnosis
                medical_info["medications"], # Medications
                medical_info["instructions"], # Instructions
                followup_date,             # Followup Date
                prescribed_date            # Prescribed Date
            ]
            
            try:
                result, status = db.insertPrescription(prescription_data)
                if status == 200:
                    print(f"✓ Added prescription for {patient_name} - {medical_info['diagnosis']}")
                else:
                    print(f"✗ Failed to add prescription for {patient_name}: {result}")
            except Exception as e:
                print(f"✗ Error adding prescription for {patient_name}: {e}")
    
    print(f"\nDummy prescription data added successfully!")
    print(f"Added prescriptions for {len(patients)} patients")

def add_sample_users():
    """Add sample users if they don't exist"""
    print("Adding sample users...")
    
    sample_users = [
        [123456789012, "Rajesh Kumar", "9876543210", "rajesh@example.com", "12-3456-7890-1234", "patient", "password123"],
        [234567890123, "Priya Sharma", "9876543211", "priya@example.com", "12-3456-7890-1235", "patient", "password123"],
        [345678901234, "Amit Patel", "9876543212", "amit@example.com", "12-3456-7890-1236", "patient", "password123"],
        [456789012345, "Sunita Devi", "9876543213", "sunita@example.com", "12-3456-7890-1237", "patient", "password123"],
        [567890123456, "Ramesh Gupta", "9876543214", "ramesh@example.com", "12-3456-7890-1238", "patient", "password123"],
        [678901234567, "Kavita Singh", "9876543215", "kavita@example.com", "12-3456-7890-1239", "patient", "password123"],
        [789012345678, "Mohan Das", "9876543216", "mohan@example.com", "12-3456-7890-1240", "patient", "password123"],
        [890123456789, "Lakshmi Nair", "9876543217", "lakshmi@example.com", "12-3456-7890-1241", "patient", "password123"]
    ]
    
    for user_data in sample_users:
        try:
            result, status = db.insertUser(user_data)
            if status == 200:
                print(f"✓ Added user: {user_data[1]}")
            else:
                print(f"✗ User {user_data[1]} may already exist")
        except Exception as e:
            print(f"✗ Error adding user {user_data[1]}: {e}")

def add_sample_doctors():
    """Add sample doctors"""
    print("Adding sample doctors...")
    
    sample_doctors = [
        ("Dr. Priya Nair", "Kerala Medical College", "9876540001", 111111111111, "doctor123"),
        ("Dr. Rajesh Menon", "Government General Hospital", "9876540002", 222222222222, "doctor123"),
        ("Dr. Sita Kumari", "Ernakulam Medical Center", "9876540003", 333333333333, "doctor123"),
        ("Dr. Arun Kumar", "Kozhikode Hospital", "9876540004", 444444444444, "doctor123"),
        ("Dr. Maya Pillai", "Thrissur Medical College", "9876540005", 555555555555, "doctor123")
    ]
    
    for doctor_data in sample_doctors:
        try:
            result, status = db.insertDoctorTable(*doctor_data)
            if status == 200:
                print(f"✓ Added doctor: {doctor_data[0]}")
            else:
                print(f"✗ Doctor {doctor_data[0]} may already exist")
        except Exception as e:
            print(f"✗ Error adding doctor {doctor_data[0]}: {e}")

if __name__ == "__main__":
    print("Kerala Health - Adding Dummy Prescription Data")
    print("=" * 50)
    
    try:
        # Initialize database
        db.createTable()
        print("✓ Database initialized")
        
        # Add sample users first
        add_sample_users()
        
        # Add sample doctors
        add_sample_doctors()
        
        # Add prescription data
        add_dummy_prescriptions()
        
        print("\n" + "=" * 50)
        print("✓ All dummy data added successfully!")
        print("You can now test the prescription features in the app.")
        
    except Exception as e:
        print(f"✗ Error: {e}")
        sys.exit(1)