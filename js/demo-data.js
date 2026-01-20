// Demo data to show doctor-patient flow
function createDemoScenario() {
    // Create sample doctor user
    const doctorUser = {
        id: 'doc_001',
        aadhaar_number: '987654321098',
        name: 'Dr. Priya Nair',
        phone: '9876543210',
        role: 'doctor',
        hospital: 'Kerala Medical College'
    };
    
    // Create sample patient user  
    const patientUser = {
        id: 'pat_001',
        aadhaar_number: '123456789012',
        name: 'Rajesh Kumar',
        phone: '9123456789',
        role: 'patient'
    };
    
    // Store users
    localStorage.setItem('demo-doctor', JSON.stringify(doctorUser));
    localStorage.setItem('demo-patient', JSON.stringify(patientUser));
    
    console.log('Demo scenario created:');
    console.log('Doctor:', doctorUser);
    console.log('Patient:', patientUser);
}

// Simulate doctor diagnosing patient
function simulateDoctorDiagnosis() {
    const patientAadhaar = '123456789012';
    
    // Simulate doctor creating prescription
    updatePatientRealTimeData(patientAadhaar, {
        type: 'prescription',
        doctor: 'Dr. Priya Nair',
        diagnosis: 'Hypertension',
        medications: 'Amlodipine 5mg - Take once daily',
        instructions: 'Monitor blood pressure daily',
        followup_date: '2024-01-15',
        date: new Date().toISOString().split('T')[0]
    });
    
    // Also create diagnosis record
    updatePatientRealTimeData(patientAadhaar, {
        type: 'diagnosis',
        doctor: 'Dr. Priya Nair',
        diagnosis: 'Hypertension',
        hospital: 'Kerala Medical College',
        report: 'Patient diagnosed with mild hypertension. Blood pressure: 140/90 mmHg',
        medications: 'Amlodipine 5mg - Take once daily',
        date: new Date().toISOString().split('T')[0]
    });
    
    console.log('Doctor diagnosis simulated for patient:', patientAadhaar);
    
    // Show notification
    if (window.keralaHealthApp) {
        window.keralaHealthApp.showNotification('Demo: Doctor has diagnosed patient with Hypertension', 'info');
    }
}

// Test the data flow
function testDoctorPatientFlow() {
    createDemoScenario();
    
    setTimeout(() => {
        simulateDoctorDiagnosis();
        
        // If patient is logged in, refresh their data
        const currentUser = JSON.parse(localStorage.getItem('kerala-health-user') || '{}');
        if (currentUser.role === 'patient') {
            setTimeout(() => {
                if (typeof loadHealthRecords === 'function') {
                    loadHealthRecords();
                }
                if (typeof loadPrescriptions === 'function') {
                    loadPrescriptions();
                }
            }, 1000);
        }
    }, 2000);
}

// Add to global scope for testing
if (typeof window !== 'undefined') {
    window.testDoctorPatientFlow = testDoctorPatientFlow;
    window.simulateDoctorDiagnosis = simulateDoctorDiagnosis;
}