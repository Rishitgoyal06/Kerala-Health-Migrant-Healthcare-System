from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
from werkzeug.utils import secure_filename
import os
import sys
import tempfile
import sqlite3
import subprocess
import json
import traceback
from database import newDatabase as db
from config import Config
from utils import (
    validate_aadhaar, validate_phone, validate_password, validate_role,
    format_aadhaar_display, create_api_response, safe_int_convert,
    safe_float_convert, clean_string
)

app = Flask(__name__)
app.config.from_object(Config)
CORS(app)

@app.route('/')
def serve_index():
    return send_from_directory('.', 'index.html')

@app.route('/<path:filename>')
def serve_static(filename):
    return send_from_directory('.', filename)

@app.route('/api/health')
def health_check():
    """Health check endpoint for monitoring"""
    response, status = create_api_response(
        success=True,
        data={
            'status': 'healthy',
            'service': Config.APP_NAME,
            'version': Config.VERSION
        }
    )
    return jsonify(response), status

@app.route('/api/auth/register', methods=['POST'])
def register():
    """User registration endpoint with role-based handling"""
    try:
        data = request.get_json()
        if not data:
            return jsonify({"success": False, "error": "No data provided"}), 400
            
        print(f"Registration data received: {data}")
        
        # Extract and validate input data
        role = data.get('role', 'patient')
        name = clean_string(data.get('name'), 100)
        phone = data.get('phone')
        aadhar_number = data.get('aadharNumber')
        password = data.get('password')
        
        # Validate required fields
        if not all([role, name, phone, aadhar_number, password]):
            response, status = create_api_response(
                success=False,
                error="Missing required fields",
                message="All fields (role, name, phone, aadharNumber, password) are required"
            )
            return jsonify(response), 400
        
        # Validate role
        role_valid, role_error = validate_role(role)
        if not role_valid:
            response, status = create_api_response(
                success=False,
                error="Invalid role",
                message=role_error
            )
            return jsonify(response), 400
        
        # Validate Aadhaar number
        aadhaar_valid, cleaned_aadhaar, aadhaar_error = validate_aadhaar(aadhar_number)
        if not aadhaar_valid:
            response, status = create_api_response(
                success=False,
                error="Invalid Aadhaar number",
                message=aadhaar_error
            )
            return jsonify(response), 400
        
        # Validate phone number
        phone_valid, phone_error = validate_phone(phone)
        if not phone_valid:
            response, status = create_api_response(
                success=False,
                error="Invalid phone number",
                message=phone_error
            )
            return jsonify(response), 400
        
        # Validate password
        password_valid, password_error = validate_password(password)
        if not password_valid:
            response, status = create_api_response(
                success=False,
                error="Invalid password",
                message=password_error
            )
            return jsonify(response), 400
        
        # Use cleaned Aadhaar number
        aadhar_number = int(cleaned_aadhaar)
        
        if role == 'patient':
            # insertUser expects: [aadharnum, name, phone, email, abhaid, role, password]
            user_data = [
                aadhar_number,
                name,
                phone,
                data.get('email'),
                data.get('abhaId'),
                role,
                password
            ]
            result, status = db.insertUser(user_data)
        elif role == 'doctor':
            # insertDoctorTable expects: name, hospital, phone, aadharnum, password
            result, status = db.insertDoctorTable(
                name,
                data.get('hospital', 'General Hospital'),
                phone,
                aadhar_number,
                password
            )
        elif role == 'supervisor':
            # insertSupervisorTable expects: name, phone, aadharnum, password
            result, status = db.insertSupervisorTable(
                name,
                phone,
                aadhar_number,
                password
            )
        else:
            return jsonify({"error": "Invalid role"}), 400
        
        print(f"Database result: {result}, status: {status}")
        
        if status == 200:
            response, _ = create_api_response(
                success=True,
                message=Config.MESSAGES['REGISTRATION_SUCCESS'],
                data={"role": role, "name": name}
            )
            return jsonify(response), 200
        else:
            response, _ = create_api_response(
                success=False,
                error="Registration failed",
                message=result
            )
            return jsonify(response), status
            
    except Exception as e:
        print(f"Registration error: {e}")
        traceback.print_exc()
        response, _ = create_api_response(
            success=False,
            error="Registration failed",
            message=str(e)
        )
        return jsonify(response), 500

@app.route('/api/auth/login', methods=['POST'])
def login():
    """User login endpoint with role-based authentication"""
    try:
        data = request.json
        if not data:
            return jsonify({'success': False, 'error': 'No data provided'}), 400
            
        role = data.get('role')
        phone = data.get('phone')
        password = data.get('password')
        
        # Input validation
        if not all([role, phone, password]):
            return jsonify({
                'success': False, 
                'error': 'Missing required fields: role, phone, password'
            }), 400
        
        import sqlite3
        conn = None
        try:
            conn = sqlite3.connect(db.DB_PATH)
            cursor = conn.cursor()
            
            if role == 'patient':
                user_data = cursor.execute('''
                    SELECT "Aadhaar Number", Name, phone, Role, Password FROM Users
                    WHERE phone = ?
                ''', (phone,)).fetchone()
            elif role == 'doctor':
                user_data = cursor.execute('''
                    SELECT "Aadhaar Number", Name, Phone, Hospital, Password FROM Doctors
                    WHERE Phone = ?
                ''', (phone,)).fetchone()
            elif role == 'supervisor':
                user_data = cursor.execute('''
                    SELECT "Aadhaar Number", Name, Phone, "supervisor", Password FROM Supervisor
                    WHERE Phone = ?
                ''', (phone,)).fetchone()
            else:
                return jsonify({'success': False, 'error': 'Invalid role'}), 400
            
            if user_data and user_data[-1] == password:
                user_response = {
                    'id': user_data[0],
                    'aadhaar_number': str(user_data[0]),
                    'name': user_data[1],
                    'phone': user_data[2],
                    'role': role
                }
                
                # Add hospital data for doctors
                if role == 'doctor' and len(user_data) > 3:
                    user_response['hospital'] = user_data[3]
                
                return jsonify({
                    'success': True,
                    'user': user_response
                })
            else:
                return jsonify({
                    'success': False,
                    'error': 'Invalid credentials'
                }), 401
        finally:
            if conn:
                conn.close()
            
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/health-records/<aadhaarnum>')
def get_health_records(aadhaarnum):
    """Get health records for a specific Aadhaar number"""
    try:
        print(f"API called for Aadhaar: {aadhaarnum}")
        
        # Input validation
        if not aadhaarnum or len(aadhaarnum.replace(' ', '')) != 12:
            return jsonify({
                'success': False,
                'error': 'Invalid Aadhaar number format'
            }), 400
        
        # Clean and convert aadhaarnum to integer (remove spaces)
        aadhar_clean = aadhaarnum.replace(' ', '')
        if not aadhar_clean.isdigit():
            return jsonify({
                'success': False,
                'error': 'Aadhaar number must contain only digits'
            }), 400
            
        aadhar_int = int(aadhar_clean)
        
        print(f"Cleaned Aadhaar number: {aadhar_int}")
        
        result, status = db.viewRecord(aadhar_int)
        print(f"Database query result: {len(result)} records, status: {status}")
        
        if status == 200:
            # Result is now a list of dictionaries
            print(f"Returning {len(result)} records")
            return jsonify(result)
        else:
            print(f"Database error, status: {status}")
            return jsonify([]), 200  # Return empty array instead of error
    except Exception as e:
        print(f"Health records API error: {e}")
        import traceback
        traceback.print_exc()
        return jsonify([]), 200  # Return empty array for any error

@app.route('/api/health-records', methods=['POST'])
def add_health_record():
    try:
        data = request.json
        # Clean Aadhaar number
        aadhar_clean = str(data['aadhaarnum']).replace(' ', '')
        aadhar_int = int(aadhar_clean)
        
        record_data = [
            aadhar_int,
            data['hospital'],
            data['report'],
            data['disease'],
            data.get('medications', ''),
            data.get('date', '')
        ]
        result, status = db.insertHealthRecord(record_data)
        
        if status == 200:
            return jsonify({'success': True, 'message': 'Health record added successfully'})
        else:
            return jsonify({'error': result}), status
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/vital-signs/<aadhaarnum>')
def get_vital_signs(aadhaarnum):
    try:
        # Clean and convert aadhaarnum to integer (remove spaces)
        aadhar_clean = aadhaarnum.replace(' ', '')
        aadhar_int = int(aadhar_clean)
        result, status = db.viewVital(aadhar_int)
        if status == 200:
            # Result is now a list of dictionaries
            return jsonify(result)
        else:
            return jsonify({'error': result}), status
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/vitals', methods=['POST'])
def add_vitals():
    """Add vital signs data for a patient"""
    try:
        data = request.json
        if not data:
            return jsonify({
                'success': False,
                'error': 'No data provided'
            }), 400
            
        print(f"Vitals data received: {data}")
        
        # Validate Aadhaar number
        aadhaar_num = data.get('aadhaarnum', '')
        if not aadhaar_num:
            return jsonify({
                'success': False,
                'error': 'Aadhaar number is required'
            }), 400
            
        # Clean and convert Aadhaar number (remove spaces)
        aadhaar_clean = aadhaar_num.replace(' ', '')
        
        # insertVitals expects: [aadharnum, bp_upper, bp_lower, heart_rate, height, weight, oxygen_sat]
        vitals_data = [
            int(aadhaar_clean),
            int(data.get('bp_systolic')) if data.get('bp_systolic') else None,
            int(data.get('bp_diastolic')) if data.get('bp_diastolic') else None,
            int(data.get('heart_rate')) if data.get('heart_rate') else None,
            float(data.get('height')) if data.get('height') else None,
            float(data.get('weight')) if data.get('weight') else None,
            float(data.get('oxygen_saturation')) if data.get('oxygen_saturation') else None
        ]
        
        print(f"Sending to database: {vitals_data}")
        result, status = db.insertVitals(vitals_data)
        print(f"Database result: {result}, status: {status}")
        
        if status == 200:
            return jsonify({'success': True, 'message': 'Vitals saved successfully'})
        else:
            return jsonify({'error': result}), status
    except Exception as e:
        print(f"Vitals error: {e}")
        return jsonify({'error': str(e)}), 500

@app.route('/api/doctors/register', methods=['POST'])
def register_doctor():
    try:
        data = request.json
        result, status = db.insertDoctorTable(
            data['name'],
            data['hospital'],
            data['aadharnum'],
            data['password']
        )
        
        if status == 200:
            return jsonify({'success': True, 'message': 'Doctor registered'})
        else:
            return jsonify({'error': result}), status
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/supervisors/register', methods=['POST'])
def register_supervisor():
    try:
        data = request.json
        result, status = db.insertSupervisorTable(
            data['name'],
            data['aadharnum'],
            data['password']
        )
        
        if status == 200:
            return jsonify({'success': True, 'message': 'Supervisor registered'})
        else:
            return jsonify({'error': result}), status
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/profile/update', methods=['POST'])
def update_profile():
    try:
        data = request.json
        aadhaar_number = data.get('aadhaar_number')
        role = data.get('role', 'patient')
        
        import sqlite3
        conn = sqlite3.connect(db.DB_PATH)
        cursor = conn.cursor()
        
        if role == 'patient':
            cursor.execute('''
                UPDATE Users SET Name = ?, phone = ?, "ABHA ID" = ?
                WHERE "Aadhaar Number" = ?
            ''', (data.get('name'), data.get('phone'), data.get('abha_id'), aadhaar_number))
        elif role == 'doctor':
            cursor.execute('''
                UPDATE Doctors SET Name = ?, Phone = ?, Hospital = ?
                WHERE "Aadhaar Number" = ?
            ''', (data.get('name'), data.get('phone'), data.get('hospital', ''), aadhaar_number))
        elif role == 'supervisor':
            cursor.execute('''
                UPDATE Supervisor SET Name = ?, Phone = ?
                WHERE "Aadhaar Number" = ?
            ''', (data.get('name'), data.get('phone'), aadhaar_number))
        
        conn.commit()
        conn.close()
        
        return jsonify({'success': True, 'message': 'Profile updated successfully'})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/prescriptions', methods=['POST'])
def add_prescription():
    try:
        data = request.json
        print(f"Prescription data received: {data}")
        
        # Clean and convert Aadhaar numbers
        patient_aadhaar = str(data['patient_aadhaar']).replace(' ', '')
        doctor_aadhaar = str(data['doctor_aadhaar']).replace(' ', '')
        
        prescription_data = [
            int(patient_aadhaar),
            data['patient_name'],
            data['doctor_name'],
            int(doctor_aadhaar),
            data['diagnosis'],
            data['medications'],
            data.get('instructions', ''),
            data.get('followup_date', ''),
            data['prescribed_date']
        ]
        
        print(f"Sending to database: {prescription_data}")
        result, status = db.insertPrescription(prescription_data)
        print(f"Database result: {result}, status: {status}")
        
        if status == 200:
            return jsonify({'success': True, 'message': 'Prescription saved successfully'})
        else:
            return jsonify({'error': result}), status
    except Exception as e:
        print(f"Prescription error: {e}")
        return jsonify({'error': str(e)}), 500

@app.route('/api/prescriptions/<patient_aadhaar>')
def get_prescriptions(patient_aadhaar):
    try:
        print(f"API called for Patient Aadhaar: {patient_aadhaar}")
        
        # Clean and convert aadhaarnum to integer (remove spaces)
        aadhar_clean = patient_aadhaar.replace(' ', '')
        aadhar_int = int(aadhar_clean)
        
        print(f"Cleaned Patient Aadhaar number: {aadhar_int}")
        
        result, status = db.viewPrescriptions(aadhar_int)
        print(f"Database query result: {len(result)} prescriptions, status: {status}")
        
        if status == 200:
            # Result is now a list of dictionaries
            print(f"Returning {len(result)} prescriptions")
            return jsonify(result)
        else:
            print(f"Database error, status: {status}")
            return jsonify([]), 200  # Return empty array instead of error
    except Exception as e:
        print(f"Prescriptions API error: {e}")
        import traceback
        traceback.print_exc()
        return jsonify([]), 200  # Return empty array for any error

@app.route('/api/scan-aadhaar-image', methods=['POST'])
def scan_aadhaar_image():
    try:
        if 'image' not in request.files:
            return jsonify({'error': 'No image provided'}), 400
        
        file = request.files['image']
        if file.filename == '':
            return jsonify({'error': 'No image selected'}), 400
        
        # Save uploaded image temporarily
        import tempfile
        import os
        
        temp_dir = tempfile.mkdtemp()
        temp_path = os.path.join(temp_dir, 'aadhaar_scan.jpg')
        file.save(temp_path)
        
        # Process with enhanced OCR system
        import subprocess
        import sys
        import json
        
        # Run real OCR system
        script_path = os.path.join(os.path.dirname(__file__), 'real_ocr.py')
        try:
            result = subprocess.run([sys.executable, script_path, temp_path], 
                                  capture_output=True, text=True, encoding='utf-8', errors='replace', timeout=60)
        except subprocess.TimeoutExpired:
            return jsonify({'success': False, 'error': 'Processing timeout'})
        
        # Clean up temp file
        try:
            os.remove(temp_path)
            os.rmdir(temp_dir)
        except:
            pass
        
        if result.returncode == 0:
            try:
                data = json.loads(result.stdout.strip())
                if data.get('success') and data.get('aadhaar_number'):
                    # Format Aadhaar number with spaces
                    aadhaar = data['aadhaar_number']
                    formatted = f"{aadhaar[:4]} {aadhaar[4:8]} {aadhaar[8:12]}"
                    return jsonify({
                        'success': True,
                        'aadhaar_number': formatted,
                        'name': 'Scanned User'
                    })
                else:
                    return jsonify({
                        'success': False,
                        'error': data.get('error', 'No Aadhaar number detected')
                    })
            except json.JSONDecodeError:
                return jsonify({'success': False, 'error': 'Invalid response from OCR system'})
        else:
            return jsonify({
                'success': False,
                'error': f'OCR processing failed: {result.stderr}'
            })
            
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)})

@app.route('/api/test-db')
def test_database():
    """Debug endpoint to check database contents"""
    try:
        import sqlite3
        conn = sqlite3.connect(db.DB_PATH)
        cursor = conn.cursor()
        
        # Check all tables
        result = {
            'users': [],
            'prescriptions': [],
            'vitals': [],
            'health_records': []
        }
        
        # Get all users
        users = cursor.execute('SELECT "Aadhaar Number", Name, phone FROM Users LIMIT 10').fetchall()
        result['users'] = [{'aadhaar': row[0], 'name': row[1], 'phone': row[2]} for row in users]
        
        # Get all prescriptions
        prescriptions = cursor.execute('SELECT "Patient Aadhaar", "Patient Name", "Doctor Name" FROM Prescriptions LIMIT 10').fetchall()
        result['prescriptions'] = [{'patient_aadhaar': row[0], 'patient_name': row[1], 'doctor_name': row[2]} for row in prescriptions]
        
        # Get all vitals
        vitals = cursor.execute('SELECT "Aadhaar Number", "Blood Pressure Upper Range", "Heart Rate" FROM "Vital Signs" LIMIT 10').fetchall()
        result['vitals'] = [{'aadhaar': row[0], 'bp_upper': row[1], 'hr': row[2]} for row in vitals]
        
        # Get all health records
        health_records = cursor.execute('SELECT "Aadhaar Number", Hospital, Disease FROM "Health Records" LIMIT 10').fetchall()
        result['health_records'] = [{'aadhaar': row[0], 'hospital': row[1], 'disease': row[2]} for row in health_records]
        
        conn.close()
        return jsonify(result)
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/debug-aadhaar/<aadhaar_number>')
def debug_aadhaar_data(aadhaar_number):
    """Debug endpoint to check specific Aadhaar data"""
    try:
        import sqlite3
        conn = sqlite3.connect(db.DB_PATH)
        cursor = conn.cursor()
        
        aadhaar_int = int(aadhaar_number.replace(' ', ''))
        
        result = {
            'aadhaar_searched': aadhaar_int,
            'user_data': None,
            'prescriptions': [],
            'vitals': [],
            'health_records': []
        }
        
        # Check user exists
        user = cursor.execute('SELECT * FROM Users WHERE "Aadhaar Number" = ?', (aadhaar_int,)).fetchone()
        if user:
            result['user_data'] = {'found': True, 'name': user[1] if len(user) > 1 else 'Unknown'}
        else:
            result['user_data'] = {'found': False}
        
        # Check prescriptions
        prescriptions = cursor.execute('SELECT * FROM Prescriptions WHERE "Patient Aadhaar" = ?', (aadhaar_int,)).fetchall()
        result['prescriptions'] = [{'id': i, 'data': 'Found'} for i, _ in enumerate(prescriptions)]
        
        # Check vitals
        vitals = cursor.execute('SELECT * FROM "Vital Signs" WHERE "Aadhaar Number" = ?', (aadhaar_int,)).fetchall()
        result['vitals'] = [{'id': i, 'data': 'Found'} for i, _ in enumerate(vitals)]
        
        # Check health records
        health_records = cursor.execute('SELECT * FROM "Health Records" WHERE "Aadhaar Number" = ?', (aadhaar_int,)).fetchall()
        result['health_records'] = [{'id': i, 'data': 'Found'} for i, _ in enumerate(health_records)]
        
        conn.close()
        return jsonify(result)
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/check-aadhaar/<aadhaar_number>')
def check_aadhaar_registration(aadhaar_number):
    try:
        import sqlite3
        conn = sqlite3.connect(db.DB_PATH)
        cursor = conn.cursor()
        
        # Check in Users table (patients)
        user_data = cursor.execute('''
            SELECT Name, phone FROM Users WHERE "Aadhaar Number" = ?
        ''', (int(aadhaar_number),)).fetchone()
        
        conn.close()
        
        if user_data:
            return jsonify({
                'registered': True,
                'name': user_data[0],
                'phone': user_data[1],
                'type': 'patient'
            })
        else:
            return jsonify({
                'registered': False,
                'message': 'Aadhaar number not found in system'
            })
            
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    print(f"\n{Config.APP_NAME} - Multilingual Healthcare PWA")
    print("=" * 50)
    print(f"Starting Flask server on port {Config.PORT}")
    print(f"Access the app at: http://localhost:{Config.PORT}")
    print(f"Database: {Config.DATABASE_PATH}")
    print(f"Debug mode: {'ON' if Config.DEBUG else 'OFF'}")
    print("=" * 50)
    
    # Initialize database
    try:
        db.createTable()
        print("✓ Database initialized successfully")
    except Exception as e:
        print(f"✗ Database initialization failed: {e}")
        sys.exit(1)
    
    # Start the application
    try:
        app.run(
            host=Config.HOST,
            port=Config.PORT,
            debug=Config.DEBUG
        )
    except Exception as e:
        print(f"✗ Failed to start server: {e}")
        sys.exit(1)