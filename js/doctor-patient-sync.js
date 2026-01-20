/**
 * Doctor-Patient Data Synchronization System
 * Ensures doctor diagnoses and prescriptions are immediately reflected in patient portals
 */

// Enhanced prescription saving with patient data sync
async function savePrescriptionWithSync() {
    try {
        const user = JSON.parse(localStorage.getItem('kerala-health-user') || '{}');
        if (user.role !== 'doctor') {
            window.keralaHealthApp.showNotification('Only doctors can write prescriptions', 'error');
            return;
        }
        
        const patientAadhaar = document.getElementById('prescription-patient-aadhaar').value.replace(/\s/g, '');
        const patientName = document.getElementById('prescription-patient-name').value;
        const diagnosis = document.getElementById('prescription-diagnosis').value;
        const medications = document.getElementById('prescription-medications').value;
        const instructions = document.getElementById('prescription-instructions').value;
        const followupDate = document.getElementById('prescription-followup').value;
        
        if (!patientAadhaar || !patientName || !diagnosis || !medications || !followupDate) {
            window.keralaHealthApp.showNotification('Please fill all required fields', 'error');
            return;
        }
        
        const prescriptionData = {
            patient_aadhaar: patientAadhaar,
            patient_name: patientName,
            doctor_name: user.name,
            doctor_aadhaar: user.aadhaar_number || user.id,
            diagnosis: diagnosis,
            medications: medications,
            instructions: instructions,
            followup_date: followupDate,
            prescribed_date: new Date().toISOString().split('T')[0]
        };
        
        // Save prescription to database
        const response = await fetch('/api/prescriptions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(prescriptionData)
        });
        
        const result = await response.json();
        
        if (response.ok) {
            // Create health record from diagnosis
            await createHealthRecordFromDiagnosis(patientAadhaar, patientName, diagnosis, medications, user.name);
            
            // Update patient's real-time data for immediate reflection
            updatePatientRealTimeData(patientAadhaar, {
                type: 'prescription',
                doctor: user.name,
                diagnosis: diagnosis,
                medications: medications,
                instructions: instructions,
                followup_date: followupDate,
                date: new Date().toISOString().split('T')[0]
            });
            
            // Also create a diagnosis record
            updatePatientRealTimeData(patientAadhaar, {
                type: 'diagnosis',
                doctor: user.name,
                diagnosis: diagnosis,
                hospital: 'Kerala Health System',
                report: `Diagnosis by ${user.name}: ${diagnosis}`,
                medications: medications,
                date: new Date().toISOString().split('T')[0]
            });
            
            window.keralaHealthApp.showNotification(`Prescription and diagnosis saved for patient ${patientName}`, 'success');
            document.getElementById('prescription-form').reset();
            document.getElementById('prescription-patient-aadhaar').value = '';
            closePrescriptionModal();
        } else {
            window.keralaHealthApp.showNotification(result.error || 'Error saving prescription', 'error');
        }
        
    } catch (error) {
        console.error('Prescription error:', error);
        window.keralaHealthApp.showNotification('Network error. Please try again.', 'error');
    }
}

// Create health record from diagnosis
async function createHealthRecordFromDiagnosis(patientAadhaar, patientName, diagnosis, medications, doctorName) {
    try {
        const healthRecordData = {
            aadhaarnum: patientAadhaar,
            hospital: 'Kerala Health System',
            report: `Diagnosis by ${doctorName}: ${diagnosis}`,
            disease: diagnosis,
            medications: medications,
            date: new Date().toISOString().split('T')[0]
        };
        
        const response = await fetch('/api/health-records', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(healthRecordData)
        });
        
        if (response.ok) {
            console.log('Health record created from diagnosis');
        }
    } catch (error) {
        console.error('Error creating health record:', error);
    }
}

// Update patient's real-time data for immediate reflection
function updatePatientRealTimeData(patientAadhaar, updateData) {
    try {
        // Store real-time updates for patients
        const patientUpdates = JSON.parse(localStorage.getItem('patient-realtime-updates') || '{}');
        
        if (!patientUpdates[patientAadhaar]) {
            patientUpdates[patientAadhaar] = [];
        }
        
        patientUpdates[patientAadhaar].unshift({
            ...updateData,
            timestamp: new Date().toISOString(),
            id: Date.now()
        });
        
        // Keep only last 10 updates per patient
        patientUpdates[patientAadhaar] = patientUpdates[patientAadhaar].slice(0, 10);
        
        localStorage.setItem('patient-realtime-updates', JSON.stringify(patientUpdates));
        
        console.log(`Real-time update stored for patient ${patientAadhaar}:`, updateData);
    } catch (error) {
        console.error('Error updating patient real-time data:', error);
    }
}

// Enhanced vital signs saving with patient sync
async function saveVitalSignsWithSync() {
    try {
        const user = JSON.parse(localStorage.getItem('kerala-health-user') || '{}');
        let aadhaarnum;
        
        // If doctor, get patient's Aadhaar number from form
        if (user.role === 'doctor') {
            const patientAadhaar = document.getElementById('patient-aadhaar').value;
            if (!patientAadhaar) {
                window.keralaHealthApp.showNotification('Please enter patient Aadhaar number', 'error');
                return;
            }
            aadhaarnum = patientAadhaar.replace(/\s/g, '');
        } else {
            // For patients, use their own Aadhaar
            aadhaarnum = user.aadharNumber || '123456789012';
        }
        
        const formData = {
            aadhaarnum: aadhaarnum,
            bp_systolic: parseInt(document.getElementById('bp-systolic').value) || null,
            bp_diastolic: parseInt(document.getElementById('bp-diastolic').value) || null,
            heart_rate: parseInt(document.getElementById('heart-rate').value) || null,
            height: parseFloat(document.getElementById('height').value) || null,
            weight: parseFloat(document.getElementById('weight').value) || null,
            oxygen_saturation: parseInt(document.getElementById('oxygen-saturation').value) || null,
            recorded_by: document.getElementById('recorded-by').value || (user.role === 'doctor' ? user.name : 'Self'),
            notes: document.getElementById('vital-notes').value || ''
        };

        const response = await fetch('/api/vitals', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });

        const result = await response.json();
        
        if (response.ok) {
            if (user.role === 'doctor') {
                // Update patient's vitals in real-time
                updatePatientRealTimeData(aadhaarnum, {
                    type: 'vitals',
                    doctor: user.name,
                    bloodPressure: formData.bp_systolic && formData.bp_diastolic ? `${formData.bp_systolic}/${formData.bp_diastolic}` : null,
                    heartRate: formData.heart_rate,
                    weight: formData.weight,
                    height: formData.height,
                    oxygenSaturation: formData.oxygen_saturation,
                    recordedBy: formData.recorded_by,
                    notes: formData.notes,
                    date: new Date().toISOString().split('T')[0]
                });
                
                window.keralaHealthApp.showNotification(`Vital signs recorded for patient ${aadhaarnum}`, 'success');
            } else {
                window.keralaHealthApp.showNotification('Vital signs saved!', 'success');
            }
            
            // Clear form and close modal
            document.getElementById('vital-signs-form').reset();
            closeVitalSignsModal();
        } else {
            window.keralaHealthApp.showNotification(result.error || 'Error saving vitals', 'error');
        }
        
    } catch (error) {
        console.error('Error saving vitals:', error);
        window.keralaHealthApp.showNotification('Network error. Please try again.', 'error');
    }
}

// Enhanced health records loading with real-time updates
async function loadHealthRecordsWithSync() {
    try {
        const user = JSON.parse(localStorage.getItem('kerala-health-user') || '{}');
        const aadhaarnum = user.aadhaar_number || user.id || '123456789012';
        
        // Check for real-time updates first
        const realtimeUpdates = JSON.parse(localStorage.getItem('patient-realtime-updates') || '{}');
        const userUpdates = realtimeUpdates[aadhaarnum] || [];
        
        const response = await fetch(`/api/health-records/${aadhaarnum}`);
        
        if (response.ok) {
            const records = await response.json();
            const recordsList = document.getElementById('records-list');
            
            // Combine database records with real-time updates
            const allRecords = [...records];
            
            // Add real-time diagnosis updates as health records
            userUpdates.filter(update => update.type === 'prescription' || update.type === 'diagnosis').forEach(update => {
                allRecords.unshift({
                    Hospital: update.hospital || 'Kerala Health System',
                    Disease: update.diagnosis,
                    Report: update.report || `Diagnosis: ${update.diagnosis}`,
                    Medications: update.medications,
                    Date: update.date,
                    isRealTime: true,
                    doctor: update.doctor
                });
            });
            
            if (allRecords.length > 0) {
                recordsList.innerHTML = allRecords.map((record, index) => `
                    <div class="record-item" style="background: ${record.isRealTime ? '#e8f5e8' : '#f8f9fa'}; padding: 16px; margin-bottom: 12px; border-radius: 8px; border-left: 4px solid var(--kerala-green);">
                        <div class="record-header" style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 12px;">
                            <h4 style="color: var(--kerala-green); margin: 0;">
                                Health Record #${index + 1}
                                ${record.isRealTime ? '<span style="font-size: 12px; background: #4CAF50; color: white; padding: 2px 6px; border-radius: 10px; margin-left: 8px;">NEW</span>' : ''}
                            </h4>
                            <span class="record-date" style="font-size: 12px; color: #666;">${record.Date || 'Recent'}</span>
                        </div>
                        <div class="record-content" style="display: grid; gap: 8px;">
                            <div><strong>Hospital:</strong> ${record.Hospital}</div>
                            ${record.doctor ? `<div><strong>Doctor:</strong> ${record.doctor}</div>` : ''}
                            <div><strong>Disease/Condition:</strong> ${record.Disease}</div>
                            <div><strong>Report:</strong> ${record.Report}</div>
                            ${record.Medications ? `<div><strong>Medications:</strong> ${record.Medications}</div>` : ''}
                        </div>
                    </div>
                `).join('');
                
                // Show notification if there are new records
                const newRecords = allRecords.filter(r => r.isRealTime);
                if (newRecords.length > 0) {
                    window.keralaHealthApp.showNotification(`You have ${newRecords.length} new health record(s) from your doctor`, 'info');
                }
            } else {
                recordsList.innerHTML = `
                    <div style="text-align: center; padding: 40px; color: #666;">
                        <span class="material-icons" style="font-size: 48px; display: block; margin-bottom: 16px;">folder</span>
                        <p>No health records found.</p>
                    </div>
                `;
            }
        } else {
            document.getElementById('records-list').innerHTML = `
                <div style="text-align: center; padding: 40px; color: #f44336;">
                    <p>Error loading health records. Please try again later.</p>
                </div>
            `;
        }
    } catch (error) {
        console.error('Error loading health records:', error);
        document.getElementById('records-list').innerHTML = `
            <div style="text-align: center; padding: 40px; color: #f44336;">
                <p>Network error. Please check your connection.</p>
            </div>
        `;
    }
}

// Enhanced prescriptions loading with real-time updates
async function loadPrescriptionsWithSync() {
    try {
        const user = JSON.parse(localStorage.getItem('kerala-health-user') || '{}');
        const aadhaarnum = user.aadhaar_number || user.id || '123456789012';
        
        // Check for real-time updates first
        const realtimeUpdates = JSON.parse(localStorage.getItem('patient-realtime-updates') || '{}');
        const userUpdates = realtimeUpdates[aadhaarnum] || [];
        
        // Load prescriptions from database
        const response = await fetch(`/api/prescriptions/${aadhaarnum}`);
        
        if (response.ok) {
            const prescriptions = await response.json();
            const medicationsList = document.getElementById('medications-list');
            
            // Combine database prescriptions with real-time updates
            const allPrescriptions = [...prescriptions];
            
            // Add real-time prescription updates
            userUpdates.filter(update => update.type === 'prescription').forEach(update => {
                allPrescriptions.unshift({
                    doctor_name: update.doctor,
                    diagnosis: update.diagnosis,
                    medications: update.medications,
                    instructions: update.instructions || 'Recently prescribed',
                    followup_date: update.followup_date,
                    prescribed_date: update.date,
                    isRealTime: true
                });
            });
            
            if (allPrescriptions.length > 0) {
                medicationsList.innerHTML = allPrescriptions.map((prescription, index) => `
                    <div class="prescription-item" style="background: ${prescription.isRealTime ? '#e8f5e8' : '#f8f9fa'}; padding: 16px; margin-bottom: 12px; border-radius: 8px; border-left: 4px solid var(--kerala-green);">
                        <div class="prescription-header" style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 12px;">
                            <h4 style="color: var(--kerala-green); margin: 0;">
                                Prescription #${index + 1}
                                ${prescription.isRealTime ? '<span style="font-size: 12px; background: #4CAF50; color: white; padding: 2px 6px; border-radius: 10px; margin-left: 8px;">NEW</span>' : ''}
                            </h4>
                            <span class="prescription-date" style="font-size: 12px; color: #666;">${prescription.prescribed_date || 'Recent'}</span>
                        </div>
                        <div class="prescription-content" style="display: grid; gap: 8px;">
                            <div><strong>Doctor:</strong> ${prescription.doctor_name || 'Dr. Unknown'}</div>
                            <div><strong>Diagnosis:</strong> ${prescription.diagnosis}</div>
                            <div><strong>Medications:</strong> ${prescription.medications}</div>
                            ${prescription.instructions ? `<div><strong>Instructions:</strong> ${prescription.instructions}</div>` : ''}
                            ${prescription.followup_date ? `<div><strong>Follow-up Date:</strong> ${prescription.followup_date}</div>` : ''}
                        </div>
                    </div>
                `).join('');
                
                // Show notification if there are new prescriptions
                const newPrescriptions = allPrescriptions.filter(p => p.isRealTime);
                if (newPrescriptions.length > 0) {
                    window.keralaHealthApp.showNotification(`You have ${newPrescriptions.length} new prescription(s) from your doctor`, 'info');
                }
            } else {
                medicationsList.innerHTML = `
                    <div style="text-align: center; padding: 40px; color: #666;">
                        <span class="material-icons" style="font-size: 48px; display: block; margin-bottom: 16px;">medication</span>
                        <p>No prescriptions found.</p>
                    </div>
                `;
            }
        } else {
            document.getElementById('medications-list').innerHTML = `
                <div style="text-align: center; padding: 40px; color: #f44336;">
                    <p>Error loading prescriptions. Please try again later.</p>
                </div>
            `;
        }
    } catch (error) {
        console.error('Error loading prescriptions:', error);
        document.getElementById('medications-list').innerHTML = `
            <div style="text-align: center; padding: 40px; color: #f44336;">
                <p>Network error. Please check your connection.</p>
            </div>
        `;
    }
}

// Override the original functions with sync versions
if (typeof window !== 'undefined') {
    window.savePrescription = savePrescriptionWithSync;
    window.loadHealthRecords = loadHealthRecordsWithSync;
    window.loadPrescriptions = loadPrescriptionsWithSync;
    
    // Also override the vital signs save function
    if (window.vitalSignsManager) {
        window.vitalSignsManager.saveVitalSigns = saveVitalSignsWithSync;
    }
}

// Auto-load real-time updates when patient logs in
document.addEventListener('DOMContentLoaded', function() {
    // Check for real-time updates every 30 seconds for logged-in patients
    setInterval(() => {
        const user = JSON.parse(localStorage.getItem('kerala-health-user') || '{}');
        if (user.role === 'patient') {
            const aadhaarnum = user.aadhaar_number || user.id;
            const realtimeUpdates = JSON.parse(localStorage.getItem('patient-realtime-updates') || '{}');
            const userUpdates = realtimeUpdates[aadhaarnum] || [];
            
            if (userUpdates.length > 0) {
                // Refresh current view if it's health records or medications
                const currentView = document.querySelector('.view.active');
                if (currentView) {
                    if (currentView.id === 'health-records-view') {
                        loadHealthRecordsWithSync();
                    } else if (currentView.id === 'medications-view') {
                        loadPrescriptionsWithSync();
                    }
                }
            }
        }
    }, 30000); // Check every 30 seconds
});