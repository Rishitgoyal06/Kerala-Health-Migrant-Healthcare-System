// Auto-Translation Script - Adds data-i18n attributes to all text elements
(function() {
    'use strict';
    
    // Comprehensive mapping of text content to translation keys
    const textToKeyMap = {
        // Core App
        'Kerala Health': 'app_title',
        'Migrant Healthcare System': 'migrant_healthcare_system',
        'Loading': 'loading',
        'Loading...': 'loading',
        
        // Navigation
        'Dashboard': 'dashboard',
        'Health Records': 'health_records',
        'My Health Records': 'health_records',
        'Appointments': 'appointments',
        'Medications': 'medications',
        'Profile': 'profile',
        'Home': 'home',
        'Records': 'records',
        'Meds': 'meds',
        
        // User Roles
        'Patient': 'patient',
        'Healthcare Provider': 'doctor',
        'Doctor': 'doctor',
        'Administrator': 'admin',
        'Admin': 'admin',
        
        // Actions
        'Emergency': 'emergency',
        'Find Hospitals': 'find_hospitals',
        'Find Government Hospitals': 'find_hospitals',
        'Write Prescription': 'write_prescription',
        'View Patient Records': 'view_patient_records',
        'Record Vital Signs': 'record_vital_signs',
        'Record Vitals': 'record_vital_signs',
        'Book Appointment': 'book_appointment',
        'View Records': 'view_records',
        'My Records': 'health_records',
        'Track Medications': 'medications',
        
        // Vital Signs
        'Vital Signs': 'vital_signs',
        'Blood Pressure': 'blood_pressure',
        'BP': 'blood_pressure',
        'Heart Rate': 'heart_rate',
        'HR': 'heart_rate',
        'Temperature': 'temperature',
        'Temp': 'temperature',
        'Weight': 'weight',
        'Height': 'height',
        'Oxygen Saturation': 'oxygen_saturation',
        
        // Forms
        'Full Name': 'full_name',
        'Phone Number': 'phone_number',
        'Email (Optional)': 'email_optional',
        'Password': 'password',
        'Hospital Name': 'hospital_name',
        
        // Authentication
        'Login': 'login',
        'Login / Register': 'login',
        'Register': 'register',
        'Logout': 'logout',
        "Don't have an account?": 'no_account',
        'Already have an account?': 'have_account',
        
        // Actions & Buttons
        'Next': 'next',
        'Back': 'back',
        'Cancel': 'cancel',
        'Close': 'close',
        'Save': 'save',
        'Edit': 'edit',
        'Delete': 'delete',
        'Refresh': 'refresh',
        '🔄 Refresh': 'refresh',
        'Search': 'search',
        'Submit': 'submit',
        'Confirm': 'confirm',
        
        // Status Messages
        'Online': 'online',
        'Offline': 'offline',
        'Syncing': 'syncing',
        'Success': 'success',
        'Error': 'error',
        'Warning': 'warning',
        'Information': 'info',
        
        // Data States
        'No data available': 'no_data',
        'Loading data...': 'loading_data',
        'No recent activity': 'no_recent_activity',
        'No upcoming appointments': 'no_upcoming_appointments',
        'No health records found': 'no_health_records',
        'Loading health records...': 'loading_data',
        'No medications prescribed': 'no_medications_prescribed',
        'Loading prescriptions...': 'loading_data',
        
        // Management
        'User Management': 'user_management',
        'Hospital Management': 'hospital_management',
        'System Reports': 'system_reports',
        'Total Users': 'total_users',
        'Doctors': 'doctors',
        'Hospital management features': 'hospital_features',
        'System analytics and reports': 'analytics_reports',
        
        // PWA
        'Install Kerala Health': 'install_app',
        'Get quick access to your healthcare': 'quick_access',
        'Later': 'later',
        'Install': 'install',
        
        // Language
        'Select Language': 'select_language',
        
        // Personal Info
        'Name': 'name',
        'Phone': 'phone',
        'ABHA ID': 'abha_id',
        'Language': 'language',
        'Personal Information': 'personal_information',
        'Verification Status': 'verification_status',
        'Aadhar Verified': 'aadhar_verified',
        'ABHA Linked': 'abha_linked',
        'Edit Profile': 'edit_profile',
        'Save Changes': 'save_changes',
        
        // Medical
        'Diagnosis': 'diagnosis',
        'Instructions': 'instructions',
        'Notes': 'notes',
        'Recorded By': 'recorded_by',
        'Patient Name': 'patient_name',
        'My Prescriptions': 'medications',
        
        // Time
        'Today': 'today',
        'Yesterday': 'yesterday',
        'This Week': 'this_week',
        'Last Week': 'last_week',
        'This Month': 'this_month',
        
        // Common Phrases
        'Welcome': 'welcome',
        'Thank You': 'thank_you',
        'Please wait': 'please_wait',
        'Try again': 'try_again',
        'Contact Support': 'contact_support',
        
        // Emergency
        'Emergency Call': 'emergency_call',
        'Call 108': 'call_108',
        '📞 Call 108': 'call_108',
        'Your location will be shared automatically': 'location_shared',
        
        // Sync & Storage
        'Sync Queue': 'sync_queue',
        'Pending Uploads': 'pending_uploads',
        'Pending Downloads': 'pending_downloads',
        'Storage Management': 'storage_management',
        'Storage': 'storage',
        'Clear Cache': 'clear_cache',
        'Clear All Data': 'clear_all_data',
        
        // Recent Activity
        'Recent Activity': 'recent_activity',
        'Upcoming Appointments': 'upcoming_appointments',
        'View History': 'view_history',
        
        // Additional common text
        'Normal Range': 'normal_range',
        'On Schedule': 'on_schedule',
        'Medicine Taken': 'medicine_taken',
        'BP Recorded': 'bp_recorded',
        'hours ago': 'hours_ago',
        'This morning': 'this_morning',
        'General Checkup': 'general_checkup',
        'General Physician': 'general_physician',
        'Reschedule': 'reschedule',
        'Last updated': 'last_updated',
        'Save Changes': 'save_changes',
        'Edit Profile': 'edit_profile',
        'Role': 'role',
        'Hospital': 'hospital',
        'My Health Records': 'my_health_records',
        'My Prescriptions': 'my_prescriptions',
        'Aadhar No': 'aadhar_no',
        'Follow-up Date': 'followup_date',
        'Upload Photo': 'upload_photo',
        
        // Hospital Directory
        'Hospital Directory': 'find_hospitals',
        'View All on Map': 'view_on_map',
        '🗺️ View All on Map': 'view_on_map',
        
        // Scan related
        'Scan Aadhar Card': 'scan_aadhar_card',
        '📷 Scan Aadhar Card': 'scan_aadhar_card',
        'Scan Patient Aadhaar': 'scan_patient_aadhaar',
        '📷 Scan Patient Aadhaar': 'scan_patient_aadhaar',
        'Position Aadhar card within the frame': 'position_aadhar',
        'Aadhar Card Detected': 'aadhar_detected',
        
        // Additional forms
        'Aadhar Card Verification': 'aadhar_verification',
        'ABHA ID Integration': 'abha_integration',
        'Complete Registration': 'complete_registration',
        'Skip Verification': 'skip_verification',
        'Generate New ABHA ID': 'generate_abha',
        
        // Common dynamic content
        'Click "View All Records" to load patient data': 'click_view_all_records',
        'All Patient Records': 'all_patient_records',
        'View All Records': 'view_all_records',
        'Patient Records': 'patient_records',
        'Recent Vital Signs': 'recent_vital_signs',
        'Recent Prescriptions': 'recent_prescriptions',
        'Medical History': 'medical_history',
        'No significant medical history': 'no_medical_history',
        'Prescription': 'prescription',
        'Prescriptions': 'prescriptions',
        'Scanner': 'scanner',
        'Government Hospitals': 'find_hospitals',
        'Find Government Hospitals': 'find_hospitals',
        
        // Health Card
        'Your Health Card': 'your_health_card',
        'Digital Health Card': 'digital_health_card',
        'Download Card': 'download_card',
        
        // Vital Signs History
        'Vital Signs History': 'vital_signs_history',
        'Save Vital Signs': 'save_vitals',
        
        // Data Conflict
        'Data Conflict': 'data_conflict',
        'Local Version': 'local_version',
        'Server Version': 'server_version',
        'Keep Local': 'keep_local',
        'Keep Server': 'keep_server',
        
        // Storage
        'Total Used': 'total_used',
        'Patient Data': 'patient_data',
        'Cached Files': 'cached_files'
    };
    
    // Function to add data-i18n attributes to all text elements
    function addTranslationAttributes() {
        // Get all text-containing elements
        const allElements = document.querySelectorAll('*');
        
        allElements.forEach(element => {
            // Skip if already has data-i18n or is a script/style element
            if (element.hasAttribute('data-i18n') || 
                ['SCRIPT', 'STYLE', 'NOSCRIPT'].includes(element.tagName)) {
                return;
            }
            
            const text = element.textContent?.trim();
            if (!text) return;
            
            // Check for exact matches first
            if (textToKeyMap[text]) {
                element.setAttribute('data-i18n', textToKeyMap[text]);
                return;
            }
            
            // Check for partial matches (for elements with icons/emojis)
            for (const [textKey, translationKey] of Object.entries(textToKeyMap)) {
                if (text.includes(textKey) && text.length < textKey.length + 10) {
                    element.setAttribute('data-i18n', translationKey);
                    break;
                }
            }
            
            // Handle input placeholders
            if (element.tagName === 'INPUT' && element.placeholder) {
                const placeholder = element.placeholder.trim();
                if (textToKeyMap[placeholder]) {
                    element.setAttribute('data-i18n', textToKeyMap[placeholder]);
                }
            }
            
            // Handle option elements
            if (element.tagName === 'OPTION' && textToKeyMap[text]) {
                element.setAttribute('data-i18n', textToKeyMap[text]);
            }
        });
    }
    
    // Function to scan for new elements (for dynamic content)
    function scanForNewElements() {
        const observer = new MutationObserver((mutations) => {
            let shouldScan = false;
            
            mutations.forEach((mutation) => {
                if (mutation.type === 'childList' && mutation.addedNodes.length > 0) {
                    shouldScan = true;
                }
            });
            
            if (shouldScan) {
                setTimeout(addTranslationAttributes, 100);
            }
        });
        
        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    }
    
    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            setTimeout(() => {
                addTranslationAttributes();
                scanForNewElements();
            }, 500);
        });
    } else {
        setTimeout(() => {
            addTranslationAttributes();
            scanForNewElements();
        }, 500);
    }
    
    // Re-scan periodically to catch any missed elements
    setInterval(addTranslationAttributes, 2000);
    
    // Export function for manual triggering
    window.addTranslationAttributes = addTranslationAttributes;
})();