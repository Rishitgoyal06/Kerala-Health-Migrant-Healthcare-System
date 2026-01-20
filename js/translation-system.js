// Comprehensive Translation System for Kerala Health PWA
class TranslationSystem {
    constructor() {
        this.translations = {
            en: {
                // App Core
                app_title: 'Kerala Health',
                migrant_healthcare_system: 'Migrant Healthcare System',
                loading: 'Loading',
                
                // Navigation
                dashboard: 'Dashboard',
                health_records: 'Health Records',
                appointments: 'Appointments',
                medications: 'Medications',
                profile: 'Profile',
                home: 'Home',
                records: 'Records',
                meds: 'Meds',
                
                // User Roles
                patient: 'Patient',
                doctor: 'Healthcare Provider',
                admin: 'Administrator',
                
                // Actions
                emergency: 'Emergency',
                find_hospitals: 'Find Hospitals',
                write_prescription: 'Write Prescription',
                view_patient_records: 'View Patient Records',
                record_vital_signs: 'Record Vital Signs',
                book_appointment: 'Book Appointment',
                view_records: 'View Records',
                track_medications: 'Track Medications',
                
                // Vital Signs
                vital_signs: 'Vital Signs',
                blood_pressure: 'Blood Pressure',
                heart_rate: 'Heart Rate',
                temperature: 'Temperature',
                weight: 'Weight',
                height: 'Height',
                oxygen_saturation: 'Oxygen Saturation',
                
                // Forms
                full_name: 'Full Name',
                phone_number: 'Phone Number',
                email_optional: 'Email (Optional)',
                password: 'Password',
                hospital_name: 'Hospital Name',
                
                // Authentication
                login: 'Login',
                register: 'Register',
                logout: 'Logout',
                no_account: "Don't have an account?",
                have_account: 'Already have an account?',
                
                // Actions & Buttons
                next: 'Next',
                back: 'Back',
                cancel: 'Cancel',
                close: 'Close',
                save: 'Save',
                edit: 'Edit',
                delete: 'Delete',
                refresh: 'Refresh',
                search: 'Search',
                submit: 'Submit',
                confirm: 'Confirm',
                
                // Status Messages
                online: 'Online',
                offline: 'Offline',
                syncing: 'Syncing',
                success: 'Success',
                error: 'Error',
                warning: 'Warning',
                info: 'Information',
                
                // Data States
                no_data: 'No data available',
                loading_data: 'Loading data...',
                no_recent_activity: 'No recent activity',
                no_upcoming_appointments: 'No upcoming appointments',
                no_health_records: 'No health records found',
                no_medications_prescribed: 'No medications prescribed',
                
                // Management
                user_management: 'User Management',
                hospital_management: 'Hospital Management',
                system_reports: 'System Reports',
                total_users: 'Total Users',
                doctors: 'Doctors',
                
                // PWA
                install_app: 'Install Kerala Health',
                quick_access: 'Get quick access to your healthcare',
                later: 'Later',
                install: 'Install',
                
                // Language
                select_language: 'Select Language',
                
                // Personal Info
                name: 'Name',
                phone: 'Phone',
                abha_id: 'ABHA ID',
                language: 'Language',
                personal_information: 'Personal Information',
                verification_status: 'Verification Status',
                aadhar_verified: 'Aadhar Verified',
                abha_linked: 'ABHA Linked',
                
                // Medical
                diagnosis: 'Diagnosis',
                medications_label: 'Medications',
                instructions: 'Instructions',
                notes: 'Notes',
                recorded_by: 'Recorded By',
                patient_name: 'Patient Name',
                
                // Time
                today: 'Today',
                yesterday: 'Yesterday',
                this_week: 'This Week',
                last_week: 'Last Week',
                this_month: 'This Month',
                
                // Common Phrases
                welcome: 'Welcome',
                thank_you: 'Thank You',
                please_wait: 'Please wait',
                try_again: 'Try again',
                contact_support: 'Contact Support',
                
                // Emergency
                emergency_call: 'Emergency Call',
                call_108: 'Call 108',
                location_shared: 'Your location will be shared automatically',
                
                // Sync & Storage
                sync_queue: 'Sync Queue',
                pending_uploads: 'Pending Uploads',
                pending_downloads: 'Pending Downloads',
                storage_management: 'Storage Management',
                clear_cache: 'Clear Cache',
                clear_all_data: 'Clear All Data',
                
                // Additional UI Elements
                save_changes: 'Save Changes',
                edit_profile: 'Edit Profile',
                role: 'Role',
                hospital: 'Hospital',
                hospital_features: 'Hospital management features',
                analytics_reports: 'System analytics and reports',
                normal_range: 'Normal Range',
                on_schedule: 'On Schedule',
                medicine_taken: 'Medicine Taken',
                bp_recorded: 'BP Recorded',
                hours_ago: 'hours ago',
                this_morning: 'This morning',
                general_checkup: 'General Checkup',
                general_physician: 'General Physician',
                reschedule: 'Reschedule',
                last_updated: 'Last updated',
                view_on_map: 'View All on Map',
                scan_aadhar_card: 'Scan Aadhar Card',
                scan_patient_aadhaar: 'Scan Patient Aadhaar',
                position_aadhar: 'Position Aadhar card within the frame',
                aadhar_detected: 'Aadhar Card Detected',
                aadhar_verification: 'Aadhar Card Verification',
                abha_integration: 'ABHA ID Integration',
                complete_registration: 'Complete Registration',
                skip_verification: 'Skip Verification',
                generate_abha: 'Generate New ABHA ID',
                your_health_card: 'Your Health Card',
                digital_health_card: 'Digital Health Card',
                download_card: 'Download Card',
                vital_signs_history: 'Vital Signs History',
                save_vitals: 'Save Vital Signs',
                data_conflict: 'Data Conflict',
                local_version: 'Local Version',
                server_version: 'Server Version',
                keep_local: 'Keep Local',
                keep_server: 'Keep Server',
                total_used: 'Total Used',
                patient_data: 'Patient Data',
                cached_files: 'Cached Files',
                view_history: 'View History',
                recent_activity: 'Recent Activity',
                upcoming_appointments: 'Upcoming Appointments',
                aadhar_no: 'Aadhar No',
                followup_date: 'Follow-up Date',
                scan_aadhar: 'Scan your Aadhar card to verify your identity',
                link_abha: 'Link your Ayushman Bharat Health Account',
                upload_photo: 'Upload Photo',
                my_health_records: 'My Health Records',
                my_prescriptions: 'My Prescriptions',
                
                // Additional dynamic content
                click_view_all_records: 'Click "View All Records" to load patient data',
                all_patient_records: 'All Patient Records',
                view_all_records: 'View All Records',
                patient_records: 'Patient Records',
                recent_vital_signs: 'Recent Vital Signs',
                recent_prescriptions: 'Recent Prescriptions',
                medical_history: 'Medical History',
                no_medical_history: 'No significant medical history',
                prescription: 'Prescription',
                prescriptions: 'Prescriptions',
                scanner: 'Scanner'
            },
            
            ml: {
                // App Core
                app_title: 'കേരള ആരോഗ്യം',
                migrant_healthcare_system: 'കുടിയേറ്റ ആരോഗ്യ സംവിധാനം',
                loading: 'ലോഡിംഗ്',
                
                // Navigation
                dashboard: 'ഡാഷ്ബോർഡ്',
                health_records: 'ആരോഗ്യ രേഖകൾ',
                appointments: 'അപ്പോയിന്റ്മെന്റുകൾ',
                medications: 'മരുന്നുകൾ',
                profile: 'പ്രൊഫൈൽ',
                home: 'ഹോം',
                records: 'രേഖകൾ',
                meds: 'മരുന്നുകൾ',
                
                // User Roles
                patient: 'രോഗി',
                doctor: 'ആരോഗ്യ പ്രവർത്തകൻ',
                admin: 'അഡ്മിനിസ്ട്രേറ്റർ',
                
                // Actions
                emergency: 'അടിയന്തിരം',
                find_hospitals: 'ആശുപത്രികൾ കണ്ടെത്തുക',
                write_prescription: 'കുറിപ്പടി എഴുതുക',
                view_patient_records: 'രോഗിയുടെ രേഖകൾ കാണുക',
                record_vital_signs: 'പ്രധാന ലക്ഷണങ്ങൾ രേഖപ്പെടുത്തുക',
                book_appointment: 'അപ്പോയിന്റ്മെന്റ് ബുക്ക് ചെയ്യുക',
                view_records: 'രേഖകൾ കാണുക',
                track_medications: 'മരുന്നുകൾ ട്രാക്ക് ചെയ്യുക',
                
                // Vital Signs
                vital_signs: 'പ്രധാന ലക്ഷണങ്ങൾ',
                blood_pressure: 'രക്തസമ്മർദ്ദം',
                heart_rate: 'ഹൃദയമിടിപ്പ്',
                temperature: 'താപനില',
                weight: 'ഭാരം',
                height: 'ഉയരം',
                oxygen_saturation: 'ഓക്സിജൻ സാച്ചുറേഷൻ',
                
                // Forms
                full_name: 'പൂർണ്ണ നാമം',
                phone_number: 'ഫോൺ നമ്പർ',
                email_optional: 'ഇമെയിൽ (ഓപ്ഷണൽ)',
                password: 'പാസ്വേഡ്',
                hospital_name: 'ആശുപത്രിയുടെ പേര്',
                
                // Authentication
                login: 'ലോഗിൻ',
                register: 'രജിസ്റ്റർ',
                logout: 'ലോഗൗട്ട്',
                no_account: 'അക്കൗണ്ട് ഇല്ലേ?',
                have_account: 'ഇതിനകം അക്കൗണ്ട് ഉണ്ടോ?',
                
                // Actions & Buttons
                next: 'അടുത്തത്',
                back: 'തിരികെ',
                cancel: 'റദ്ദാക്കുക',
                close: 'അടയ്ക്കുക',
                save: 'സേവ് ചെയ്യുക',
                edit: 'എഡിറ്റ് ചെയ്യുക',
                delete: 'ഇല്ലാതാക്കുക',
                refresh: 'പുതുക്കുക',
                search: 'അന്വേഷിക്കുക',
                submit: 'സമർപ്പിക്കുക',
                confirm: 'സ്ഥിരീകരിക്കുക',
                
                // Status Messages
                online: 'ഓൺലൈൻ',
                offline: 'ഓഫ്ലൈൻ',
                syncing: 'സിങ്ക് ചെയ്യുന്നു',
                success: 'വിജയം',
                error: 'പിശക്',
                warning: 'മുന്നറിയിപ്പ്',
                info: 'വിവരം',
                
                // Data States
                no_data: 'ഡാറ്റ ലഭ്യമല്ല',
                loading_data: 'ഡാറ്റ ലോഡ് ചെയ്യുന്നു...',
                no_recent_activity: 'സമീപകാല പ്രവർത്തനമില്ല',
                no_upcoming_appointments: 'വരാനിരിക്കുന്ന അപ്പോയിന്റ്മെന്റുകളില്ല',
                no_health_records: 'ആരോഗ്യ രേഖകൾ കണ്ടെത്തിയില്ല',
                no_medications_prescribed: 'മരുന്നുകൾ നിർദ്ദേശിച്ചിട്ടില്ല',
                
                // Management
                user_management: 'ഉപയോക്താവ് മാനേജ്മെന്റ്',
                hospital_management: 'ആശുപത്രി മാനേജ്മെന്റ്',
                system_reports: 'സിസ്റ്റം റിപ്പോർട്ടുകൾ',
                total_users: 'മൊത്തം ഉപയോക്താക്കൾ',
                doctors: 'ഡോക്ടർമാർ',
                
                // PWA
                install_app: 'കേരള ആരോഗ്യം ഇൻസ്റ്റാൾ ചെയ്യുക',
                quick_access: 'നിങ്ങളുടെ ആരോഗ്യസേവനത്തിലേക്ക് വേഗത്തിൽ പ്രവേശനം',
                later: 'പിന്നീട്',
                install: 'ഇൻസ്റ്റാൾ ചെയ്യുക',
                
                // Language
                select_language: 'ഭാഷ തിരഞ്ഞെടുക്കുക',
                
                // Personal Info
                name: 'പേര്',
                phone: 'ഫോൺ',
                abha_id: 'ABHA ID',
                language: 'ഭാഷ',
                personal_information: 'വ്യക്തിഗത വിവരങ്ങൾ',
                verification_status: 'സ്ഥിരീകരണ നില',
                aadhar_verified: 'ആധാർ സ്ഥിരീകരിച്ചു',
                abha_linked: 'ABHA ലിങ്ക് ചെയ്തു',
                
                // Medical
                diagnosis: 'രോഗനിർണയം',
                medications_label: 'മരുന്നുകൾ',
                instructions: 'നിർദ്ദേശങ്ങൾ',
                notes: 'കുറിപ്പുകൾ',
                recorded_by: 'രേഖപ്പെടുത്തിയത്',
                patient_name: 'രോഗിയുടെ പേര്',
                
                // Time
                today: 'ഇന്ന്',
                yesterday: 'ഇന്നലെ',
                this_week: 'ഈ ആഴ്ച',
                last_week: 'കഴിഞ്ഞ ആഴ്ച',
                this_month: 'ഈ മാസം',
                
                // Common Phrases
                welcome: 'സ്വാഗതം',
                thank_you: 'നന്ദി',
                please_wait: 'ദയവായി കാത്തിരിക്കുക',
                try_again: 'വീണ്ടും ശ്രമിക്കുക',
                contact_support: 'സപ്പോർട്ടിനെ ബന്ധപ്പെടുക',
                
                // Emergency
                emergency_call: 'അടിയന്തിര കോൾ',
                call_108: '108 വിളിക്കുക',
                location_shared: 'നിങ്ങളുടെ ലൊക്കേഷൻ സ്വയമേവ പങ്കിടും',
                
                // Sync & Storage
                sync_queue: 'സിങ്ക് ക്യൂ',
                pending_uploads: 'അപ്ലോഡ് ചെയ്യാനുള്ളവ',
                pending_downloads: 'ഡൗൺലോഡ് ചെയ്യാനുള്ളവ',
                storage_management: 'സ്റ്റോറേജ് മാനേജ്മെന്റ്',
                clear_cache: 'കാഷെ മായ്ക്കുക',
                clear_all_data: 'എല്ലാ ഡാറ്റയും മായ്ക്കുക',
                
                // Additional UI Elements
                save_changes: 'മാറ്റങ്ങൾ സേവ് ചെയ്യുക',
                edit_profile: 'പ്രൊഫൈൽ എഡിറ്റ് ചെയ്യുക',
                role: 'റോൾ',
                hospital: 'ആശുപത്രി',
                hospital_features: 'ആശുപത്രി മാനേജ്മെന്റ് സവിശേഷതകൾ',
                analytics_reports: 'സിസ്റ്റം അനലിറ്റിക്സും റിപ്പോർട്ടുകളും',
                normal_range: 'സാധാരണ പരിധി',
                on_schedule: 'ഷെഡ്യൂളിൽ',
                medicine_taken: 'മരുന്ന് കഴിച്ചു',
                bp_recorded: 'BP രേഖപ്പെടുത്തി',
                hours_ago: 'മണിക്കൂർ മുമ്പ്',
                this_morning: 'ഇന്ന് രാവിലെ',
                general_checkup: 'പൊതു പരിശോധന',
                general_physician: 'പൊതു വൈദ്യൻ',
                reschedule: 'പുനർനിശ്ചയിക്കുക',
                last_updated: 'അവസാനം അപ്ഡേറ്റ് ചെയ്തത്',
                view_on_map: 'മാപ്പിൽ എല്ലാം കാണുക',
                scan_aadhar_card: 'ആധാർ കാർഡ് സ്കാൻ ചെയ്യുക',
                scan_patient_aadhaar: 'രോഗിയുടെ ആധാർ സ്കാൻ ചെയ്യുക',
                position_aadhar: 'ഫ്രെയിമിനുള്ളിൽ ആധാർ കാർഡ് സ്ഥാപിക്കുക',
                aadhar_detected: 'ആധാർ കാർഡ് കണ്ടെത്തി',
                aadhar_verification: 'ആധാർ കാർഡ് സ്ഥിരീകരണം',
                abha_integration: 'ABHA ID ഇന്റഗ്രേഷൻ',
                complete_registration: 'രജിസ്ട്രേഷൻ പൂർത്തിയാക്കുക',
                skip_verification: 'സ്ഥിരീകരണം ഒഴിവാക്കുക',
                generate_abha: 'പുതിയ ABHA ID ജനറേറ്റ് ചെയ്യുക',
                your_health_card: 'നിങ്ങളുടെ ആരോഗ്യ കാർഡ്',
                digital_health_card: 'ഡിജിറ്റൽ ആരോഗ്യ കാർഡ്',
                download_card: 'കാർഡ് ഡൗൺലോഡ് ചെയ്യുക',
                vital_signs_history: 'പ്രധാന ലക്ഷണങ്ങളുടെ ചരിത്രം',
                save_vitals: 'പ്രധാന ലക്ഷണങ്ങൾ സേവ് ചെയ്യുക',
                data_conflict: 'ഡാറ്റ വൈരുദ്ധ്യം',
                local_version: 'ലോക്കൽ വേർഷൻ',
                server_version: 'സെർവർ വേർഷൻ',
                keep_local: 'ലോക്കൽ സൂക്ഷിക്കുക',
                keep_server: 'സെർവർ സൂക്ഷിക്കുക',
                total_used: 'മൊത്തം ഉപയോഗിച്ചത്',
                patient_data: 'രോഗിയുടെ ഡാറ്റ',
                cached_files: 'കാഷെ ചെയ്ത ഫയലുകൾ',
                view_history: 'ചരിത്രം കാണുക',
                recent_activity: 'സമീപകാല പ്രവർത്തനം',
                upcoming_appointments: 'വരാനിരിക്കുന്ന അപ്പോയിന്റ്മെന്റുകൾ',
                aadhar_no: 'ആധാർ നമ്പർ',
                followup_date: 'ഫോളോ-അപ് തീയതി',
                scan_aadhar: 'നിങ്ങളുടെ ഐഡന്റിറ്റി സ്ഥിരീകരിക്കാൻ ആധാർ കാർഡ് സ്കാൻ ചെയ്യുക',
                link_abha: 'നിങ്ങളുടെ ആയുഷ്മാൻ ഭാരത് ആരോഗ്യ അക്കൗണ്ട് ലിങ്ക് ചെയ്യുക',
                upload_photo: 'ഫോട്ടോ അപ്ലോഡ് ചെയ്യുക',
                my_health_records: 'എന്റെ ആരോഗ്യ രേഖകൾ',
                my_prescriptions: 'എന്റെ കുറിപ്പടികൾ',
                
                // Additional dynamic content
                click_view_all_records: 'രോഗിയുടെ ഡാറ്റ ലോഡ് ചെയ്യാൻ "View All Records" ക്ലിക്ക് ചെയ്യുക',
                all_patient_records: 'എല്ലാ രോഗിയുടെ രേഖകൾ',
                view_all_records: 'എല്ലാ രേഖകൾ കാണുക',
                patient_records: 'രോഗിയുടെ രേഖകൾ',
                recent_vital_signs: 'സമീപകാല പ്രധാന ലക്ഷണങ്ങൾ',
                recent_prescriptions: 'സമീപകാല കുറിപ്പടികൾ',
                medical_history: 'വൈദ്യ ചരിത്രം',
                no_medical_history: 'പ്രത്യേക വൈദ്യ ചരിത്രമില്ല',
                prescription: 'കുറിപ്പടി',
                prescriptions: 'കുറിപ്പടികൾ',
                scanner: 'സ്കാനർ'
            },
            
            hi: {
                // App Core
                app_title: 'केरल स्वास्थ्य',
                migrant_healthcare_system: 'प्रवासी स्वास्थ्य प्रणाली',
                loading: 'लोड हो रहा है',
                
                // Navigation
                dashboard: 'डैशबोर्ड',
                health_records: 'स्वास्थ्य रिकॉर्ड',
                appointments: 'अपॉइंटमेंट',
                medications: 'दवाएं',
                profile: 'प्रोफाइल',
                home: 'होम',
                records: 'रिकॉर्ड',
                meds: 'दवाएं',
                
                // User Roles
                patient: 'मरीज़',
                doctor: 'स्वास्थ्य कर्मचारी',
                admin: 'प्रशासक',
                
                // Actions
                emergency: 'आपातकाल',
                find_hospitals: 'अस्पताल खोजें',
                write_prescription: 'नुस्खा लिखें',
                view_patient_records: 'मरीज़ के रिकॉर्ड देखें',
                record_vital_signs: 'महत्वपूर्ण संकेत रिकॉर्ड करें',
                book_appointment: 'अपॉइंटमेंट बुक करें',
                view_records: 'रिकॉर्ड देखें',
                track_medications: 'दवाओं को ट्रैक करें',
                
                // Vital Signs
                vital_signs: 'महत्वपूर्ण संकेत',
                blood_pressure: 'रक्तचाप',
                heart_rate: 'हृदय गति',
                temperature: 'तापमान',
                weight: 'वजन',
                height: 'ऊंचाई',
                oxygen_saturation: 'ऑक्सीजन संतृप्ति',
                
                // Forms
                full_name: 'पूरा नाम',
                phone_number: 'फोन नंबर',
                email_optional: 'ईमेल (वैकल्पिक)',
                password: 'पासवर्ड',
                hospital_name: 'अस्पताल का नाम',
                
                // Authentication
                login: 'लॉगिन',
                register: 'रजिस्टर',
                logout: 'लॉगआउट',
                no_account: 'कोई खाता नहीं है?',
                have_account: 'पहले से खाता है?',
                
                // Actions & Buttons
                next: 'अगला',
                back: 'वापस',
                cancel: 'रद्द करें',
                close: 'बंद करें',
                save: 'सहेजें',
                edit: 'संपादित करें',
                delete: 'हटाएं',
                refresh: 'रिफ्रेश करें',
                search: 'खोजें',
                submit: 'जमा करें',
                confirm: 'पुष्टि करें',
                
                // Status Messages
                online: 'ऑनलाइन',
                offline: 'ऑफलाइन',
                syncing: 'सिंक हो रहा है',
                success: 'सफलता',
                error: 'त्रुटि',
                warning: 'चेतावनी',
                info: 'जानकारी',
                
                // Data States
                no_data: 'कोई डेटा उपलब्ध नहीं',
                loading_data: 'डेटा लोड हो रहा है...',
                no_recent_activity: 'कोई हाल की गतिविधि नहीं',
                no_upcoming_appointments: 'कोई आगामी अपॉइंटमेंट नहीं',
                no_health_records: 'कोई स्वास्थ्य रिकॉर्ड नहीं मिला',
                no_medications_prescribed: 'कोई दवा निर्धारित नहीं',
                
                // Management
                user_management: 'उपयोगकर्ता प्रबंधन',
                hospital_management: 'अस्पताल प्रबंधन',
                system_reports: 'सिस्टम रिपोर्ट',
                total_users: 'कुल उपयोगकर्ता',
                doctors: 'डॉक्टर',
                
                // PWA
                install_app: 'केरल स्वास्थ्य इंस्टॉल करें',
                quick_access: 'अपनी स्वास्थ्य सेवा तक त्वरित पहुंच',
                later: 'बाद में',
                install: 'इंस्टॉल करें',
                
                // Language
                select_language: 'भाषा चुनें',
                
                // Personal Info
                name: 'नाम',
                phone: 'फोन',
                abha_id: 'ABHA ID',
                language: 'भाषा',
                personal_information: 'व्यक्तिगत जानकारी',
                verification_status: 'सत्यापन स्थिति',
                aadhar_verified: 'आधार सत्यापित',
                abha_linked: 'ABHA जुड़ा हुआ',
                
                // Medical
                diagnosis: 'रोग निदान',
                medications_label: 'दवाएं',
                instructions: 'निर्देश',
                notes: 'नोट्स',
                recorded_by: 'द्वारा रिकॉर्ड किया गया',
                patient_name: 'मरीज़ का नाम',
                
                // Time
                today: 'आज',
                yesterday: 'कल',
                this_week: 'इस सप्ताह',
                last_week: 'पिछले सप्ताह',
                this_month: 'इस महीने',
                
                // Common Phrases
                welcome: 'स्वागत',
                thank_you: 'धन्यवाद',
                please_wait: 'कृपया प्रतीक्षा करें',
                try_again: 'फिर से कोशिश करें',
                contact_support: 'सहायता से संपर्क करें',
                
                // Emergency
                emergency_call: 'आपातकालीन कॉल',
                call_108: '108 पर कॉल करें',
                location_shared: 'आपका स्थान स्वचालित रूप से साझा किया जाएगा',
                
                // Sync & Storage
                sync_queue: 'सिंक क्यू',
                pending_uploads: 'अपलोड होने वाले',
                pending_downloads: 'डाउनलोड होने वाले',
                storage_management: 'स्टोरेज प्रबंधन',
                clear_cache: 'कैश साफ करें',
                clear_all_data: 'सभी डेटा साफ करें',
                
                // Additional UI Elements
                save_changes: 'परिवर्तन सहेजें',
                edit_profile: 'प्रोफाइल संपादित करें',
                role: 'भूमिका',
                hospital: 'अस्पताल',
                hospital_features: 'अस्पताल प्रबंधन सुविधाएं',
                analytics_reports: 'सिस्टम एनालिटिक्स और रिपोर्ट',
                normal_range: 'सामान्य सीमा',
                on_schedule: 'समय पर',
                medicine_taken: 'दवा ली गई',
                bp_recorded: 'BP रिकॉर्ड किया गया',
                hours_ago: 'घंटे पहले',
                this_morning: 'आज सुबह',
                general_checkup: 'सामान्य जांच',
                general_physician: 'सामान्य चिकित्सक',
                reschedule: 'पुनर्निर्धारित करें',
                last_updated: 'अंतिम अपडेट',
                view_on_map: 'मैप पर सभी देखें',
                scan_aadhar_card: 'आधार कार्ड स्कैन करें',
                scan_patient_aadhaar: 'मरीज़ का आधार स्कैन करें',
                position_aadhar: 'फ्रेम के भीतर आधार कार्ड रखें',
                aadhar_detected: 'आधार कार्ड का पता चला',
                aadhar_verification: 'आधार कार्ड सत्यापन',
                abha_integration: 'ABHA ID एकीकरण',
                complete_registration: 'पंजीकरण पूरा करें',
                skip_verification: 'सत्यापन छोड़ें',
                generate_abha: 'नई ABHA ID जेनरेट करें',
                your_health_card: 'आपका स्वास्थ्य कार्ड',
                digital_health_card: 'डिजिटल स्वास्थ्य कार्ड',
                download_card: 'कार्ड डाउनलोड करें',
                vital_signs_history: 'महत्वपूर्ण संकेत इतिहास',
                save_vitals: 'महत्वपूर्ण संकेत सहेजें',
                data_conflict: 'डेटा संघर्ष',
                local_version: 'स्थानीय संस्करण',
                server_version: 'सर्वर संस्करण',
                keep_local: 'स्थानीय रखें',
                keep_server: 'सर्वर रखें',
                total_used: 'कुल उपयोग',
                patient_data: 'मरीज़ का डेटा',
                cached_files: 'कैश की गई फाइलें',
                view_history: 'इतिहास देखें',
                recent_activity: 'हाल की गतिविधि',
                upcoming_appointments: 'आगामी अपॉइंटमेंट',
                aadhar_no: 'आधार नंबर',
                followup_date: 'फॉलो-अप तारीख',
                scan_aadhar: 'अपनी पहचान सत्यापित करने के लिए आधार कार्ड स्कैन करें',
                link_abha: 'अपना आयुष्मान भारत स्वास्थ्य खाता लिंक करें',
                upload_photo: 'फोटो अपलोड करें',
                my_health_records: 'मेरे स्वास्थ्य रिकॉर्ड',
                my_prescriptions: 'मेरे नुस्खे',
                
                // Additional dynamic content
                click_view_all_records: 'मरीज़ डेटा लोड करने के लिए "View All Records" पर क्लिक करें',
                all_patient_records: 'सभी मरीज़ रिकॉर्ड',
                view_all_records: 'सभी रिकॉर्ड देखें',
                patient_records: 'मरीज़ रिकॉर्ड',
                recent_vital_signs: 'हाल के महत्वपूर्ण संकेत',
                recent_prescriptions: 'हाल के नुस्खे',
                medical_history: 'चिकित्सा इतिहास',
                no_medical_history: 'कोई महत्वपूर्ण चिकित्सा इतिहास नहीं',
                prescription: 'नुस्खा',
                prescriptions: 'नुस्खे',
                scanner: 'स्कैनर'
            },
            
            bn: {
                // App Core
                app_title: 'কেরালা স্বাস্থ্য',
                migrant_healthcare_system: 'অভিবাসী স্বাস্থ্য ব্যবস্থা',
                loading: 'লোড হচ্ছে',
                
                // Navigation
                dashboard: 'ড্যাশবোর্ড',
                health_records: 'স্বাস্থ্য রেকর্ড',
                appointments: 'অ্যাপয়েন্টমেন্ট',
                medications: 'ওষুধ',
                profile: 'প্রোফাইল',
                home: 'হোম',
                records: 'রেকর্ড',
                meds: 'ওষুধ',
                
                // User Roles
                patient: 'রোগী',
                doctor: 'স্বাস্থ্যকর্মী',
                admin: 'প্রশাসক',
                
                // Actions
                emergency: 'জরুরি',
                find_hospitals: 'হাসপাতাল খুঁজুন',
                write_prescription: 'প্রেসক্রিপশন লিখুন',
                view_patient_records: 'রোগীর রেকর্ড দেখুন',
                record_vital_signs: 'গুরুত্বপূর্ণ লক্ষণ রেকর্ড করুন',
                book_appointment: 'অ্যাপয়েন্টমেন্ট বুক করুন',
                view_records: 'রেকর্ড দেখুন',
                track_medications: 'ওষুধ ট্র্যাক করুন',
                
                // Vital Signs
                vital_signs: 'গুরুত্বপূর্ণ লক্ষণ',
                blood_pressure: 'রক্তচাপ',
                heart_rate: 'হৃদস্পন্দন',
                temperature: 'তাপমাত্রা',
                weight: 'ওজন',
                height: 'উচ্চতা',
                oxygen_saturation: 'অক্সিজেন স্যাচুরেশন',
                
                // Forms
                full_name: 'পূর্ণ নাম',
                phone_number: 'ফোন নম্বর',
                email_optional: 'ইমেইল (ঐচ্ছিক)',
                password: 'পাসওয়ার্ড',
                hospital_name: 'হাসপাতালের নাম',
                
                // Authentication
                login: 'লগইন',
                register: 'নিবন্ধন',
                logout: 'লগআউট',
                no_account: 'কোন অ্যাকাউন্ট নেই?',
                have_account: 'ইতিমধ্যে একটি অ্যাকাউন্ট আছে?',
                
                // Actions & Buttons
                next: 'পরবর্তী',
                back: 'পিছনে',
                cancel: 'বাতিল করুন',
                close: 'বন্ধ করুন',
                save: 'সংরক্ষণ করুন',
                edit: 'সম্পাদনা করুন',
                delete: 'মুছে ফেলুন',
                refresh: 'রিফ্রেশ করুন',
                search: 'অনুসন্ধান',
                submit: 'জমা দিন',
                confirm: 'নিশ্চিত করুন',
                
                // Status Messages
                online: 'অনলাইন',
                offline: 'অফলাইন',
                syncing: 'সিঙ্ক হচ্ছে',
                success: 'সফলতা',
                error: 'ত্রুটি',
                warning: 'সতর্কতা',
                info: 'তথ্য',
                
                // Data States
                no_data: 'কোন ডেটা উপলব্ধ নেই',
                loading_data: 'ডেটা লোড হচ্ছে...',
                no_recent_activity: 'কোন সাম্প্রতিক কার্যকলাপ নেই',
                no_upcoming_appointments: 'কোন আসন্ন অ্যাপয়েন্টমেন্ট নেই',
                no_health_records: 'কোন স্বাস্থ্য রেকর্ড পাওয়া যায়নি',
                no_medications_prescribed: 'কোন ওষুধ নির্ধারিত নেই',
                
                // Management
                user_management: 'ব্যবহারকারী ব্যবস্থাপনা',
                hospital_management: 'হাসপাতাল ব্যবস্থাপনা',
                system_reports: 'সিস্টেম রিপোর্ট',
                total_users: 'মোট ব্যবহারকারী',
                doctors: 'ডাক্তার',
                
                // PWA
                install_app: 'কেরালা স্বাস্থ্য ইনস্টল করুন',
                quick_access: 'আপনার স্বাস্থ্যসেবায় দ্রুত প্রবেশ',
                later: 'পরে',
                install: 'ইনস্টল করুন',
                
                // Language
                select_language: 'ভাষা নির্বাচন করুন',
                
                // Personal Info
                name: 'নাম',
                phone: 'ফোন',
                abha_id: 'ABHA ID',
                language: 'ভাষা',
                personal_information: 'ব্যক্তিগত তথ্য',
                verification_status: 'যাচাইকরণ অবস্থা',
                aadhar_verified: 'আধার যাচাইকৃত',
                abha_linked: 'ABHA সংযুক্ত',
                
                // Medical
                diagnosis: 'রোগ নির্ণয়',
                medications_label: 'ওষুধ',
                instructions: 'নির্দেশনা',
                notes: 'নোট',
                recorded_by: 'রেকর্ড করেছেন',
                patient_name: 'রোগীর নাম',
                
                // Time
                today: 'আজ',
                yesterday: 'গতকাল',
                this_week: 'এই সপ্তাহে',
                last_week: 'গত সপ্তাহে',
                this_month: 'এই মাসে',
                
                // Common Phrases
                welcome: 'স্বাগতম',
                thank_you: 'ধন্যবাদ',
                please_wait: 'অনুগ্রহ করে অপেক্ষা করুন',
                try_again: 'আবার চেষ্টা করুন',
                contact_support: 'সহায়তার সাথে যোগাযোগ করুন',
                
                // Emergency
                emergency_call: 'জরুরি কল',
                call_108: '১০৮ এ কল করুন',
                location_shared: 'আপনার অবস্থান স্বয়ংক্রিয়ভাবে শেয়ার হবে',
                
                // Sync & Storage
                sync_queue: 'সিঙ্ক সারি',
                pending_uploads: 'আপলোডের অপেক্ষায়',
                pending_downloads: 'ডাউনলোডের অপেক্ষায়',
                storage_management: 'স্টোরেজ ব্যবস্থাপনা',
                clear_cache: 'ক্যাশ পরিষ্কার করুন',
                clear_all_data: 'সমস্ত ডেটা পরিষ্কার করুন',
                
                // Additional UI Elements
                save_changes: 'পরিবর্তন সংরক্ষণ করুন',
                edit_profile: 'প্রোফাইল সম্পাদনা করুন',
                role: 'ভূমিকা',
                hospital: 'হাসপাতাল',
                hospital_features: 'হাসপাতাল ব্যবস্থাপনা বৈশিষ্ট্য',
                analytics_reports: 'সিস্টেম অ্যানালিটিক্স এবং রিপোর্ট',
                normal_range: 'স্বাভাবিক পরিসর',
                on_schedule: 'সময়মতো',
                medicine_taken: 'ওষুধ নেওয়া হয়েছে',
                bp_recorded: 'BP রেকর্ড করা হয়েছে',
                hours_ago: 'ঘন্টা আগে',
                this_morning: 'আজ সকালে',
                general_checkup: 'সাধারণ পরীক্ষা',
                general_physician: 'সাধারণ চিকিৎসক',
                reschedule: 'পুনর্নির্ধারণ',
                last_updated: 'সর্বশেষ আপডেট',
                view_on_map: 'মানচিত্রে সব দেখুন',
                scan_aadhar_card: 'আধার কার্ড স্ক্যান করুন',
                scan_patient_aadhaar: 'রোগীর আধার স্ক্যান করুন',
                position_aadhar: 'ফ্রেমের মধ্যে আধার কার্ড রাখুন',
                aadhar_detected: 'আধার কার্ড সনাক্ত করা হয়েছে',
                aadhar_verification: 'আধার কার্ড যাচাইকরণ',
                abha_integration: 'ABHA ID একীকরণ',
                complete_registration: 'নিবন্ধন সম্পূর্ণ করুন',
                skip_verification: 'যাচাইকরণ এড়িয়ে যান',
                generate_abha: 'নতুন ABHA ID তৈরি করুন',
                your_health_card: 'আপনার স্বাস্থ্য কার্ড',
                digital_health_card: 'ডিজিটাল স্বাস্থ্য কার্ড',
                download_card: 'কার্ড ডাউনলোড করুন',
                vital_signs_history: 'গুরুত্বপূর্ণ লক্ষণের ইতিহাস',
                save_vitals: 'গুরুত্বপূর্ণ লক্ষণ সংরক্ষণ করুন',
                data_conflict: 'ডেটা দ্বন্দ্ব',
                local_version: 'স্থানীয় সংস্করণ',
                server_version: 'সার্ভার সংস্করণ',
                keep_local: 'স্থানীয় রাখুন',
                keep_server: 'সার্ভার রাখুন',
                total_used: 'মোট ব্যবহৃত',
                patient_data: 'রোগীর ডেটা',
                cached_files: 'ক্যাশ করা ফাইল',
                view_history: 'ইতিহাস দেখুন',
                recent_activity: 'সাম্প্রতিক কার্যকলাপ',
                upcoming_appointments: 'আসন্ন অ্যাপয়েন্টমেন্ট',
                aadhar_no: 'আধার নম্বর',
                followup_date: 'ফলো-আপ তারিখ',
                scan_aadhar: 'আপনার পরিচয় যাচাই করতে আধার কার্ড স্ক্যান করুন',
                link_abha: 'আপনার আয়ুষ্মান ভারত স্বাস্থ্য অ্যাকাউন্ট লিংক করুন',
                upload_photo: 'ছবি আপলোড করুন',
                my_health_records: 'আমার স্বাস্থ্য রেকর্ড',
                my_prescriptions: 'আমার প্রেসক্রিপশন',
                
                // Additional dynamic content
                click_view_all_records: 'রোগীর ডেটা লোড করতে "View All Records" ক্লিক করুন',
                all_patient_records: 'সমস্ত রোগীর রেকর্ড',
                view_all_records: 'সমস্ত রেকর্ড দেখুন',
                patient_records: 'রোগীর রেকর্ড',
                recent_vital_signs: 'সাম্প্রতিক গুরুত্বপূর্ণ লক্ষণ',
                recent_prescriptions: 'সাম্প্রতিক প্রেসক্রিপশন',
                medical_history: 'চিকিৎসা ইতিহাস',
                no_medical_history: 'কোন উল্লেখযোগ্য চিকিৎসা ইতিহাস নেই',
                prescription: 'প্রেসক্রিপশন',
                prescriptions: 'প্রেসক্রিপশন',
                scanner: 'স্ক্যানার'
            }
        };
        
        this.currentLanguage = 'en';
        this.init();
    }
    
    init() {
        this.scanAndTagAllText();
        this.setupLanguageObserver();
    }
    
    // Automatically scan and tag all text elements
    scanAndTagAllText() {
        const textElements = this.getAllTextElements();
        
        textElements.forEach(element => {
            if (!element.hasAttribute('data-i18n') && this.shouldTranslate(element)) {
                const key = this.generateTranslationKey(element.textContent.trim());
                if (key && this.translations.en[key]) {
                    element.setAttribute('data-i18n', key);
                }
            }
        });
    }
    
    // Get all elements containing text
    getAllTextElements() {
        const walker = document.createTreeWalker(
            document.body,
            NodeFilter.SHOW_TEXT,
            {
                acceptNode: function(node) {
                    // Skip script and style elements
                    if (node.parentElement.tagName === 'SCRIPT' || 
                        node.parentElement.tagName === 'STYLE') {
                        return NodeFilter.FILTER_REJECT;
                    }
                    
                    // Only include text nodes with meaningful content
                    if (node.textContent.trim().length > 0) {
                        return NodeFilter.FILTER_ACCEPT;
                    }
                    
                    return NodeFilter.FILTER_REJECT;
                }
            }
        );
        
        const textNodes = [];
        let node;
        
        while (node = walker.nextNode()) {
            textNodes.push(node.parentElement);
        }
        
        // Remove duplicates and return unique elements
        return [...new Set(textNodes)];
    }
    
    // Check if element should be translated
    shouldTranslate(element) {
        const text = element.textContent.trim();
        
        // Skip empty text, numbers only, or already tagged elements
        if (!text || /^\d+$/.test(text) || element.hasAttribute('data-i18n')) {
            return false;
        }
        
        // Skip Material Icons elements
        if (element.classList.contains('material-icons')) {
            return false;
        }
        
        // Skip certain element types
        const skipTags = ['SCRIPT', 'STYLE', 'CODE', 'PRE'];
        if (skipTags.includes(element.tagName)) {
            return false;
        }
        
        // Skip if parent has data-no-translate
        if (element.closest('[data-no-translate]')) {
            return false;
        }
        
        return true;
    }
    
    // Generate translation key from text
    generateTranslationKey(text) {
        // Convert text to snake_case key
        return text.toLowerCase()
            .replace(/[^\w\s]/g, '')
            .replace(/\s+/g, '_')
            .substring(0, 50); // Limit key length
    }
    
    // Set up mutation observer to catch dynamically added content
    setupLanguageObserver() {
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.type === 'childList') {
                    mutation.addedNodes.forEach((node) => {
                        if (node.nodeType === Node.ELEMENT_NODE) {
                            this.scanAndTagElement(node);
                        }
                    });
                }
            });
        });
        
        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    }
    
    // Scan and tag a specific element
    scanAndTagElement(element) {
        const textElements = element.querySelectorAll('*');
        textElements.forEach(el => {
            if (this.shouldTranslate(el)) {
                const key = this.generateTranslationKey(el.textContent.trim());
                if (key && this.translations.en[key]) {
                    el.setAttribute('data-i18n', key);
                }
            }
        });
    }
    
    // Set language and update all text
    setLanguage(lang) {
        this.currentLanguage = lang;
        this.updateAllText();
        
        // Update language button
        const langBtn = document.getElementById('lang-btn');
        if (langBtn) {
            const langNames = { en: 'EN', ml: 'മല', hi: 'हि', bn: 'বা' };
            langBtn.textContent = langNames[lang] || 'EN';
        }
        
        // Update document language and direction
        document.documentElement.lang = lang;
        document.documentElement.dir = this.translations[lang]?.dir || 'ltr';
        
        // Store preference
        localStorage.setItem('kerala-health-lang', lang);
    }
    
    // Update all text elements
    updateAllText() {
        const translations = this.translations[this.currentLanguage] || this.translations.en;
        
        // Update all elements with data-i18n attributes, but exclude Material Icons
        document.querySelectorAll('[data-i18n]').forEach(element => {
            // Skip Material Icons elements
            if (element.classList.contains('material-icons')) {
                return;
            }
            
            const key = element.getAttribute('data-i18n');
            if (translations[key]) {
                if (element.tagName === 'INPUT' && element.type !== 'button' && element.type !== 'submit') {
                    element.placeholder = translations[key];
                } else {
                    element.textContent = translations[key];
                }
            }
        });
        
        // Update page title
        document.title = translations.app_title || 'Kerala Health';
        
        // Force update specific dynamic elements
        this.updateDynamicElements(translations);
    }
    
    // Update elements that are created dynamically
    updateDynamicElements(translations) {
        // Update any dynamically created content
        setTimeout(() => {
            document.querySelectorAll('[data-i18n]').forEach(element => {
                const key = element.getAttribute('data-i18n');
                if (translations[key] && element.textContent !== translations[key]) {
                    element.textContent = translations[key];
                }
            });
        }, 100);
    }
    
    // Get translation for a key
    t(key, lang = null) {
        const targetLang = lang || this.currentLanguage;
        return this.translations[targetLang]?.[key] || this.translations.en[key] || key;
    }
    
    // Add new translation
    addTranslation(key, translations) {
        Object.keys(translations).forEach(lang => {
            if (this.translations[lang]) {
                this.translations[lang][key] = translations[lang];
            }
        });
    }
}

// Initialize translation system
window.translationSystem = new TranslationSystem();

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = TranslationSystem;
}