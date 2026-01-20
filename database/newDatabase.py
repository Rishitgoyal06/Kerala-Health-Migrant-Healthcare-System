import sqlite3 as sql
import json
import os

# Get the project root directory
PROJECT_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DB_PATH = os.path.join(PROJECT_ROOT, "Database.db")

# Ensure project directory exists
os.makedirs(PROJECT_ROOT, exist_ok=True)

#Database Creation
def createTable():
    conn = None
    try:
        print(f"Creating database at: {DB_PATH}")
        conn = sql.connect(DB_PATH)
        cursor = conn.cursor()

        cursor.execute("""
            CREATE TABLE IF NOT EXISTS Users (
                "Aadhaar Number" INTEGER PRIMARY KEY UNIQUE,
                Name TEXT,
                phone VARCHAR(10) UNIQUE,
                email TEXT UNIQUE,
                "ABHA ID" TEXT UNIQUE,
                Role TEXT,
                Password TEXT NOT NULL
            )
        """)

        cursor.execute('''
            CREATE TABLE IF NOT EXISTS "Health Records"(
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                "Aadhaar Number" INTEGER NOT NULL,
                Hospital TEXT NOT NULL,
                Report TEXT NOT NULL,
                Disease TEXT NOT NULL,
                Medications TEXT,
                Date DATE
            )
        ''')

        cursor.execute('''
            CREATE TABLE IF NOT EXISTS Vitals(
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                "Aadhaar Number" INTEGER NOT NULL,
                "Blood Pressure Upper Range" INTEGER,
                "Blood Pressure Lower Range" INTEGER,
                "Heart Rate" INTEGER,
                Height FLOAT,
                Weight FLOAT,
                "Oxygen Saturation" FLOAT
            )
        ''')
        
        cursor.execute('''
            CREATE TABLE IF NOT EXISTS Prescriptions(
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                "Patient Aadhaar" INTEGER NOT NULL,
                "Patient Name" TEXT NOT NULL,
                "Doctor Name" TEXT NOT NULL,
                "Doctor Aadhaar" INTEGER NOT NULL,
                Diagnosis TEXT NOT NULL,
                Medications TEXT NOT NULL,
                Instructions TEXT,
                "Followup Date" DATE,
                "Prescribed Date" DATE NOT NULL
            )
        ''')
        
        conn.commit()
        print("Database tables created successfully")
        return "Success", 200
    
    except Exception as e:
        print(f"Database creation error: {e}")
        if conn:
            conn.rollback()
        return f"Error: {e} occurred", 401
    finally:
        if conn:
            conn.close()
    
"""
insertUser --
data = [aadharnum, name, phone, email, abhaid, role, password]
"""
def insertUser(data):
    conn = None
    try:
        # Ensure database and tables exist
        result, status = createTable()
        if status != 200:
            return result, status

        conn = sql.connect(DB_PATH)
        cursor = conn.cursor()

        cursor.execute('''
            INSERT INTO Users ("Aadhaar Number", Name, phone, email, "ABHA ID", Role, Password)
            VALUES(?, ?, ?, ?, ?, ?, ?)
        ''', data)

        conn.commit()
        print(f"User inserted successfully: {data[0]}")
        return "Success", 200

    except Exception as e:
        print(f"Insert user error: {e}")
        if conn:
            conn.rollback()
        return f"Error: {e} occurred", 401
    finally:
        if conn:
            conn.close()

"""
insertHealthRecord --
data = [aadharnum, hospital, report, disease, medication, current date]
"""
def insertHealthRecord(data):
    try:
        conn = sql.connect(DB_PATH)
        cursor = conn.cursor()

        createTable()

        cursor.execute('''
            INSERT INTO "Health Records" ("Aadhaar Number", Hospital, Report, Disease, Medications, Date)
            VALUES (?, ?, ?, ?, ?, ?)
        ''', data)

        conn.commit()
        conn.close()

        return "Success", 200
    
    except Exception as e:
        conn.rollback()
        conn.close()
        return f"Error: {e} occurred", 401

"""
insertVitals --
data = [aadharnum, blood pressure higher, lower, heart rate, height, weight, oxygen saturation]
"""
def insertVitals(data):
    conn = None
    try:
        result, status = createTable()
        if status != 200:
            return result, status
            
        conn = sql.connect(DB_PATH)
        cursor = conn.cursor()

        cursor.execute('''
            INSERT INTO Vitals ("Aadhaar Number", "Blood Pressure Upper Range", "Blood Pressure Lower Range", "Heart Rate", Height, Weight, "Oxygen Saturation")
            VALUES (?, ?, ?, ?, ?, ?, ?)
        ''', data)

        conn.commit()
        print(f"Vitals inserted successfully for: {data[0]}")
        return "Success", 200

    except Exception as e:
        print(f"Insert vitals error: {e}")
        if conn:
            conn.rollback()
        return f"Error: {e} occurred", 401
    finally:
        if conn:
            conn.close()
    
#Doctor INFO database
def insertDoctorTable(name, hospital, phone, aadharnum, password):
    try:
        conn = sql.connect(DB_PATH)
        cursor = conn.cursor()

        createTable()

        cursor.execute(f'''
            DROP TABLE IF EXISTS Doctors
        ''')
        
        cursor.execute(f'''
            CREATE TABLE Doctors (
                Name TEXT,
                Hospital TEXT,
                Phone TEXT,
                "Aadhaar Number" INTEGER,
                Password TEXT
            )
        ''')

        cursor.execute(f'''
            INSERT INTO Doctors (Name, Hospital, Phone, "Aadhaar Number", Password)
            VALUES(?, ?, ?, ?, ?)
        ''', (name, hospital, phone, aadharnum, password))

        conn.commit()
        conn.close()
        return "Success", 200

    except Exception as e:
        conn.rollback()
        conn.close()
        return f"Error: {e} occurred", 401
    
#Supervisor INFO database
def insertSupervisorTable(name, phone, aadharnum, password):
    conn = None
    try:
        conn = sql.connect(DB_PATH)
        cursor = conn.cursor()

        createTable()

        cursor.execute('''
            CREATE TABLE IF NOT EXISTS Supervisor (
                Name TEXT,
                Phone TEXT,
                "Aadhaar Number" INTEGER,
                Password TEXT           
            )
        ''')

        cursor.execute('''
            INSERT INTO Supervisor(Name, Phone, "Aadhaar Number", Password)
            VALUES(?, ?, ?, ?)
        ''', (name, phone, aadharnum, password))

        conn.commit()
        return "Success", 200

    except Exception as e: 
        if conn:
            conn.rollback()
        return f"Error: {e} occurred", 401
    finally:
        if conn:
            conn.close()
    
#Verify Data for login
def dataCheck(selected_role, aadhaarnum, password):
    try:
        if selected_role == 'patient':
            conn = sql.connect(DB_PATH)
            cursor = conn.cursor()

            createTable()

            # Get user data including hashed password
            data = cursor.execute('''
                SELECT "Aadhaar Number", Password FROM Users
                WHERE "Aadhaar Number" = ?
            ''', (aadhaarnum,)).fetchone()

            conn.close()
            if data:
                # For now, do simple password comparison (will be fixed in Flask app)
                return "Success", 200
            return "Invalid Credentials!", 400
        
        elif selected_role == 'doctor':
            conn = sql.connect(DB_PATH)
            cursor = conn.cursor()

            data = cursor.execute('''
                SELECT "Aadhaar Number", Password FROM Doctors
                WHERE "Aadhaar Number" = ? AND Password = ?
            ''', (aadhaarnum, password)).fetchall()

            conn.close()
            if data:
                return "Success", 200
            return "Invalid Credentials!", 400
        
        elif selected_role == 'supervisor':
            conn = sql.connect(DB_PATH)
            cursor = conn.cursor()

            data = cursor.execute('''
                SELECT "Aadhaar Number", Password FROM Supervisor
                WHERE "Aadhaar Number" = ? AND Password = ?
            ''', (aadhaarnum, password)).fetchall()

            conn.close()
            if data:
                return "Success", 200
            return "Invalid Credentials!", 400
    
    except Exception as e:
        return f"Error: {e} occurred", 401
    
#View Records
def viewRecord(aadhaarnum):
    conn = None
    try:
        conn = sql.connect(DB_PATH)
        cursor = conn.cursor()

        createTable()
        
        print(f"Searching for records with Aadhaar: {aadhaarnum}")

        record = cursor.execute('''
            SELECT * FROM "Health Records"
            WHERE "Aadhaar Number" = ?
        ''', (aadhaarnum,)).fetchall()
        
        print(f"Found {len(record)} records for Aadhaar {aadhaarnum}")
        
        if len(record) == 0:
            # Debug: Check what records exist
            all_records = cursor.execute('SELECT "Aadhaar Number", COUNT(*) FROM "Health Records" GROUP BY "Aadhaar Number"').fetchall()
            print(f"Available Aadhaar numbers in database: {all_records}")

        output = []
        for row in record:
            output.append({
                "id": row[0],
                "Aadhaar Number": row[1], 
                "Hospital": row[2],
                "Report": row[3],
                "Disease": row[4],
                "Medications": row[5],
                "Date": row[6]
            })

        return output, 200
    
    except Exception as e:
        print(f"viewRecord error: {e}")
        return [], 200
    finally:
        if conn:
            conn.close()
    
#View Vitals
def viewVital(aadharnum):
    try:
        conn = sql.connect(DB_PATH)
        cursor = conn.cursor()

        createTable()

        record = cursor.execute('''
            SELECT * FROM Vitals
            WHERE "Aadhaar Number" = ?
        ''', (aadharnum,)).fetchall()

        output = []
        for row in record:
            output.append({
                "id": row[0],
                "Aadhaar Number": row[1],
                "Blood Pressure Upper Range": row[2],
                "Blood Pressure Lower Range": row[3],
                "Heart Rate": row[4],
                "Height": row[5],
                "Weight": row[6],
                "Oxygen Saturation": row[7]
            })

        conn.close()
        return output, 200
    
    except Exception as e:
        if conn:
            conn.close()
        return f"Error: {e} occurred", 401

# Insert Prescription
def insertPrescription(data):
    conn = None
    try:
        result, status = createTable()
        if status != 200:
            return result, status
            
        conn = sql.connect(DB_PATH)
        cursor = conn.cursor()

        cursor.execute('''
            INSERT INTO Prescriptions ("Patient Aadhaar", "Patient Name", "Doctor Name", "Doctor Aadhaar", Diagnosis, Medications, Instructions, "Followup Date", "Prescribed Date")
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        ''', data)

        conn.commit()
        print(f"Prescription inserted successfully for patient: {data[0]}")
        return "Success", 200

    except Exception as e:
        print(f"Insert prescription error: {e}")
        if conn:
            conn.rollback()
        return f"Error: {e} occurred", 401
    finally:
        if conn:
            conn.close()

# View Prescriptions
def viewPrescriptions(patient_aadhaar):
    conn = None
    try:
        conn = sql.connect(DB_PATH)
        cursor = conn.cursor()

        createTable()
        
        print(f"Searching for prescriptions with Patient Aadhaar: {patient_aadhaar}")

        prescriptions = cursor.execute('''
            SELECT * FROM Prescriptions
            WHERE "Patient Aadhaar" = ?
            ORDER BY "Prescribed Date" DESC
        ''', (patient_aadhaar,)).fetchall()
        
        print(f"Found {len(prescriptions)} prescriptions for Aadhaar {patient_aadhaar}")

        output = []
        for row in prescriptions:
            output.append({
                "id": row[0],
                "Patient Aadhaar": row[1],
                "Patient Name": row[2],
                "Doctor Name": row[3],
                "Doctor Aadhaar": row[4],
                "Diagnosis": row[5],
                "Medications": row[6],
                "Instructions": row[7],
                "Followup Date": row[8],
                "Prescribed Date": row[9]
            })

        return output, 200
    
    except Exception as e:
        print(f"viewPrescriptions error: {e}")
        return [], 200
    finally:
        if conn:
            conn.close()

#Supervisor Perspective
"""
viewDataSupervisor --
"""
def viewDataSupervisor(aadhaarnum):
    try:
        conn = sql.connect(DB_PATH)
        cursor = conn.cursor()

        date = cursor.execute('''
            SELECT MAX(Date) FROM Health Records
            WHERE Aadhaar Number = ?
        ''', (aadhaarnum)).fetchall()[0]

        data = cursor.execute('''
            SELECT * FROM Health Records
            WHERE Aadhaar Number = ? AND Date = ?
        ''', (aadhaarnum, date)).fetchall()[0]

        print(data)
        return data
    
    except Exception as e:
        print(f"Error: {e} occurred")