// Kerala Health - Enhanced Universal Application
class KeralaHealthApp {
    constructor() {
        this.currentUser = null;
        this.currentRole = 'patient';
        this.currentLanguage = 'en';
        this.isOnline = navigator.onLine;
        this.currentView = 'dashboard';
        this.isMobile = window.innerWidth <= 768;
        this.isTablet = window.innerWidth > 768 && window.innerWidth <= 1024;
        this.isDesktop = window.innerWidth > 1024;
        this.touchStartX = 0;
        this.touchEndX = 0;
        this.init();
    }

    init() {
        try {
            // Clear old caches on app start
            this.clearOldCaches();
            this.detectDevice();
            this.setupEventListeners();
            this.setupPWA();
            this.setupI18n();
            this.checkAuthStatus();
            this.setupResponsiveFeatures();
            this.showView('dashboard');
            this.addSampleData();
        } catch (error) {
            console.error('App initialization error:', error);
            // Continue with basic functionality
            this.currentLanguage = 'en';
            this.currentRole = 'patient';
        }
    }
    
    async clearOldCaches() {
        if ('caches' in window) {
            const cacheNames = await caches.keys();
            const oldCaches = cacheNames.filter(name => name.startsWith('kerala-health-v') && name !== 'kerala-health-v' + Date.now());
            await Promise.all(oldCaches.map(name => caches.delete(name)));
        }
    }
    
    detectDevice() {
        this.isMobile = window.innerWidth <= 768;
        this.isTablet = window.innerWidth > 768 && window.innerWidth <= 1024;
        this.isDesktop = window.innerWidth > 1024;
        
        // Add device class to body
        document.body.classList.remove('mobile', 'tablet', 'desktop');
        if (this.isMobile) document.body.classList.add('mobile');
        else if (this.isTablet) document.body.classList.add('tablet');
        else document.body.classList.add('desktop');
    }
    
    setupResponsiveFeatures() {
        // Handle window resize
        window.addEventListener('resize', () => {
            this.detectDevice();
            this.handleResize();
        });
        
        // Setup sidebar overlay for mobile
        this.createSidebarOverlay();
        
        // Setup desktop sidebar
        if (this.isDesktop) {
            this.setupDesktopSidebar();
        }
    }
    
    createSidebarOverlay() {
        if (!document.getElementById('sidebar-overlay')) {
            const overlay = document.createElement('div');
            overlay.id = 'sidebar-overlay';
            overlay.className = 'sidebar-overlay';
            overlay.addEventListener('click', () => {
                this.closeSidebar();
            });
            document.body.appendChild(overlay);
        }
    }
    
    setupDesktopSidebar() {
        const sideNav = document.getElementById('side-nav');
        if (sideNav && this.isDesktop) {
            sideNav.classList.add('open');
        }
    }
    
    handleResize() {
        const sideNav = document.getElementById('side-nav');
        const overlay = document.getElementById('sidebar-overlay');
        
        if (this.isDesktop) {
            if (sideNav) sideNav.classList.add('open');
            if (overlay) overlay.classList.remove('active');
        } else {
            if (sideNav) sideNav.classList.remove('open');
            if (overlay) overlay.classList.remove('active');
        }
    }

    setupEventListeners() {
        // Mobile-specific setup
        this.setupDeviceSpecificEvents();
        
        // Enhanced menu toggle
        const menuBtn = document.getElementById('menu-btn');
        if (menuBtn) {
            menuBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.hapticFeedback('medium');
                this.addRippleEffect(menuBtn);
                this.toggleSidebar();
            });
        }

        // Enhanced language button
        const langBtn = document.getElementById('lang-btn');
        if (langBtn) {
            langBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.hapticFeedback('medium');
                this.addRippleEffect(langBtn);
                this.showModal('language-modal');
            });
        }

        // Role switcher
        document.getElementById('role-select')?.addEventListener('change', (e) => {
            this.switchRole(e.target.value);
        });

        // Enhanced navigation with feedback
        document.querySelectorAll('.nav-item, .nav-link').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                this.hapticFeedback();
                this.addRippleEffect(item);
                const view = item.dataset.view;
                if (view) {
                    this.showLoadingState(item);
                    setTimeout(() => {
                        this.showView(view);
                        this.removeLoadingState(item);
                        
                        // Force load health records if navigating to health records
                        if (view === 'health-records') {
                            console.log('Health Records nav clicked, forcing load...');
                            if (window.loadHealthRecords) {
                                window.loadHealthRecords();
                            }
                        }
                    }, 200);
                }
            });
        });

        // Enhanced language options
        document.querySelectorAll('.lang-option').forEach(option => {
            option.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.hapticFeedback('light');
                this.addRippleEffect(option);
                
                // Close modal first to prevent conflicts
                const modal = document.getElementById('language-modal');
                modal.classList.remove('active');
                modal.style.display = 'none';
                
                // Restore body scroll immediately
                document.body.style.overflow = '';
                document.body.style.position = '';
                document.body.style.height = '';
                
                // Set language after modal cleanup
                setTimeout(() => {
                    this.setLanguage(option.dataset.lang);
                    // Ensure scrolling is restored
                    this.restoreScrolling();
                }, 50);
            });
        });

        // Enhanced action buttons
        document.querySelectorAll('.action-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.hapticFeedback();
                this.addRippleEffect(btn);
                
                const view = btn.dataset.view;
                if (view) {
                    this.showLoadingState(btn);
                    setTimeout(() => {
                        this.showView(view);
                        this.removeLoadingState(btn);
                        
                        // Force load health records if this is the health records button
                        if (view === 'health-records') {
                            console.log('Health Records button clicked, forcing load...');
                            if (window.loadHealthRecords) {
                                window.loadHealthRecords();
                            }
                        }
                    }, 300);
                }
            });
        });

        // Enhanced close modals
        document.querySelectorAll('.close-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.hapticFeedback('light');
                const modal = e.target.closest('.modal');
                if (modal) {
                    this.closeModal(modal.id);
                    // Extra cleanup for language modal
                    if (modal.id === 'language-modal') {
                        setTimeout(() => {
                            document.body.style.overflow = '';
                            document.documentElement.style.overflow = '';
                            window.scrollTo(0, window.scrollY || 0);
                        }, 150);
                    }
                }
            });
        });
        
        // Close modal on backdrop click
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal')) {
                this.closeModal(e.target.id);
            }
        });
        
        // Enhanced modal state management
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                const activeModal = document.querySelector('.modal.active');
                if (activeModal) {
                    this.closeModal(activeModal.id);
                }
            }
        });

        // Online/offline status
        window.addEventListener('online', () => this.updateOnlineStatus(true));
        window.addEventListener('offline', () => this.updateOnlineStatus(false));
        
        // Prevent zoom on double tap
        let lastTouchEnd = 0;
        document.addEventListener('touchend', (e) => {
            const now = (new Date()).getTime();
            if (now - lastTouchEnd <= 300) {
                e.preventDefault();
            }
            lastTouchEnd = now;
        }, false);
    }
    
    setupDeviceSpecificEvents() {
        // Mobile-specific events
        if (this.isMobile) {
            this.setupMobileEvents();
        }
        
        // Desktop-specific events
        if (this.isDesktop) {
            this.setupDesktopEvents();
        }
        
        // Universal events
        this.setupUniversalEvents();
    }
    
    setupMobileEvents() {
        // Prevent pull-to-refresh on iOS
        document.body.addEventListener('touchstart', e => {
            if (e.touches.length === 1 && e.touches[0].clientY <= 40) {
                e.preventDefault();
            }
        }, { passive: false });
        
        // Handle device orientation
        window.addEventListener('orientationchange', () => {
            setTimeout(() => {
                this.detectDevice();
                window.scrollTo(0, 0);
            }, 100);
        });
        
        // Swipe gestures
        this.setupSwipeGestures();
        
        // Battery monitoring
        this.setupBatteryMonitoring();
    }
    
    setupDesktopEvents() {
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            this.handleKeyboardShortcuts(e);
        });
        
        // Mouse events for better UX
        this.setupMouseEvents();
    }
    
    setupUniversalEvents() {
        // Handle visibility change
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                this.handleAppHidden();
            } else {
                this.handleAppVisible();
            }
        });
    }
    
    setupSwipeGestures() {
        document.addEventListener('touchstart', e => {
            this.touchStartX = e.changedTouches[0].screenX;
        });
        
        document.addEventListener('touchend', e => {
            this.touchEndX = e.changedTouches[0].screenX;
            this.handleSwipeGesture();
        });
    }
    
    setupBatteryMonitoring() {
        if ('getBattery' in navigator) {
            navigator.getBattery().then(battery => {
                this.updateBatteryStatus(battery);
                battery.addEventListener('levelchange', () => {
                    this.updateBatteryStatus(battery);
                });
            });
        }
    }
    
    setupMouseEvents() {
        // Add hover effects for desktop
        document.querySelectorAll('.card, .action-btn, .vital-item').forEach(element => {
            element.addEventListener('mouseenter', () => {
                if (this.isDesktop) {
                    element.style.transform = 'translateY(-2px)';
                }
            });
            
            element.addEventListener('mouseleave', () => {
                if (this.isDesktop) {
                    element.style.transform = '';
                }
            });
        });
    }
    
    handleKeyboardShortcuts(e) {
        // Ctrl/Cmd + number keys for navigation
        if ((e.ctrlKey || e.metaKey) && e.key >= '1' && e.key <= '5') {
            e.preventDefault();
            const views = ['dashboard', 'health-records', 'appointments', 'medications', 'profile'];
            const index = parseInt(e.key) - 1;
            if (views[index]) {
                this.showView(views[index]);
            }
        }
        
        // Escape to close modals
        if (e.key === 'Escape') {
            const activeModal = document.querySelector('.modal.active');
            if (activeModal) {
                this.closeModal(activeModal.id);
            }
        }
    }
    
    handleSwipeGesture() {
        const swipeThreshold = 100;
        const diff = this.touchStartX - this.touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Swipe left - next view
                this.navigateToNextView();
            } else {
                // Swipe right - previous view
                this.navigateToPreviousView();
            }
        }
    }
    
    navigateToNextView() {
        const views = ['dashboard', 'health-records', 'appointments', 'medications', 'profile'];
        const currentIndex = views.indexOf(this.currentView);
        const nextIndex = (currentIndex + 1) % views.length;
        this.showView(views[nextIndex]);
        this.hapticFeedback('light');
    }
    
    navigateToPreviousView() {
        const views = ['dashboard', 'health-records', 'appointments', 'medications', 'profile'];
        const currentIndex = views.indexOf(this.currentView);
        const prevIndex = currentIndex === 0 ? views.length - 1 : currentIndex - 1;
        this.showView(views[prevIndex]);
        this.hapticFeedback('light');
    }
    
    handleAppHidden() {
        // App went to background
        console.log('App hidden');
    }
    
    handleAppVisible() {
        // App came to foreground
        this.updateOnlineStatus(navigator.onLine);
        console.log('App visible');
    }
    
    toggleSidebar() {
        const sideNav = document.getElementById('side-nav');
        const overlay = document.getElementById('sidebar-overlay');
        
        if (this.isMobile || this.isTablet) {
            if (sideNav.classList.contains('open')) {
                this.closeSidebar();
            } else {
                this.openSidebar();
            }
        }
    }
    
    openSidebar() {
        const sideNav = document.getElementById('side-nav');
        const overlay = document.getElementById('sidebar-overlay');
        
        if (sideNav) sideNav.classList.add('open');
        if (overlay && (this.isMobile || this.isTablet)) {
            overlay.classList.add('active');
        }
    }
    
    closeSidebar() {
        const sideNav = document.getElementById('side-nav');
        const overlay = document.getElementById('sidebar-overlay');
        
        if (sideNav && !this.isDesktop) {
            sideNav.classList.remove('open');
        }
        if (overlay) {
            overlay.classList.remove('active');
        }
    }

    setupPWA() {
        // Service worker registration with update check
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.register('/sw.js')
                .then(registration => {
                    console.log('SW registered:', registration);
                    
                    // Check for updates
                    registration.addEventListener('updatefound', () => {
                        const newWorker = registration.installing;
                        newWorker.addEventListener('statechange', () => {
                            if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                                // New version available, force refresh
                                window.location.reload();
                            }
                        });
                    });
                    
                    // Force update check
                    registration.update();
                })
                .catch(error => console.log('SW registration failed:', error));
        }

        // Install prompt
        let deferredPrompt;
        window.addEventListener('beforeinstallprompt', (e) => {
            e.preventDefault();
            deferredPrompt = e;
            this.showInstallPrompt();
        });

        // Install button
        document.getElementById('install-btn')?.addEventListener('click', async () => {
            if (deferredPrompt) {
                deferredPrompt.prompt();
                const { outcome } = await deferredPrompt.userChoice;
                console.log('Install outcome:', outcome);
                deferredPrompt = null;
                this.hideInstallPrompt();
            }
        });
    }

    setupI18n() {
        this.translations = {
            en: {
                dir: 'ltr',
                app_title: 'Kerala Health',
                dashboard: 'Dashboard',
                health_records: 'Health Records',
                appointments: 'Appointments',
                medications: 'Medications',
                profile: 'Profile',
                emergency: 'Emergency',
                find_hospitals: 'Find Hospitals',
                write_prescription: 'Write Prescription',
                view_patient_records: 'View Patient Records',
                patient: 'Patient',
                doctor: 'Healthcare Provider',
                admin: 'Administrator',
                migrant_healthcare_system: 'Migrant Healthcare System',
                install_app: 'Install Kerala Health',
                quick_access: 'Get quick access to your healthcare',
                later: 'Later',
                install: 'Install',
                record_vital_signs: 'Record Vital Signs',
                vital_signs_history: 'Vital Signs History',
                height: 'Height',
                oxygen_saturation: 'Oxygen Saturation',
                recorded_by: 'Recorded By',
                notes: 'Notes',
                save_vitals: 'Save Vital Signs',
                view_history: 'View History',
                book_appointment: 'Book Appointment',
                view_records: 'View Records',
                track_medications: 'Track Medications',
                vital_signs: 'Vital Signs',
                blood_pressure: 'Blood Pressure',
                heart_rate: 'Heart Rate',
                temperature: 'Temperature',
                weight: 'Weight',
                online: 'Online',
                offline: 'Offline',
                syncing: 'Syncing',
                login: 'Login',
                register: 'Register',
                select_language: 'Select Language',
                syncQueue: 'Sync Queue',
                pendingUploads: 'Pending Uploads',
                pendingDownloads: 'Pending Downloads',
                dataConflict: 'Data Conflict',
                conflictMessage: 'Data conflict detected. Choose which version to keep:',
                localVersion: 'Local Version',
                serverVersion: 'Server Version',
                keepLocal: 'Keep Local',
                keepServer: 'Keep Server',
                storageManagement: 'Storage Management',
                totalUsed: 'Total Used',
                patientData: 'Patient Data',
                cachedFiles: 'Cached Files',
                clearCache: 'Clear Cache',
                clearAllData: 'Clear All Data',
                storage: 'Storage',
                recent_activity: 'Recent Activity',
                upcoming_appointments: 'Upcoming Appointments',
                no_recent_activity: 'No recent activity',
                no_upcoming_appointments: 'No upcoming appointments',
                no_health_records: 'No health records found',
                no_appointments_scheduled: 'No appointments scheduled',
                no_medications_prescribed: 'No medications prescribed',
                personal_information: 'Personal Information',
                verification_status: 'Verification Status',
                aadhar_verified: 'Aadhar Verified',
                abha_linked: 'ABHA Linked',
                edit_profile: 'Edit Profile',
                show_health_card: 'Show Health Card',
                your_health_card: 'Your Health Card',
                digital_health_card: 'Digital Health Card',
                download_card: 'Download Card',
                close: 'Close',
                cancel: 'Cancel',
                next: 'Next',
                back: 'Back',
                complete_registration: 'Complete Registration',
                full_name: 'Full Name',
                phone_number: 'Phone Number',
                email_optional: 'Email (Optional)',
                password: 'Password',
                aadhar_verification: 'Aadhar Card Verification',
                scan_aadhar: 'Scan your Aadhar card to verify your identity',
                position_aadhar: 'Position Aadhar card within the frame',
                scan_aadhar_card: 'Scan Aadhar Card',
                upload_photo: 'Upload Photo',
                skip_verification: 'Skip Verification',
                abha_integration: 'ABHA ID Integration',
                link_abha: 'Link your Ayushman Bharat Health Account',
                generate_abha: 'Generate New ABHA ID',
                aadhar_detected: 'Aadhar Card Detected',
                name: 'Name',
                aadhar_no: 'Aadhar No',
                phone: 'Phone',
                abha_id: 'ABHA ID',
                language: 'Language',
                patient_name: 'Patient Name',
                emergency_call: 'Emergency Call',
                call_kerala_emergency: 'Call Kerala Emergency Services?',
                location_shared: 'Your location will be shared automatically',
                call_108: 'Call 108',
                connection_restored: 'Connection restored',
                working_offline: 'Working offline',
                data_synchronized: 'Data synchronized',
                sync_failed: 'Sync failed',
                cache_cleared: 'Cache cleared',
                all_data_cleared: 'All data cleared',
                conflict_resolved: 'Conflict resolved',
                version_kept: 'version kept',
                no_pending_uploads: 'No pending uploads',
                no_pending_downloads: 'No pending downloads',
                clear_all_data_confirm: 'Are you sure you want to clear all data? This cannot be undone.',
                medicine_taken: 'Medicine Taken',
                bp_recorded: 'BP Recorded',
                hours_ago: 'hours ago',
                this_morning: 'This morning',
                normal_range: 'Normal Range',
                on_schedule: 'On Schedule',
                general_checkup: 'General Checkup',
                general_physician: 'General Physician',
                reschedule: 'Reschedule',
                appointment_details: 'Appointment Details',
                medication_details: 'Medication Details',
                vital_signs_details: 'Vital Signs Details',
                last_updated: 'Last updated',
                today: 'Today',
                aadhar_detected: 'Aadhar Card Detected',
                aadhar_no: 'Aadhar No',
                no_account: 'Don\'t have an account?',
                have_account: 'Already have an account?',
                search_city: 'Search by city (e.g., Mumbai, Delhi)',
                search: 'Search',
                view_on_map: 'View All on Map',
                save_prescription: 'Save Prescription',
                scan_patient_aadhaar: 'Scan or enter patient\'s Aadhaar card to view their health records',
                patient_aadhaar: 'Patient Aadhaar Number',
                close: 'Close',
                my_health_records: 'My Health Records',
                my_prescriptions: 'My Prescriptions',
                scan_patient_aadhaar_btn: 'Scan Patient Aadhaar',
                patient_name: 'Patient Name',
                patient_aadhaar: 'Patient Aadhaar Number',
                diagnosis: 'Diagnosis',
                instructions: 'Instructions',
                followup_date: 'Follow-up Date',
                medications: 'Medications',
                save_prescription: 'Save Prescription'
            },
            ml: {
                dir: 'ltr',
                app_title: 'കേരള ആരോഗ്യം',
                dashboard: 'ഡാഷ്ബോർഡ്',
                health_records: 'ആരോഗ്യ രേഖകൾ',
                appointments: 'അപ്പോയിന്റ്മെന്റുകൾ',
                medications: 'മരുന്നുകൾ',
                profile: 'പ്രൊഫൈൽ',
                emergency: 'അടിയന്തിരം',
                find_hospitals: 'ആശുപത്രികൾ കണ്ടെത്തുക',
                write_prescription: 'കുറിപ്പടി എഴുതുക',
                view_patient_records: 'രോഗിയുടെ രേഖകൾ കാണുക',
                patient: 'രോഗി',
                doctor: 'ആരോഗ്യ പ്രവർത്തകൻ',
                admin: 'അഡ്മിനിസ്ട്രേറ്റർ',
                migrant_healthcare_system: 'കുടിയേറ്റ ആരോഗ്യ സംവിധാനം',
                install_app: 'കേരള ആരോഗ്യം ഇൻസ്റ്റാൾ ചെയ്യുക',
                quick_access: 'നിങ്ങളുടെ ആരോഗ്യസേവനത്തിലേക്ക് വേഗത്തിൽ പ്രവേശനം',
                later: 'പിന്നീട്',
                install: 'ഇൻസ്റ്റാൾ ചെയ്യുക',
                record_vital_signs: 'പ്രധാന ലക്ഷണങ്ങൾ രേഖപ്പെടുത്തുക',
                vital_signs_history: 'പ്രധാന ലക്ഷണങ്ങളുടെ ചരിത്രം',
                height: 'ഉയരം',
                oxygen_saturation: 'ഓക്സിജൻ സാച്ചുറേഷൻ',
                recorded_by: 'രേഖപ്പെടുത്തിയത്',
                notes: 'കുറിപ്പുകൾ',
                save_vitals: 'പ്രധാന ലക്ഷണങ്ങൾ സേവ് ചെയ്യുക',
                view_history: 'ചരിത്രം കാണുക',
                book_appointment: 'അപ്പോയിന്റ്മെന്റ് ബുക്ക് ചെയ്യുക',
                view_records: 'രേഖകൾ കാണുക',
                track_medications: 'മരുന്നുകൾ ട്രാക്ക് ചെയ്യുക',
                vital_signs: 'പ്രധാന ലക്ഷണങ്ങൾ',
                blood_pressure: 'രക്തസമ്മർദ്ദം',
                heart_rate: 'ഹൃദയമിടിപ്പ്',
                temperature: 'താപനില',
                weight: 'ഭാരം',
                online: 'ഓൺലൈൻ',
                offline: 'ഓഫ്ലൈൻ',
                syncing: 'സിങ്ക് ചെയ്യുന്നു',
                login: 'ലോഗിൻ',
                register: 'രജിസ്റ്റർ',
                select_language: 'ഭാഷ തിരഞ്ഞെടുക്കുക',
                syncQueue: 'സിങ്ക് ക്യൂ',
                pendingUploads: 'അപ്‌ലോഡ് ചെയ്യാനുള്ളവ',
                pendingDownloads: 'ഡൗൺലോഡ് ചെയ്യാനുള്ളവ',
                dataConflict: 'ഡാറ്റ വൈരുദ്ധ്യം',
                storageManagement: 'സ്റ്റോറേജ് മാനേജ്മെന്റ്',
                storage: 'സ്റ്റോറേജ്',
                recent_activity: 'സമീപകാല പ്രവർത്തനം',
                upcoming_appointments: 'വരാനിരിക്കുന്ന അപ്പോയിന്റ്മെന്റുകൾ',
                no_recent_activity: 'സമീപകാല പ്രവർത്തനമില്ല',
                no_upcoming_appointments: 'വരാനിരിക്കുന്ന അപ്പോയിന്റ്മെന്റുകളില്ല',
                no_health_records: 'ആരോഗ്യ രേഖകൾ കണ്ടെത്തിയില്ല',
                no_appointments_scheduled: 'അപ്പോയിന്റ്മെന്റുകൾ ഷെഡ്യൂൾ ചെയ്തിട്ടില്ല',
                no_medications_prescribed: 'മരുന്നുകൾ നിർദ്ദേശിച്ചിട്ടില്ല',
                personal_information: 'വ്യക്തിഗത വിവരങ്ങൾ',
                verification_status: 'സ്ഥിരീകരണ നില',
                aadhar_verified: 'ആധാർ സ്ഥിരീകരിച്ചു',
                abha_linked: 'ABHA ലിങ്ക് ചെയ്തു',
                edit_profile: 'പ്രൊഫൈൽ എഡിറ്റ് ചെയ്യുക',
                show_health_card: 'ആരോഗ്യ കാർഡ് കാണിക്കുക',
                your_health_card: 'നിങ്ങളുടെ ആരോഗ്യ കാർഡ്',
                digital_health_card: 'ഡിജിറ്റൽ ആരോഗ്യ കാർഡ്',
                download_card: 'കാർഡ് ഡൗൺലോഡ് ചെയ്യുക',
                close: 'അടയ്ക്കുക',
                cancel: 'റദ്ദാക്കുക',
                next: 'അടുത്തത്',
                back: 'തിരികെ',
                complete_registration: 'രജിസ്ട്രേഷൻ പൂർത്തിയാക്കുക',
                full_name: 'പൂർണ്ണ നാമം',
                phone_number: 'ഫോൺ നമ്പർ',
                email_optional: 'ഇമെയിൽ (ഓപ്ഷണൽ)',
                password: 'പാസ്വേഡ്',
                aadhar_verification: 'ആധാർ കാർഡ് സ്ഥിരീകരണം',
                scan_aadhar: 'നിങ്ങളുടെ ഐഡന്റിറ്റി സ്ഥിരീകരിക്കാൻ ആധാർ കാർഡ് സ്കാൻ ചെയ്യുക',
                position_aadhar: 'ഫ്രെയിമിനുള്ളിൽ ആധാർ കാർഡ് സ്ഥാപിക്കുക',
                scan_aadhar_card: 'ആധാർ കാർഡ് സ്കാൻ ചെയ്യുക',
                upload_photo: 'ഫോട്ടോ അപ്ലോഡ് ചെയ്യുക',
                skip_verification: 'സ്ഥിരീകരണം ഒഴിവാക്കുക',
                abha_integration: 'ABHA ID ഇന്റഗ്രേഷൻ',
                link_abha: 'നിങ്ങളുടെ ആയുഷ്മാൻ ഭാരത് ആരോഗ്യ അക്കൗണ്ട് ലിങ്ക് ചെയ്യുക',
                generate_abha: 'പുതിയ ABHA ID ജനറേറ്റ് ചെയ്യുക',
                aadhar_detected: 'ആധാർ കാർഡ് കണ്ടെത്തി',
                name: 'പേര്',
                aadhar_no: 'ആധാർ നമ്പർ',
                phone: 'ഫോൺ',
                abha_id: 'ABHA ID',
                language: 'ഭാഷ',
                patient_name: 'രോഗിയുടെ പേര്',
                emergency_call: 'അടിയന്തിര കോൾ',
                call_kerala_emergency: 'കേരള അടിയന്തിര സേവനങ്ങളെ വിളിക്കണോ?',
                location_shared: 'നിങ്ങളുടെ ലൊക്കേഷൻ സ്വയമേവ പങ്കിടും',
                call_108: '108 വിളിക്കുക',
                connection_restored: 'കണക്ഷൻ പുനഃസ്ഥാപിച്ചു',
                working_offline: 'ഓഫ്ലൈനിൽ പ്രവർത്തിക്കുന്നു',
                data_synchronized: 'ഡാറ്റ സിങ്ക്രൊണൈസ് ചെയ്തു',
                sync_failed: 'സിങ്ക് പരാജയപ്പെട്ടു',
                cache_cleared: 'കാഷെ മായ്ച്ചു',
                all_data_cleared: 'എല്ലാ ഡാറ്റയും മായ്ച്ചു',
                conflict_resolved: 'വൈരുദ്ധ്യം പരിഹരിച്ചു',
                version_kept: 'പതിപ്പ് സൂക്ഷിച്ചു',
                no_pending_uploads: 'അപ്ലോഡ് ചെയ്യാൻ ബാക്കിയില്ല',
                no_pending_downloads: 'ഡൗൺലോഡ് ചെയ്യാൻ ബാക്കിയില്ല',
                clear_all_data_confirm: 'എല്ലാ ഡാറ്റയും മായ്ക്കണമെന്ന് ഉറപ്പാണോ? ഇത് പഴയപടിയാക്കാൻ കഴിയില്ല.',
                medicine_taken: 'മരുന്ന് കഴിച്ചു',
                bp_recorded: 'BP രേഖപ്പെടുത്തി',
                hours_ago: 'മണിക്കൂർ മുമ്പ്',
                this_morning: 'ഇന്ന് രാവിലെ',
                normal_range: 'സാധാരണ പരിധി',
                on_schedule: 'ഷെഡ്യൂളിൽ',
                general_checkup: 'പൊതു പരിശോധന',
                general_physician: 'പൊതു വൈദ്യൻ',
                reschedule: 'പുനർനിശ്ചയിക്കുക',
                appointment_details: 'അപ്പോയിന്റ്മെന്റ് വിശദാംശങ്ങൾ',
                medication_details: 'മരുന്ന് വിശദാംശങ്ങൾ',
                vital_signs_details: 'പ്രധാന ലക്ഷണങ്ങളുടെ വിശദാംശങ്ങൾ',
                last_updated: 'അവസാനം അപ്ഡേറ്റ് ചെയ്തത്',
                today: 'ഇന്ന്',
                aadhar_detected: 'ആധാർ കാർഡ് കണ്ടെത്തി',
                aadhar_no: 'ആധാർ നമ്ബർ',
                no_account: 'അക്കൗണ്ട് ഇല്ലേ?',
                have_account: 'ഇതിനകം അക്കൗണ്ട് ഉണ്ടോ?',
                search_city: 'നഗരം അനുസരിച്ച് അന്വേഷിക്കുക',
                search: 'അന്വേഷിക്കുക',
                view_on_map: 'മാപ്പിൽ എല്ലാം കാണുക',
                save_prescription: 'കുറിപ്പടി സേവ് ചെയ്യുക',
                scan_patient_aadhaar: 'രോഗിയുടെ ആരോഗ്യ രേഖകൾ കാണാൻ ആധാർ കാർഡ് സ്കാൻ ചെയ്യുക',
                patient_aadhaar: 'രോഗിയുടെ ആധാർ നമ്ബർ',
                close: 'അടയ്ക്കുക',
                my_health_records: 'എന്റെ ആരോഗ്യ രേഖകൾ',
                my_prescriptions: 'എന്റെ കുറിപ്പടികൾ',
                scan_patient_aadhaar_btn: 'രോഗിയുടെ ആധാർ സ്കാൻ ചെയ്യുക',
                patient_name: 'രോഗിയുടെ പേര്',
                patient_aadhaar: 'രോഗിയുടെ ആധാർ നമ്പർ',
                diagnosis: 'രോഗനിര്ണയം',
                instructions: 'നിർദ്ദേശങ്ങൾ',
                followup_date: 'ഫോളോ-അപ് തീയതി',
                medications: 'മരുന്നുകൾ',
                save_prescription: 'കുറിപ്പടി സേവ് ചെയ്യുക'
            },
            hi: {
                dir: 'ltr',
                app_title: 'केरल स्वास्थ्य',
                dashboard: 'डैशबोर्ड',
                health_records: 'स्वास्थ्य रिकॉर्ड',
                appointments: 'अपॉइंटमेंट',
                medications: 'दवाएं',
                profile: 'प्रोफाइल',
                emergency: 'आपातकाल',
                find_hospitals: 'अस्पताल खोजें',
                write_prescription: 'नुस्खा लिखें',
                view_patient_records: 'मरीज़ के रिकॉर्ड देखें',
                patient: 'मरीज़',
                doctor: 'स्वास्थ्य कर्मचारी',
                admin: 'प्रशासक',
                migrant_healthcare_system: 'प्रवासी स्वास्थ्य प्रणाली',
                install_app: 'केरल स्वास्थ्य इंस्टॉल करें',
                quick_access: 'अपनी स्वास्थ्य सेवा तक त्वरित पहुंच',
                later: 'बाद में',
                install: 'इंस्टॉल करें',
                record_vital_signs: 'महत्वपूर्ण संकेत रिकॉर्ड करें',
                vital_signs_history: 'महत्वपूर्ण संकेत इतिहास',
                height: 'ऊंचाई',
                oxygen_saturation: 'ऑक्सीजन संतृप्ति',
                recorded_by: 'द्वारा रिकॉर्ड किया गया',
                notes: 'नोट्स',
                save_vitals: 'महत्वपूर्ण संकेत सहेजें',
                view_history: 'इतिहास देखें',
                book_appointment: 'अपॉइंटमेंट बुक करें',
                view_records: 'रिकॉर्ड देखें',
                track_medications: 'दवाओं को ट्रैक करें',
                vital_signs: 'महत्वपूर्ण संकेत',
                blood_pressure: 'रक्तचाप',
                heart_rate: 'हृदय गति',
                temperature: 'तापमान',
                weight: 'वजन',
                online: 'ऑनलाइन',
                offline: 'ऑफलाइन',
                syncing: 'सिंक हो रहा है',
                login: 'लॉगिन',
                register: 'रजिस्टर',
                select_language: 'भाषा चुनें',
                syncQueue: 'सिंक क्यू',
                pendingUploads: 'अपलोड होने वाले',
                pendingDownloads: 'डाउनलोड होने वाले',
                dataConflict: 'डेटा संघर्ष',
                storageManagement: 'स्टोरेज प्रबंधन',
                storage: 'स्टोरेज',
                recent_activity: 'हाल की गतिविधि',
                upcoming_appointments: 'आगामी अपॉइंटमेंट',
                no_recent_activity: 'कोई हाल की गतिविधि नहीं',
                no_upcoming_appointments: 'कोई आगामी अपॉइंटमेंट नहीं',
                no_health_records: 'कोई स्वास्थ्य रिकॉर्ड नहीं मिला',
                no_appointments_scheduled: 'कोई अपॉइंटमेंट निर्धारित नहीं',
                no_medications_prescribed: 'कोई दवा निर्धारित नहीं',
                personal_information: 'व्यक्तिगत जानकारी',
                verification_status: 'सत्यापन स्थिति',
                aadhar_verified: 'आधार सत्यापित',
                abha_linked: 'ABHA जुड़ा हुआ',
                edit_profile: 'प्रोफाइल संपादित करें',
                show_health_card: 'स्वास्थ्य कार्ड दिखाएं',
                your_health_card: 'आपका स्वास्थ्य कार्ड',
                digital_health_card: 'डिजिटल स्वास्थ्य कार्ड',
                download_card: 'कार्ड डाउनलोड करें',
                close: 'बंद करें',
                cancel: 'रद्द करें',
                next: 'अगला',
                back: 'वापस',
                complete_registration: 'पंजीकरण पूरा करें',
                full_name: 'पूरा नाम',
                phone_number: 'फोन नंबर',
                email_optional: 'ईमेल (वैकल्पिक)',
                password: 'पासवर्ड',
                aadhar_verification: 'आधार कार्ड सत्यापन',
                scan_aadhar: 'अपनी पहचान सत्यापित करने के लिए आधार कार्ड स्कैन करें',
                position_aadhar: 'फ्रेम के भीतर आधार कार्ड रखें',
                scan_aadhar_card: 'आधार कार्ड स्कैन करें',
                upload_photo: 'फोटो अपलोड करें',
                skip_verification: 'सत्यापन छोड़ें',
                abha_integration: 'ABHA ID एकीकरण',
                link_abha: 'अपना आयुष्मान भारत स्वास्थ्य खाता लिंक करें',
                generate_abha: 'नई ABHA ID जेनरेट करें',
                aadhar_detected: 'आधार कार्ड का पता चला',
                name: 'नाम',
                aadhar_no: 'आधार नंबर',
                phone: 'फोन',
                abha_id: 'ABHA ID',
                language: 'भाषा',
                patient_name: 'मरीज का नाम',
                emergency_call: 'आपातकालीन कॉल',
                call_kerala_emergency: 'केरल आपातकालीन सेवाओं को कॉल करें?',
                location_shared: 'आपका स्थान स्वचालित रूप से साझा किया जाएगा',
                call_108: '108 पर कॉल करें',
                connection_restored: 'कनेक्शन बहाल',
                working_offline: 'ऑफलाइन काम कर रहा है',
                data_synchronized: 'डेटा सिंक्रोनाइज़ किया गया',
                sync_failed: 'सिंक असफल',
                cache_cleared: 'कैश साफ किया गया',
                all_data_cleared: 'सभी डेटा साफ किया गया',
                conflict_resolved: 'संघर्ष हल हो गया',
                version_kept: 'संस्करण रखा गया',
                no_pending_uploads: 'कोई लंबित अपलोड नहीं',
                no_pending_downloads: 'कोई लंबित डाउनलोड नहीं',
                clear_all_data_confirm: 'क्या आप सभी डेटा साफ करना चाहते हैं? इसे पूर्ववत नहीं किया जा सकता।',
                medicine_taken: 'दवा ली गई',
                bp_recorded: 'BP रिकॉर्ड किया गया',
                hours_ago: 'घंटे पहले',
                this_morning: 'आज सुबह',
                normal_range: 'सामान्य सीमा',
                on_schedule: 'समय पर',
                general_checkup: 'सामान्य जांच',
                general_physician: 'सामान्य चिकित्सक',
                reschedule: 'पुनर्निर्धारित करें',
                appointment_details: 'अपॉइंटमेंट विवरण',
                medication_details: 'दवा विवरण',
                vital_signs_details: 'महत्वपूर्ण संकेत विवरण',
                last_updated: 'अंतिम अपडेट',
                today: 'आज',
                aadhar_detected: 'आधार कार्ड मिल गया',
                aadhar_no: 'आधार नंबर',
                no_account: 'कोई खाता नहीं है?',
                have_account: 'पहले से खाता है?',
                search_city: 'शहर के नाम से खोजें',
                search: 'खोजें',
                view_on_map: 'मैप पर सभी देखें',
                save_prescription: 'नुस्खा सहेजें',
                scan_patient_aadhaar: 'मरीज़ के स्वास्थ्य रिकॉर्ड देखने के लिए आधार कार्ड स्कैन करें',
                patient_aadhaar: 'मरीज़ का आधार नंबर',
                close: 'बंद करें',
                my_health_records: 'मेरे स्वास्थ्य रिकॉर्ड',
                my_prescriptions: 'मेरे नुस्खे',
                scan_patient_aadhaar_btn: 'मरीज़ का आधार स्कैन करें',
                patient_name: 'मरीज़ का नाम',
                patient_aadhaar: 'मरीज़ का आधार नंबर',
                diagnosis: 'रोग निदान',
                instructions: 'निर्देश',
                followup_date: 'फॉलो-अप तारीख',
                medications: 'दवाएं',
                save_prescription: 'नुस्खा सहेजें'
            },
            bn: {
                dir: 'ltr',
                app_title: 'কেরালা স্বাস্থ্য',
                dashboard: 'ড্যাশবোর্ড',
                health_records: 'স্বাস্থ্য রেকর্ড',
                appointments: 'অ্যাপয়েন্টমেন্ট',
                medications: 'ওষুধ',
                profile: 'প্রোফাইল',
                emergency: 'জরুরি',
                find_hospitals: 'হাসপাতাল খুঁজুন',
                write_prescription: 'প্রেসক্রিপশন লিখুন',
                view_patient_records: 'রোগীর রেকর্ড দেখুন',
                patient: 'রোগী',
                doctor: 'স্বাস্থ্যকর্মী',
                admin: 'প্রশাসক',
                migrant_healthcare_system: 'অভিবাসী স্বাস্থ্য ব্যবস্থা',
                install_app: 'কেরালা স্বাস্থ্য ইনস্টল করুন',
                quick_access: 'আপনার স্বাস্থ্যসেবায় দ্রুত প্রবেশ',
                later: 'পরে',
                install: 'ইনস্টল করুন',
                record_vital_signs: 'গুরুত্বপূর্ণ লক্ষণ রেকর্ড করুন',
                vital_signs_history: 'গুরুত্বপূর্ণ লক্ষণের ইতিহাস',
                height: 'উচ্চতা',
                oxygen_saturation: 'অক্সিজেন স্যাচুরেশন',
                recorded_by: 'রেকর্ড করেছেন',
                notes: 'নোট',
                save_vitals: 'গুরুত্বপূর্ণ লক্ষণ সংরক্ষণ করুন',
                view_history: 'ইতিহাস দেখুন',
                book_appointment: 'অ্যাপয়েন্টমেন্ট বুক করুন',
                view_records: 'রেকর্ড দেখুন',
                track_medications: 'ওষুধ ট্র্যাক করুন',
                vital_signs: 'গুরুত্বপূর্ণ লক্ষণ',
                blood_pressure: 'রক্তচাপ',
                heart_rate: 'হৃদস্পন্দন',
                temperature: 'তাপমাত্রা',
                weight: 'ওজন',
                online: 'অনলাইন',
                offline: 'অফলাইন',
                syncing: 'সিঙ্ক হচ্ছে',
                login: 'লগইন',
                register: 'নিবন্ধন',
                select_language: 'ভাষা নির্বাচন করুন',
                syncQueue: 'সিঙ্ক সারি',
                pendingUploads: 'আপলোডের অপেক্ষায়',
                pendingDownloads: 'ডাউনলোডের অপেক্ষায়',
                dataConflict: 'ডেটা দ্বন্দ্ব',
                storageManagement: 'স্টোরেজ ব্যবস্থাপনা',
                storage: 'স্টোরেজ',
                recent_activity: 'সাম্প্রতিক কার্যকলাপ',
                upcoming_appointments: 'আসন্ন অ্যাপয়েন্টমেন্ট',
                no_recent_activity: 'কোন সাম্প্রতিক কার্যকলাপ নেই',
                no_upcoming_appointments: 'কোন আসন্ন অ্যাপয়েন্টমেন্ট নেই',
                no_health_records: 'কোন স্বাস্থ্য রেকর্ড পাওয়া যায়নি',
                no_appointments_scheduled: 'কোন অ্যাপয়েন্টমেন্ট নির্ধারিত নেই',
                no_medications_prescribed: 'কোন ওষুধ নির্ধারিত নেই',
                personal_information: 'ব্যক্তিগত তথ্য',
                verification_status: 'যাচাইকরণ অবস্থা',
                aadhar_verified: 'আধার যাচাইকৃত',
                abha_linked: 'ABHA সংযুক্ত',
                edit_profile: 'প্রোফাইল সম্পাদনা করুন',
                show_health_card: 'স্বাস্থ্য কার্ড দেখান',
                your_health_card: 'আপনার স্বাস্থ্য কার্ড',
                digital_health_card: 'ডিজিটাল স্বাস্থ্য কার্ড',
                download_card: 'কার্ড ডাউনলোড করুন',
                close: 'বন্ধ করুন',
                cancel: 'বাতিল করুন',
                next: 'পরবর্তী',
                back: 'পিছনে',
                complete_registration: 'নিবন্ধন সম্পূর্ণ করুন',
                full_name: 'পূর্ণ নাম',
                phone_number: 'ফোন নম্বর',
                email_optional: 'ইমেইল (ঐচ্ছিক)',
                password: 'পাসওয়ার্ড',
                aadhar_verification: 'আধার কার্ড যাচাইকরণ',
                scan_aadhar: 'আপনার পরিচয় যাচাই করতে আধার কার্ড স্ক্যান করুন',
                position_aadhar: 'ফ্রেমের মধ্যে আধার কার্ড রাখুন',
                scan_aadhar_card: 'আধার কার্ড স্ক্যান করুন',
                upload_photo: 'ছবি আপলোড করুন',
                skip_verification: 'যাচাইকরণ এড়িয়ে যান',
                abha_integration: 'ABHA ID একীকরণ',
                link_abha: 'আপনার আয়ুষ্মান ভারত স্বাস্থ্য অ্যাকাউন্ট লিংক করুন',
                generate_abha: 'নতুন ABHA ID তৈরি করুন',
                aadhar_detected: 'আধার কার্ড সনাক্ত করা হয়েছে',
                name: 'নাম',
                aadhar_no: 'আধার নম্বর',
                phone: 'ফোন',
                abha_id: 'ABHA ID',
                language: 'ভাষা',
                patient_name: 'রোগীর নাম',
                emergency_call: 'জরুরি কল',
                call_kerala_emergency: 'কেরালা জরুরি সেবায় কল করবেন?',
                location_shared: 'আপনার অবস্থান স্বয়ংক্রিয়ভাবে শেয়ার হবে',
                call_108: '১০৮ এ কল করুন',
                connection_restored: 'সংযোগ পুনরুদ্ধার',
                working_offline: 'অফলাইনে কাজ করছে',
                data_synchronized: 'ডেটা সিংক্রোনাইজ করা হয়েছে',
                sync_failed: 'সিংক ব্যর্থ',
                cache_cleared: 'ক্যাশ পরিষ্কার করা হয়েছে',
                all_data_cleared: 'সমস্ত ডেটা পরিষ্কার করা হয়েছে',
                conflict_resolved: 'দ্বন্দ্ব সমাধান হয়েছে',
                version_kept: 'সংস্করণ রাখা হয়েছে',
                no_pending_uploads: 'কোন মুলতুবি আপলোড নেই',
                no_pending_downloads: 'কোন মুলতুবি ডাউনলোড নেই',
                clear_all_data_confirm: 'আপনি কি সমস্ত ডেটা পরিষ্কার করতে চান? এটি পূর্বাবস্থায় ফেরানো যাবে না।',
                medicine_taken: 'ওষুধ নেওয়া হয়েছে',
                bp_recorded: 'BP রেকর্ড করা হয়েছে',
                hours_ago: 'ঘন্টা আগে',
                this_morning: 'আজ সকালে',
                normal_range: 'স্বাভাবিক পরিসর',
                on_schedule: 'সময়মতো',
                general_checkup: 'সাধারণ পরীক্ষা',
                general_physician: 'সাধারণ চিকিৎসক',
                reschedule: 'পুনর্নির্ধারণ',
                appointment_details: 'অ্যাপয়েন্টমেন্ট বিবরণ',
                medication_details: 'ওষুধের বিবরণ',
                vital_signs_details: 'গুরুত্বপূর্ণ লক্ষণের বিবরণ',
                last_updated: 'সর্বশেষ আপডেট',
                today: 'আজ',
                aadhar_detected: 'আধার কার্ড সনাক্ত করা হয়েছে',
                aadhar_no: 'আধার নম্বর',
                no_account: 'কোন অ্যাকাউন্ট নেই?',
                have_account: 'ইতিমধ্যে একটি অ্যাকাউন্ট আছে?',
                search_city: 'শহর দ্বারা অনুসন্ধান',
                search: 'অনুসন্ধান',
                view_on_map: 'মানচিত্রে সব দেখুন',
                save_prescription: 'প্রেসক্রিপশন সংরক্ষণ করুন',
                scan_patient_aadhaar: 'রোগীর স্বাস্থ্য রেকর্ড দেখতে আধার কার্ড স্ক্যান করুন',
                patient_aadhaar: 'রোগীর আধার নম্বর',
                close: 'বন্ধ করুন',
                my_health_records: 'আমার স্বাস্থ্য রেকর্ড',
                my_prescriptions: 'আমার প্রেসক্রিপশন',
                scan_patient_aadhaar_btn: 'রোগীর আধার স্ক্যান করুন',
                patient_name: 'রোগীর নাম',
                patient_aadhaar: 'রোগীর আধার নম্বর',
                diagnosis: 'রোগ নির্ণয়',
                instructions: 'নির্দেশনা',
                followup_date: 'ফলো-আপ তারিখ',
                medications: 'ওষুধ',
                save_prescription: 'প্রেসক্রিপশন সংরক্ষণ করুন'
            },
            as: {
                dir: 'ltr',
                app_title: 'কেৰালা স্বাস্থ্য',
                dashboard: 'ডেছবৰ্ড',
                health_records: 'স্বাস্থ্য ৰেকৰ্ড',
                appointments: 'এপইণ্টমেণ্ট',
                medications: 'ঔষধ',
                profile: 'প্ৰফাইল',
                emergency: 'জৰুৰীকালীন',
                login: 'লগইন',
                register: 'পঞ্জীয়ন',
                select_language: 'ভাষা বাছনি কৰক',
                find_hospitals: 'চিকিৎসালয় বিচাৰক',
                write_prescription: 'প্ৰেছক্ৰিপছন লিখক',
                view_patient_records: 'ৰোগীৰ ৰেকৰ্ড চাওক',
                patient: 'ৰোগী',
                doctor: 'স্বাস্থ্যকৰ্মী',
                admin: 'প্ৰশাসক'
            },
            or: {
                dir: 'ltr',
                app_title: 'କେରଳ ସ୍ୱାସ୍ଥ୍ୟ',
                dashboard: 'ଡ୍ୟାସବୋର୍ଡ',
                health_records: 'ସ୍ୱାସ୍ଥ୍ୟ ରେକର୍ଡ',
                appointments: 'ଆପଏଣ୍ଟମେଣ୍ଟ',
                medications: 'ଔଷଧ',
                profile: 'ପ୍ରୋଫାଇଲ',
                emergency: 'ଜରୁରୀକାଳୀନ',
                login: 'ଲଗଇନ',
                register: 'ପଞ୍ଜୀକରଣ',
                select_language: 'ଭାଷା ବାଛନ୍ତୁ',
                find_hospitals: 'ଡାକ୍ତରଖାନା ଖୋଜନ୍ତୁ',
                write_prescription: 'ପ୍ରେସକ୍ରିପସନ ଲେଖନ୍ତୁ',
                view_patient_records: 'ରୋଗୀର ରେକର୍ଡ ଦେଖନ୍ତୁ',
                patient: 'ରୋଗୀ',
                doctor: 'ସ୍ୱାସ୍ଥ୍ୟକର୍ମୀ',
                admin: 'ପ୍ରଶାସକ'
            }
        };
    }

    setLanguage(lang) {
        this.currentLanguage = lang;
        localStorage.setItem('kerala-health-lang', lang);
        
        // Use the comprehensive translation system
        if (window.translationSystem) {
            window.translationSystem.setLanguage(lang);
        }
        
        // Clean up existing language classes and add new one
        document.body.className = document.body.className.replace(/lang-\w+/g, '');
        document.body.classList.add(`lang-${lang}`);
        
        // Ensure body scroll is restored
        document.body.style.overflow = '';
        document.body.style.position = '';
        document.body.style.height = '';
        
        // Force scroll restoration
        setTimeout(() => {
            this.restoreScrolling();
        }, 100);
        
        this.updateUI();
    }

    updateUI() {
        const translations = this.translations[this.currentLanguage] || this.translations.en;
        
        // Force update all elements with data-i18n attributes, but exclude Material Icons
        document.querySelectorAll('[data-i18n]').forEach(element => {
            // Skip Material Icons elements
            if (element.classList.contains('material-icons')) {
                return;
            }
            
            const key = element.getAttribute('data-i18n');
            if (translations[key]) {
                if (element.tagName === 'INPUT' && (element.type === 'text' || element.type === 'tel' || element.type === 'email' || element.type === 'password')) {
                    element.placeholder = translations[key];
                } else if (element.tagName === 'OPTION') {
                    element.textContent = translations[key];
                } else if (element.tagName !== 'INPUT') {
                    element.textContent = translations[key];
                }
            }
        });

        // Update language button
        const langBtn = document.getElementById('lang-btn');
        if (langBtn) {
            const langNames = { en: 'EN', ml: 'മല', hi: 'हि', bn: 'বা', as: 'অস', or: 'ଓଡ଼' };
            langBtn.textContent = langNames[this.currentLanguage] || 'EN';
        }
        
        // Update page title
        document.title = translations.app_title || 'Kerala Health';
        
        // Force update specific elements
        this.updateSpecificElements(translations);
        
        // Force re-render and add missing data-i18n attributes
        setTimeout(() => {
            // Add missing translation attributes
            if (window.addTranslationAttributes) {
                window.addTranslationAttributes();
            }
            
            // Update all translated elements
            document.querySelectorAll('[data-i18n]').forEach(element => {
                if (element.classList.contains('material-icons')) {
                    return;
                }
                
                const key = element.getAttribute('data-i18n');
                if (translations[key]) {
                    if (element.tagName === 'INPUT' && (element.type === 'text' || element.type === 'tel' || element.type === 'email' || element.type === 'password')) {
                        element.placeholder = translations[key];
                    } else if (element.tagName !== 'INPUT' && element.textContent !== translations[key]) {
                        element.textContent = translations[key];
                    }
                }
            });
        }, 100);
    }
    
    updateSpecificElements(translations) {
        // Update Find Hospitals button
        const findHospitalsBtn = document.querySelector('.action-btn[onclick="showBookAppointmentModal()"] span:last-child');
        if (findHospitalsBtn) {
            findHospitalsBtn.textContent = translations.find_hospitals || 'Find Hospitals';
        }
        
        // Update modal titles that don't have data-i18n
        const bookAppointmentTitle = document.querySelector('#book-appointment-modal h3');
        if (bookAppointmentTitle) {
            bookAppointmentTitle.textContent = translations.find_hospitals || 'Find Government Hospitals';
        }
        
        const prescriptionTitle = document.querySelector('#prescription-modal h3');
        if (prescriptionTitle) {
            prescriptionTitle.textContent = translations.write_prescription || 'Write Prescription';
        }
        
        const viewRecordsTitle = document.querySelector('#view-records-modal h3');
        if (viewRecordsTitle) {
            viewRecordsTitle.textContent = translations.view_patient_records || 'View Patient Records';
        }
        
        // Update role selector options
        const roleSelects = document.querySelectorAll('#role-select, #login-role, #reg-role');
        roleSelects.forEach(select => {
            const options = select.querySelectorAll('option');
            if (options.length >= 4) {
                if (options[1].value === 'patient') options[1].textContent = translations.patient || 'Patient';
                if (options[2].value === 'doctor') options[2].textContent = translations.doctor || 'Healthcare Provider';
                if (options[3].value === 'admin' || options[3].value === 'supervisor') options[3].textContent = translations.admin || 'Administrator';
            }
        });
        
        // Update loading screen subtext
        const loadingSubtext = document.querySelector('.loading-subtext');
        if (loadingSubtext) {
            loadingSubtext.textContent = translations.migrant_healthcare_system || 'Migrant Healthcare System';
        }
        
        // Update install prompt
        const installTitle = document.querySelector('.install-text h4');
        const installDesc = document.querySelector('.install-text p');
        if (installTitle) installTitle.textContent = translations.install_app || 'Install Kerala Health';
        if (installDesc) installDesc.textContent = translations.quick_access || 'Get quick access to your healthcare';
        
        // Update buttons without data-i18n
        const laterBtn = document.querySelector('.install-actions .btn-secondary');
        const installBtn = document.querySelector('#install-btn');
        if (laterBtn) laterBtn.textContent = translations.later || 'Later';
        if (installBtn) installBtn.textContent = translations.install || 'Install';
        
        // Update dynamic content that gets created
        this.updateDynamicContent(translations);
    }
    
    updateDynamicContent(translations) {
        // Update any dynamically created content
        const dynamicElements = {
            '.loading-text': 'app_title',
            '.loading-subtext': 'migrant_healthcare_system',
            '#records-list p': 'loading_data',
            '#medications-list p': 'loading_data',
            '#all-records-list p': 'click_view_all_records'
        };
        
        Object.entries(dynamicElements).forEach(([selector, key]) => {
            const elements = document.querySelectorAll(selector);
            elements.forEach(element => {
                if (translations[key] && !element.hasAttribute('data-i18n')) {
                    element.setAttribute('data-i18n', key);
                    element.textContent = translations[key];
                }
            });
        });
    }

    switchRole(role) {
        // Only allow role switching if user is not authenticated or is admin
        if (this.currentUser && this.currentUser.role !== 'admin') {
            return; // Prevent role switching for non-admin users
        }
        
        this.currentRole = role;
        this.updateRoleBasedUI(role);
        this.showView('dashboard');
    }
    
    updateRoleBasedUI(role) {
        // Hide role switcher for authenticated users
        const roleSwitcher = document.querySelector('.role-switcher');
        if (roleSwitcher && this.currentUser) {
            roleSwitcher.style.display = 'none';
        }
        
        // Update navigation based on role
        this.updateNavigation(role);
        
        // Update dashboard content
        this.updateDashboardContent(role);
        
        // Update bottom navigation based on role
        this.updateBottomNavigation(role);
    }
    
    updateNavigation(role) {
        const sideNav = document.getElementById('side-nav');
        const bottomNav = document.querySelector('.bottom-nav');
        
        if (role === 'patient') {
            sideNav.innerHTML = `
                <a href="#" class="nav-link active" data-view="dashboard">
                    <span class="material-icons">dashboard</span>
                    <span>Dashboard</span>
                </a>
                <a href="#" class="nav-link" data-view="health-records">
                    <span class="material-icons">folder</span>
                    <span>My Records</span>
                </a>
                <a href="#" class="nav-link" data-view="medications">
                    <span class="material-icons">medication</span>
                    <span>Medications</span>
                </a>
                <a href="#" class="nav-link" data-view="profile">
                    <span class="material-icons">person</span>
                    <span>Profile</span>
                </a>
            `;
        } else if (role === 'doctor') {
            sideNav.innerHTML = `
                <a href="#" class="nav-link active" data-view="dashboard">
                    <span class="material-icons">dashboard</span>
                    <span>Dashboard</span>
                </a>
                <a href="#" class="nav-link" data-view="profile">
                    <span class="material-icons">person</span>
                    <span>Profile</span>
                </a>
            `;
        } else if (role === 'admin') {
            sideNav.innerHTML = `
                <a href="#" class="nav-link active" data-view="dashboard">
                    <span class="material-icons">dashboard</span>
                    <span>Dashboard</span>
                </a>
                <a href="#" class="nav-link" data-view="profile">
                    <span class="material-icons">person</span>
                    <span>Profile</span>
                </a>
            `;
        }
        
        // Re-attach event listeners
        this.attachNavigationListeners();
        
        // Load health records for patients when switching to patient role
        if (role === 'patient') {
            setTimeout(() => {
                if (this.currentView === 'health-records') {
                    loadHealthRecords();
                }
            }, 500);
        }
    }
    
    updateDashboardContent(role) {
        const actionGrid = document.querySelector('.action-grid');
        const patientDashboard = document.getElementById('patient-dashboard');
        
        if (!actionGrid) return;
        
        if (role === 'patient') {
            actionGrid.innerHTML = `
                <button class="action-btn emergency touch-feedback" onclick="callEmergency()">
                    <span class="material-icons">emergency</span>
                    <span>Emergency</span>
                </button>
                <button class="action-btn touch-feedback" onclick="showBookAppointmentModal()">
                    <span class="material-icons">location_on</span>
                    <span>Find Hospitals</span>
                </button>
                <button class="action-btn touch-feedback" data-view="health-records">
                    <span class="material-icons">folder</span>
                    <span>My Records</span>
                </button>
                <button class="action-btn touch-feedback" data-view="medications">
                    <span class="material-icons">medication</span>
                    <span>Medications</span>
                </button>
            `;
            if (patientDashboard) patientDashboard.style.display = 'grid';
        } else if (role === 'doctor') {
            actionGrid.innerHTML = `
                <button class="action-btn touch-feedback" onclick="showPrescriptionModal()">
                    <span class="material-icons">receipt_long</span>
                    <span>Write Prescription</span>
                </button>
                <button class="action-btn touch-feedback" onclick="showVitalSignsModal()">
                    <span class="material-icons">monitor_heart</span>
                    <span>Record Vitals</span>
                </button>
                <button class="action-btn touch-feedback" onclick="showViewRecordsModal()">
                    <span class="material-icons">folder_open</span>
                    <span>View Records</span>
                </button>
            `;
            if (patientDashboard) patientDashboard.style.display = 'none';

        } else if (role === 'admin' || role === 'supervisor') {
            actionGrid.innerHTML = `
                <button class="action-btn touch-feedback" onclick="startAadharScan()">
                    <span class="material-icons">qr_code_scanner</span>
                    <span>Scanner</span>
                </button>
                <button class="action-btn touch-feedback" data-view="profile">
                    <span class="material-icons">person</span>
                    <span>Profile</span>
                </button>
            `;
            if (patientDashboard) patientDashboard.style.display = 'none';
        }
        
        // Re-attach event listeners for action buttons with data-view attributes
        this.attachActionListeners();
    }
    
    attachNavigationListeners() {
        
        // Navigation links
        document.querySelectorAll('.nav-link').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                this.hapticFeedback();
                this.addRippleEffect(item);
                const view = item.dataset.view;
                if (view) {
                    this.showView(view);
                }
            });
        });
    }
    
    attachActionListeners() {
        document.querySelectorAll('.action-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.hapticFeedback();
                this.addRippleEffect(btn);
                
                const view = btn.dataset.view;
                if (view) {
                    this.showView(view);
                }
            });
        });
    }
    
    updateBottomNavigation(role) {
        const bottomNav = document.querySelector('.bottom-nav');
        if (!bottomNav) return;
        
        if (role === 'doctor') {
            bottomNav.innerHTML = `
                <a href="#" class="nav-item active touch-feedback" data-view="dashboard">
                    <span class="material-icons">dashboard</span>
                    <span data-i18n="dashboard">Home</span>
                </a>
                <a href="#" class="nav-item touch-feedback" data-view="profile">
                    <span class="material-icons">person</span>
                    <span data-i18n="profile">Profile</span>
                </a>
            `;
        } else {
            bottomNav.innerHTML = `
                <a href="#" class="nav-item active touch-feedback" data-view="dashboard">
                    <span class="material-icons">dashboard</span>
                    <span data-i18n="dashboard">Home</span>
                </a>
                <a href="#" class="nav-item touch-feedback" data-view="health-records">
                    <span class="material-icons">folder</span>
                    <span data-i18n="health_records">Records</span>
                </a>
                <a href="#" class="nav-item touch-feedback" data-view="medications">
                    <span class="material-icons">medication</span>
                    <span data-i18n="medications">Meds</span>
                </a>
                <a href="#" class="nav-item touch-feedback" data-view="profile">
                    <span class="material-icons">person</span>
                    <span data-i18n="profile">Profile</span>
                </a>
            `;
        }
        
        // Re-attach event listeners for bottom nav
        bottomNav.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                this.hapticFeedback();
                this.addRippleEffect(item);
                const view = item.dataset.view;
                if (view) {
                    this.showView(view);
                }
            });
        });
    }

    showView(viewName) {
        // Store current view
        this.currentView = viewName;
        
        // Add transition effect
        const mainContent = document.querySelector('.main-content');
        if (mainContent) {
            mainContent.style.opacity = '0.9';
        }
        
        setTimeout(() => {
            // Hide all views
            document.querySelectorAll('.view').forEach(view => {
                view.classList.remove('active');
            });

            // Show selected view
            const targetView = document.getElementById(`${viewName}-view`);
            if (targetView) {
                targetView.classList.add('active');
                // Scroll to top of new view
                targetView.scrollTop = 0;
                
                // Immediately load health records if this is the health records view
                if (viewName === 'health-records') {
                    console.log('Health Records view activated, loading records...');
                    setTimeout(() => {
                        if (window.loadHealthRecordsSimple) {
                            window.loadHealthRecordsSimple();
                        } else {
                            console.error('loadHealthRecordsSimple function not found');
                        }
                    }, 200);
                }
            }

            // Update navigation with animation
            document.querySelectorAll('.nav-item, .nav-link').forEach(item => {
                item.classList.remove('active');
                if (item.dataset.view === viewName) {
                    item.classList.add('active');
                    if (this.isMobile) {
                        this.hapticFeedback('light');
                    }
                }
            });

            // Close sidebar on mobile/tablet
            if (this.isMobile || this.isTablet) {
                this.closeSidebar();
            }
            
            // Restore opacity
            if (mainContent) {
                mainContent.style.opacity = '1';
            }
            
            // Update page title
            this.updatePageTitle(viewName);
            
            // Additional data loading for specific views
            if (viewName === 'medications') {
                console.log('Loading medications view, calling loadPrescriptions...');
                setTimeout(() => {
                    loadPrescriptions();
                }, 300);
            }
            
            // Also load prescriptions when viewing health records
            if (viewName === 'health-records') {
                console.log('Loading health records view, will load prescriptions too...');
            }
        }, 100);
    }
    
    updatePageTitle(viewName) {
        const titles = {
            'dashboard': 'Dashboard - Kerala Health',
            'health-records': 'Health Records - Kerala Health',
            'appointments': 'Appointments - Kerala Health',
            'medications': 'Medications - Kerala Health',
            'profile': 'Profile - Kerala Health'
        };
        
        document.title = titles[viewName] || 'Kerala Health';
    }

    showModal(modalId) {
        try {
            // Close any existing active modals first
            const activeModals = document.querySelectorAll('.modal.active');
            activeModals.forEach(modal => {
                modal.classList.remove('active');
                modal.style.display = 'none';
            });
            
            const modal = document.getElementById(modalId);
            if (modal) {
                // Ensure clean state
                modal.classList.remove('active');
                modal.style.display = 'none';
                
                // Small delay to ensure cleanup
                setTimeout(() => {
                    modal.classList.add('active');
                    modal.style.display = 'flex';
                    
                    // Special handling for prescription modal - don't prevent body scroll
                    if (modalId === 'prescription-modal') {
                        // Allow body to scroll for prescription modal
                        document.body.style.overflow = 'auto';
                        modal.style.overflowY = 'auto';
                        modal.style.webkitOverflowScrolling = 'touch';
                    } else {
                        document.body.style.overflow = 'hidden';
                    }
                    
                    // Focus trap for accessibility on desktop
                    if (this.isDesktop) {
                        const firstFocusable = modal.querySelector('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
                        if (firstFocusable) {
                            setTimeout(() => firstFocusable.focus(), 100);
                        }
                    }
                }, 50);
            }
        } catch (error) {
            console.error('Error showing modal:', error);
        }
    }
    
    closeModal(modalId) {
        try {
            const modal = document.getElementById(modalId);
            if (modal) {
                modal.classList.remove('active');
                modal.style.display = 'none';
                
                // Comprehensive scroll restoration
                document.body.style.overflow = '';
                document.body.style.position = '';
                document.body.style.height = '';
                document.body.style.width = '';
                document.body.style.top = '';
                document.body.style.left = '';
                document.documentElement.style.overflow = '';
                
                // Special handling for specific modals
                if (modalId === 'view-records-modal') {
                    const recordsDisplay = document.getElementById('patient-records-display');
                    if (recordsDisplay) {
                        recordsDisplay.innerHTML = '';
                    }
                    const aadhaarInput = document.getElementById('records-patient-aadhaar');
                    if (aadhaarInput) {
                        aadhaarInput.value = '';
                    }
                }
                
                // Force scroll restoration after a brief delay
                setTimeout(() => {
                    document.body.style.overflow = '';
                    document.documentElement.style.overflow = '';
                    // Trigger a scroll event to ensure everything is working
                    window.dispatchEvent(new Event('scroll'));
                    window.dispatchEvent(new Event('resize'));
                }, 100);
            }
        } catch (error) {
            console.error('Error closing modal:', error);
            // Fallback cleanup
            document.body.style.overflow = '';
        }
    }

    updateOnlineStatus(isOnline) {
        this.isOnline = isOnline;
        const syncStatus = document.getElementById('sync-status');
        if (syncStatus) {
            syncStatus.className = `sync-status ${isOnline ? 'online' : 'offline'}`;
            syncStatus.innerHTML = `<span class="material-icons">${isOnline ? 'cloud_done' : 'cloud_off'}</span>`;
        }
    }

    checkAuthStatus() {
        const savedUser = localStorage.getItem('kerala-health-user');
        const savedLang = localStorage.getItem('kerala-health-lang');
        const authCheck = document.getElementById('auth-check');

        if (savedUser) {
            this.currentUser = JSON.parse(savedUser);
            this.currentRole = this.currentUser.role;
            // Hide auth overlay if user is logged in
            if (authCheck) authCheck.style.display = 'none';
            // Load user profile data
            this.loadUserProfile(this.currentUser);
            
            // Force role-based UI update after refresh
            setTimeout(() => {
                this.updateRoleBasedUI(this.currentRole);
                this.updateDashboardContent(this.currentRole);
                this.updateNavigation(this.currentRole);
                this.updateBottomNavigation(this.currentRole);
                
                // Initialize health records for patients
                if (this.currentRole === 'patient' && window.loadHealthRecords) {
                    console.log('Initializing health records for patient...');
                    window.loadHealthRecords();
                }
            }, 500);
        } else {
            this.currentRole = 'patient';
            // Show auth overlay if no user
            if (authCheck) authCheck.style.display = 'flex';
        }

        if (savedLang) {
            this.currentLanguage = savedLang;
        }

        this.setLanguage(this.currentLanguage);
    }

    showInstallPrompt() {
        const prompt = document.getElementById('install-prompt');
        if (prompt) {
            prompt.style.display = 'flex';
        }
    }

    hideInstallPrompt() {
        const prompt = document.getElementById('install-prompt');
        if (prompt) {
            prompt.style.display = 'none';
        }
    }

    hapticFeedback(type = 'light') {
        // Only vibrate on mobile devices
        if (this.isMobile && 'vibrate' in navigator) {
            requestAnimationFrame(() => {
                switch(type) {
                    case 'light':
                        navigator.vibrate(25);
                        break;
                    case 'medium':
                        navigator.vibrate(50);
                        break;
                    case 'heavy':
                        navigator.vibrate([50, 25, 50]);
                        break;
                    case 'emergency':
                        navigator.vibrate([100, 50, 100, 50, 100]);
                        break;
                }
            });
        }
    }
    
    addRippleEffect(element) {
        // Only add ripple on touch devices
        if (this.isMobile || this.isTablet) {
            element.classList.add('ripple');
            setTimeout(() => {
                element.classList.remove('ripple');
            }, 400);
        }
    }
    
    showLoadingState(element) {
        element.classList.add('loading');
        element.style.pointerEvents = 'none';
    }
    
    removeLoadingState(element) {
        element.classList.remove('loading');
        element.style.pointerEvents = 'auto';
    }
    
    updateBatteryStatus(battery) {
        if (battery.level < 0.15) {
            console.warn('Low battery detected');
            // Could show low battery warning
        }
    }
    
    // Global scroll restoration function
    restoreScrolling() {
        // Remove any modal-related styles that might interfere with scrolling
        document.body.style.overflow = '';
        document.body.style.position = '';
        document.body.style.height = '';
        document.body.style.width = '';
        document.body.style.top = '';
        document.body.style.left = '';
        document.documentElement.style.overflow = '';
        document.documentElement.style.position = '';
        document.documentElement.style.height = '';
        
        // Force a reflow
        document.body.offsetHeight;
        
        // Trigger scroll events
        window.dispatchEvent(new Event('scroll'));
        window.dispatchEvent(new Event('resize'));
        
        console.log('Scroll restoration applied');
    }

    // Authentication functions
    showAuthModal() {
        this.showModal('auth-modal');
    }

    skipAuth() {
        document.getElementById('auth-check').style.display = 'none';
        this.showNotification('Continuing as guest - some features may be limited', 'info');
    }

    checkAuthenticationStatus() {
        const user = localStorage.getItem('kerala-health-user');
        if (!user) {
            document.getElementById('auth-check').style.display = 'flex';
        } else {
            document.getElementById('auth-check').style.display = 'none';
            this.loadUserProfile(JSON.parse(user));
        }
    }

    async loadUserProfile(user) {
        try {
            // Fetch latest profile data from database
            const response = await fetch(`/api/profile/${user.aadhaar_number || user.id}`);
            
            if (response.ok) {
                const profileData = await response.json();
                
                // Update profile display with database data
                const profileName = document.getElementById('profile-name');
                const profilePhone = document.getElementById('profile-phone');
                const profileRole = document.getElementById('profile-role');
                
                if (profileName) profileName.textContent = profileData.name || user.name || 'User';
                if (profilePhone) profilePhone.textContent = profileData.phone || user.phone || 'Not provided';
                if (profileRole) {
                    const roleText = user.role === 'doctor' ? 'Doctor' : 
                                   user.role === 'supervisor' ? 'Administrator' : 
                                   user.role === 'admin' ? 'Administrator' : 'Patient';
                    profileRole.textContent = roleText;
                }
                
                // Show/hide fields based on role
                const abhaRow = document.getElementById('profile-abha-row');
                const languageRow = document.getElementById('profile-language-row');
                const hospitalRow = document.getElementById('profile-hospital-row');
                
                if (user.role === 'patient') {
                    if (abhaRow) abhaRow.style.display = 'block';
                    if (languageRow) languageRow.style.display = 'block';
                    if (hospitalRow) hospitalRow.style.display = 'none';
                    const profileAbha = document.getElementById('profile-abha');
                    const profileLanguage = document.getElementById('profile-language');
                    if (profileAbha) profileAbha.textContent = profileData.abha_id || 'Not linked';
                    if (profileLanguage) profileLanguage.textContent = profileData.language || 'English';
                } else if (user.role === 'doctor') {
                    if (abhaRow) abhaRow.style.display = 'none';
                    if (languageRow) languageRow.style.display = 'none';
                    if (hospitalRow) hospitalRow.style.display = 'block';
                    const profileHospital = document.getElementById('profile-hospital');
                    if (profileHospital) profileHospital.textContent = profileData.hospital || user.hospital || 'Not specified';
                } else if (user.role === 'supervisor' || user.role === 'admin') {
                    if (abhaRow) abhaRow.style.display = 'none';
                    if (languageRow) languageRow.style.display = 'none';
                    if (hospitalRow) hospitalRow.style.display = 'none';
                }
                
                // Update localStorage with fresh data
                const updatedUser = { ...user, ...profileData };
                localStorage.setItem('kerala-health-user', JSON.stringify(updatedUser));
                this.currentUser = updatedUser;
                
            } else {
                // Fallback to stored user data if API fails
                this.loadUserProfileFallback(user);
            }
        } catch (error) {
            console.error('Error loading profile from database:', error);
            // Fallback to stored user data
            this.loadUserProfileFallback(user);
        }
    }
    
    loadUserProfileFallback(user) {
        const profileName = document.getElementById('profile-name');
        const profilePhone = document.getElementById('profile-phone');
        const profileRole = document.getElementById('profile-role');
        
        if (profileName) profileName.textContent = user.name || 'User';
        if (profilePhone) profilePhone.textContent = user.phone || 'Not provided';
        if (profileRole) {
            const roleText = user.role === 'doctor' ? 'Doctor' : 
                           user.role === 'supervisor' ? 'Administrator' : 
                           user.role === 'admin' ? 'Administrator' : 'Patient';
            profileRole.textContent = roleText;
        }
        
        // Show/hide fields based on role
        const abhaRow = document.getElementById('profile-abha-row');
        const languageRow = document.getElementById('profile-language-row');
        const hospitalRow = document.getElementById('profile-hospital-row');
        
        if (user.role === 'patient') {
            if (abhaRow) abhaRow.style.display = 'block';
            if (languageRow) languageRow.style.display = 'block';
            if (hospitalRow) hospitalRow.style.display = 'none';
            const profileAbha = document.getElementById('profile-abha');
            const profileLanguage = document.getElementById('profile-language');
            if (profileAbha) profileAbha.textContent = user.abhaId || 'Not linked';
            if (profileLanguage) profileLanguage.textContent = user.language || 'English';
        } else if (user.role === 'doctor') {
            if (abhaRow) abhaRow.style.display = 'none';
            if (languageRow) languageRow.style.display = 'none';
            if (hospitalRow) hospitalRow.style.display = 'block';
            const profileHospital = document.getElementById('profile-hospital');
            if (profileHospital) profileHospital.textContent = user.hospital || 'Not specified';
        } else if (user.role === 'supervisor' || user.role === 'admin') {
            if (abhaRow) abhaRow.style.display = 'none';
            if (languageRow) languageRow.style.display = 'none';
            if (hospitalRow) hospitalRow.style.display = 'none';
        }
    }

    showQRCard() {
        const user = JSON.parse(localStorage.getItem('kerala-health-user') || '{}');
        document.getElementById('card-name').textContent = user.name || 'Patient Name';
        document.getElementById('card-id').textContent = user.id || 'KH123456';
        document.getElementById('card-abha').textContent = user.abhaId || '12-3456-7890-1234';
        this.showModal('qr-card-modal');
    }

    downloadCard() {
        this.showNotification('Health card download feature coming soon!', 'info');
    }

    editProfile() {
        this.showNotification('Profile editing feature coming soon!', 'info');
    }

    // Enhanced emergency functions
    callEmergency() {
        this.hapticFeedback('emergency');
        
        // Show emergency modal instead of confirm
        this.showEmergencyModal();
    }
    
    showEmergencyModal() {
        const modal = document.createElement('div');
        modal.className = 'modal active';
        modal.innerHTML = `
            <div class="modal-content" style="background: #ffebee; border: 2px solid #f44336;">
                <div class="modal-header" style="background: #f44336; color: white; margin: -20px -20px 20px -20px; padding: 20px;">
                    <h3>🚨 Emergency Call</h3>
                </div>
                <div class="modal-body" style="text-align: center;">
                    <p style="font-size: 18px; margin-bottom: 20px;">Call Kerala Emergency Services?</p>
                    <p style="font-size: 16px; color: #666; margin-bottom: 30px;">Your location will be shared automatically</p>
                    <div style="display: flex; gap: 12px;">
                        <button class="btn-secondary" onclick="this.closest('.modal').remove(); document.body.style.overflow = '';" style="flex: 1;">
                            Cancel
                        </button>
                        <button class="btn-primary" onclick="window.keralaHealthApp.confirmEmergencyCall()" style="flex: 1; background: #f44336;">
                            📞 Call 108
                        </button>
                    </div>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
        if (this.isMobile) document.body.style.overflow = 'hidden';
    }
    
    confirmEmergencyCall() {
        // Remove modal
        document.querySelector('.modal')?.remove();
        document.body.style.overflow = '';
        
        // Share location and call
        this.shareLocation();
        window.location.href = 'tel:108';
    }

    shareLocation() {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                position => {
                    const { latitude, longitude } = position.coords;
                    console.log('Location shared:', latitude, longitude);
                    // Send location to emergency services
                    this.sendEmergencyLocation(latitude, longitude);
                },
                error => {
                    console.error('Location error:', error);
                },
                { enableHighAccuracy: true, timeout: 5000, maximumAge: 60000 }
            );
        }
    }
    
    sendEmergencyLocation(lat, lng) {
        // Store emergency location locally
        const emergencyData = {
            location: { latitude: lat, longitude: lng },
            timestamp: new Date().toISOString(),
            type: 'location_share'
        };
        
        const emergencies = JSON.parse(localStorage.getItem('emergencies') || '[]');
        emergencies.push(emergencyData);
        localStorage.setItem('emergencies', JSON.stringify(emergencies));
        
        console.log('Emergency location stored:', emergencyData);
    }
    
    setupCardInteractions() {
        document.querySelectorAll('.card').forEach(card => {
            card.addEventListener('click', () => {
                this.hapticFeedback('light');
                this.addRippleEffect(card);
            });
        });
    }
    
    setupVitalInteractions() {
        document.querySelectorAll('.vital-item').forEach(vital => {
            vital.addEventListener('click', () => {
                this.hapticFeedback('light');
                this.showVitalDetails(vital);
            });
        });
    }
    
    showVitalDetails(vitalElement) {
        const vitalType = vitalElement.querySelector('.vital-label').textContent;
        const vitalValue = vitalElement.querySelector('.vital-value').textContent;
        
        const modal = document.createElement('div');
        modal.className = 'modal active';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>${vitalType} Details</h3>
                    <button class="close-btn" onclick="this.closest('.modal').remove(); document.body.style.overflow = '';">
                        <span class="material-icons">close</span>
                    </button>
                </div>
                <div class="modal-body" style="text-align: center;">
                    <div style="font-size: 48px; color: var(--kerala-green); margin: 20px 0;">
                        ${vitalValue}
                    </div>
                    <p style="color: #4CAF50; font-weight: 600;">✓ Normal Range</p>
                    <p style="margin-top: 20px; color: #666;">Last updated: Today</p>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
        if (this.isMobile) document.body.style.overflow = 'hidden';
    }
    
    addSampleData() {
        // Add sample recent activity
        const recentActivity = document.getElementById('recent-activity');
        if (recentActivity) {
            recentActivity.innerHTML = `
                <div class="flex items-center gap-12 p-12 mb-8" style="background: #f8f9fa; border-radius: 8px; cursor: pointer;" onclick="window.keralaHealthApp.showActivityDetails('medication')">
                    <span class="material-icons" style="color: var(--kerala-green);">medication</span>
                    <div>
                        <div style="font-weight: 600;">Medicine Taken</div>
                        <div style="font-size: 12px; color: #666;">Paracetamol - 2 hours ago</div>
                    </div>
                </div>
                <div class="flex items-center gap-12 p-12" style="background: #f8f9fa; border-radius: 8px; cursor: pointer;" onclick="window.keralaHealthApp.showActivityDetails('vitals')">
                    <span class="material-icons" style="color: var(--kerala-green);">favorite</span>
                    <div>
                        <div style="font-weight: 600;">BP Recorded</div>
                        <div style="font-size: 12px; color: #666;">120/80 - This morning</div>
                    </div>
                </div>
            `;
        }
        
        // Add upcoming appointments
        const upcomingAppointments = document.getElementById('upcoming-appointments');
        if (upcomingAppointments) {
            upcomingAppointments.innerHTML = `
                <div class="flex items-center gap-12 p-12" style="background: #e8f5e8; border-radius: 8px; cursor: pointer;" onclick="window.keralaHealthApp.showAppointmentDetails()">
                    <div style="background: var(--kerala-green); color: white; padding: 8px; border-radius: 8px; text-align: center; min-width: 50px;">
                        <div style="font-size: 18px; font-weight: 600;">15</div>
                        <div style="font-size: 10px;">DEC</div>
                    </div>
                    <div>
                        <div style="font-weight: 600;">Dr. Priya Nair</div>
                        <div style="font-size: 12px; color: #666;">General Checkup - 10:30 AM</div>
                    </div>
                </div>
            `;
        }
        
        // Setup card interactions
        this.setupCardInteractions();
        this.setupVitalInteractions();
    }
    
    showActivityDetails(type) {
        this.hapticFeedback('light');
        
        const modal = document.createElement('div');
        modal.className = 'modal active';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>${type === 'medication' ? 'Medication Details' : 'Vital Signs Details'}</h3>
                    <button class="close-btn" onclick="this.closest('.modal').remove(); document.body.style.overflow = '';">
                        <span class="material-icons">close</span>
                    </button>
                </div>
                <div class="modal-body text-center">
                    ${type === 'medication' ? 
                        '<div style="font-size: 48px; margin: 20px 0;">💊</div><p><strong>Paracetamol 500mg</strong></p><p>Taken at 2:30 PM</p><p style="color: #4CAF50;">✓ On Schedule</p>' :
                        '<div style="font-size: 48px; color: var(--kerala-green); margin: 20px 0;">120/80</div><p><strong>Blood Pressure</strong></p><p>Recorded this morning</p><p style="color: #4CAF50;">✓ Normal Range</p>'
                    }
                </div>
            </div>
        `;
        document.body.appendChild(modal);
        if (this.isMobile) document.body.style.overflow = 'hidden';
    }
    
    showAppointmentDetails() {
        this.hapticFeedback('light');
        
        const modal = document.createElement('div');
        modal.className = 'modal active';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>Appointment Details</h3>
                    <button class="close-btn" onclick="this.closest('.modal').remove(); document.body.style.overflow = '';">
                        <span class="material-icons">close</span>
                    </button>
                </div>
                <div class="modal-body text-center">
                    <div style="font-size: 48px; margin: 20px 0;">👩‍⚕️</div>
                    <p><strong>Dr. Priya Nair</strong></p>
                    <p>General Physician</p>
                    <p><strong>December 15, 2024 at 10:30 AM</strong></p>
                    <p>Kerala Medical College</p>
                    <div class="flex gap-12 mt-20">
                        <button class="btn-secondary" onclick="this.closest('.modal').remove(); document.body.style.overflow = '';" style="flex: 1;">Close</button>
                        <button class="btn-primary" onclick="window.keralaHealthApp.rescheduleAppointment()" style="flex: 1;">Reschedule</button>
                    </div>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
        if (this.isMobile) document.body.style.overflow = 'hidden';
    }
    
    rescheduleAppointment() {
        document.querySelector('.modal')?.remove();
        document.body.style.overflow = '';
        this.hapticFeedback('medium');
        
        // Show success message
        this.showNotification('Appointment rescheduling options will be available soon!', 'info');
    }
    
    showNotification(message, type = 'success') {
        try {
            const notification = document.createElement('div');
            notification.className = `${type}-message`;
            notification.textContent = message;
            notification.style.position = 'fixed';
            notification.style.top = '80px';
            notification.style.left = '50%';
            notification.style.transform = 'translateX(-50%)';
            notification.style.zIndex = '3000';
            notification.style.maxWidth = '90%';
            notification.style.padding = '12px 16px';
            notification.style.borderRadius = '8px';
            notification.style.backgroundColor = type === 'error' ? '#f44336' : type === 'info' ? '#2196f3' : '#4caf50';
            notification.style.color = 'white';
            notification.style.fontSize = '14px';
            
            document.body.appendChild(notification);
            
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 3000);
        } catch (error) {
            console.error('Notification error:', error);
            // Fallback to alert
            alert(message);
        }
    }

    // Health data methods
    syncHealthData() {
        if (!this.isOnline) {
            console.log('Offline - data will sync when online');
            return;
        }

        // Simulate sync with localStorage
        const healthData = {
            records: JSON.parse(localStorage.getItem('kerala-health-records') || '[]'),
            appointments: JSON.parse(localStorage.getItem('kerala-health-appointments') || '[]'),
            vitals: JSON.parse(localStorage.getItem('vitals') || '[]'),
            medications: JSON.parse(localStorage.getItem('medications') || '[]')
        };
        
        localStorage.setItem('last-sync', new Date().toISOString());
        console.log('Health data synced successfully', healthData);
    }
}

// Health Records Management
class HealthRecords {
    constructor(app) {
        this.app = app;
        this.records = this.loadRecords();
    }

    loadRecords() {
        const saved = localStorage.getItem('kerala-health-records');
        return saved ? JSON.parse(saved) : [];
    }

    saveRecords() {
        localStorage.setItem('kerala-health-records', JSON.stringify(this.records));
    }

    addRecord(record) {
        record.id = Date.now().toString();
        record.timestamp = new Date().toISOString();
        this.records.unshift(record);
        this.saveRecords();
        this.renderRecords();
    }

    renderRecords() {
        const container = document.getElementById('records-list');
        if (!container) return;

        container.innerHTML = this.records.map(record => `
            <div class="record-item card">
                <h4>${record.title}</h4>
                <p>${record.description}</p>
                <small>${new Date(record.timestamp).toLocaleDateString()}</small>
            </div>
        `).join('');
    }
}

// Appointments Management
class Appointments {
    constructor(app) {
        this.app = app;
        this.appointments = this.loadAppointments();
    }

    loadAppointments() {
        const saved = localStorage.getItem('kerala-health-appointments');
        return saved ? JSON.parse(saved) : [];
    }

    saveAppointments() {
        localStorage.setItem('kerala-health-appointments', JSON.stringify(this.appointments));
    }

    bookAppointment(appointment) {
        appointment.id = Date.now().toString();
        appointment.status = 'scheduled';
        this.appointments.push(appointment);
        this.saveAppointments();
        this.renderAppointments();
    }

    renderAppointments() {
        const container = document.getElementById('appointments-list');
        if (!container) return;

        const upcoming = this.appointments.filter(apt => 
            new Date(apt.date) > new Date() && apt.status === 'scheduled'
        );

        container.innerHTML = upcoming.map(apt => `
            <div class="appointment-item card">
                <h4>${apt.doctor}</h4>
                <p>${apt.specialty}</p>
                <p>${new Date(apt.date).toLocaleDateString()} at ${apt.time}</p>
                <button class="btn-secondary" onclick="cancelAppointment('${apt.id}')">Cancel</button>
            </div>
        `).join('');
    }
}

// Enhanced app initialization with error handling
document.addEventListener('DOMContentLoaded', () => {
    try {
        // Show loading with progress
        const loadingScreen = document.getElementById('loading-screen');
        if (loadingScreen) {
            let progress = 0;
            const progressInterval = setInterval(() => {
                progress += 20;
                if (progress <= 100) {
                    // Could add progress bar here
                } else {
                    clearInterval(progressInterval);
                    loadingScreen.style.opacity = '0';
                    setTimeout(() => {
                        loadingScreen.style.display = 'none';
                    }, 300);
                }
            }, 150);
        }

        // Initialize main app with enhanced features
        window.keralaHealthApp = new KeralaHealthApp();
        
        // Initialize other components with error handling
        try {
            window.healthRecords = new HealthRecords(window.keralaHealthApp);
        } catch (e) {
            console.warn('HealthRecords initialization failed:', e);
        }
        
        try {
            window.appointments = new Appointments(window.keralaHealthApp);
        } catch (e) {
            console.warn('Appointments initialization failed:', e);
        }
        
        // Add welcome feedback - only for first time users
        setTimeout(() => {
            if (window.keralaHealthApp) {
                try {
                    window.keralaHealthApp.hapticFeedback('light');
                    
                    // Show welcome message for first-time users only
                    if (!localStorage.getItem('kerala-health-welcomed')) {
                        window.keralaHealthApp.showNotification('Welcome to Kerala Health! 🏥', 'success');
                        localStorage.setItem('kerala-health-welcomed', 'true');
                    }
                } catch (e) {
                    console.warn('Welcome message failed:', e);
                }
            }
        }, 3000);
        
    } catch (error) {
        console.error('Failed to initialize Kerala Health App:', error);
        
        // Hide loading screen
        const loadingScreen = document.getElementById('loading-screen');
        if (loadingScreen) {
            loadingScreen.style.display = 'none';
        }
        
        // Only log errors, don't show alerts during normal loading
        console.warn('Kerala Health initialization issue - continuing with basic functionality');
    }
});

// Enhanced global functions with error handling
function callEmergency() {
    try {
        window.keralaHealthApp.callEmergency();
    } catch (error) {
        console.error('Emergency call failed:', error);
        window.location.href = 'tel:108';
    }
}

function shareLocation() {
    try {
        window.keralaHealthApp.shareLocation();
    } catch (error) {
        console.error('Location sharing failed:', error);
    }
}

function cancelAppointment(id) {
    try {
        window.keralaHealthApp.hapticFeedback('medium');
        
        const modal = document.createElement('div');
        modal.className = 'modal active';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>Cancel Appointment</h3>
                </div>
                <div class="modal-body text-center">
                    <p class="mb-20">Are you sure you want to cancel this appointment?</p>
                    <div class="flex gap-12">
                        <button class="btn-secondary" onclick="this.closest('.modal').remove(); document.body.style.overflow = '';" style="flex: 1;">
                            Keep Appointment
                        </button>
                        <button class="btn-primary" onclick="confirmCancelAppointment('${id}')" style="flex: 1; background: #f44336;">
                            Cancel Appointment
                        </button>
                    </div>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
        if (window.keralaHealthApp.isMobile) {
            document.body.style.overflow = 'hidden';
        }
    } catch (error) {
        console.error('Cancel appointment failed:', error);
    }
}

function confirmCancelAppointment(id) {
    try {
        document.querySelector('.modal')?.remove();
        document.body.style.overflow = '';
        window.keralaHealthApp.hapticFeedback('heavy');
        
        const apt = window.appointments.appointments.find(a => a.id === id);
        if (apt) {
            apt.status = 'cancelled';
            window.appointments.saveAppointments();
            window.appointments.renderAppointments();
            window.keralaHealthApp.showNotification('Appointment cancelled successfully', 'success');
        }
    } catch (error) {
        console.error('Confirm cancel failed:', error);
        window.keralaHealthApp.showNotification('Failed to cancel appointment', 'error');
    }
}

// Authentication functions
function openLoginModal() {
    console.log('openLoginModal called');
    const authCheck = document.getElementById('auth-check');
    const modal = document.getElementById('auth-modal');
    
    if (authCheck) {
        authCheck.style.display = 'none';
    }
    
    if (modal) {
        modal.classList.add('active');
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        console.log('Auth modal opened');
    } else {
        console.error('Auth modal not found');
    }
}

function showAuthModal() {
    openLoginModal();
}

function skipAuth() {
    document.getElementById('auth-check').style.display = 'none';
    window.keralaHealthApp.showNotification('Continuing as guest - some features may be limited', 'info');
}

async function checkAuthenticationStatus() {
    const user = localStorage.getItem('kerala-health-user');
    if (!user) {
        document.getElementById('auth-check').style.display = 'flex';
    } else {
        document.getElementById('auth-check').style.display = 'none';
        await window.keralaHealthApp.loadUserProfile(JSON.parse(user));
    }
}

function showLoginForm() {
    document.getElementById('login-form').classList.remove('hidden');
    document.getElementById('register-form').classList.add('hidden');
}

function showRegisterForm() {
    document.getElementById('login-form').classList.add('hidden');
    document.getElementById('register-form').classList.remove('hidden');
}

function nextStep(step) {
    document.querySelectorAll('.registration-step').forEach(s => s.classList.add('hidden'));
    document.getElementById(`step-${step}`).classList.remove('hidden');
}

function prevStep(step) {
    document.querySelectorAll('.registration-step').forEach(s => s.classList.add('hidden'));
    document.getElementById(`step-${step}`).classList.remove('hidden');
}

async function handleLogin() {
    console.log('Login button clicked');
    
    const role = document.getElementById('login-role').value;
    const phone = document.getElementById('login-phone').value;
    const password = document.getElementById('login-password').value;
    
    console.log('Login data:', { role, phone: phone ? 'provided' : 'missing', password: password ? 'provided' : 'missing' });
    
    if (!role || !phone || !password) {
        if (window.keralaHealthApp) {
            window.keralaHealthApp.showNotification('Please fill all fields', 'error');
        } else {
            alert('Please fill all fields');
        }
        return;
    }
    
    try {
        // Call backend to authenticate and get user role
        const response = await fetch('/api/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ role, phone, password })
        });
        
        const result = await response.json();
        
        if (response.ok) {
            const user = {
                id: result.user.id,
                aadhaar_number: result.user.aadhaar_number,
                aadharNumber: result.user.aadhaar_number, // Also store with this key for compatibility
                phone: phone,
                name: result.user.name,
                role: role, // Use role from login form
                hospital: result.user.hospital,
                language: 'en'
            };
            
            console.log('Storing user data:', user);
            localStorage.setItem('kerala-health-user', JSON.stringify(user));
            
            // Close modal immediately
            const authModal = document.getElementById('auth-modal');
            const authCheck = document.getElementById('auth-check');
            
            authModal.classList.remove('active');
            authModal.style.display = 'none';
            authCheck.style.display = 'none';
            document.body.style.overflow = '';
            
            // Update UI and show dashboard
            window.keralaHealthApp.currentUser = user;
            window.keralaHealthApp.currentRole = user.role;
            window.keralaHealthApp.updateRoleBasedUI(user.role);
            window.keralaHealthApp.loadUserProfile(user);
            window.keralaHealthApp.showView('dashboard');
            window.keralaHealthApp.showNotification(`Welcome ${user.name}!`, 'success');
            
            // Hide patient dashboard for non-patients
            const patientDashboard = document.getElementById('patient-dashboard');
            if (patientDashboard) {
                patientDashboard.style.display = user.role === 'patient' ? 'grid' : 'none';
            }
            
            // Force redirect to dashboard
            setTimeout(() => {
                window.keralaHealthApp.showView('dashboard');
            }, 500);
        } else {
            window.keralaHealthApp.showNotification(result.error || 'Login failed', 'error');
        }
    } catch (error) {
        console.error('Login error:', error);
        window.keralaHealthApp.showNotification('Network error. Please try again.', 'error');
    }
}

let currentStream = null;
let scanningActive = false;

function showManualAadhaarInput(context) {
    const input = document.getElementById('manual-aadhaar-input');
    const aadhaarNumber = input.value.replace(/\s/g, '');
    
    if (!aadhaarNumber || aadhaarNumber.length !== 12) {
        window.keralaHealthApp.showNotification('Please enter a valid 12-digit Aadhaar number', 'error');
        return;
    }
    
    const formatted = input.value;
    
    if (context === 'prescription') {
        document.getElementById('prescription-patient-aadhaar').value = aadhaarNumber;
        const button = document.querySelector('#prescription-modal .prescription-input-group button');
        if (button) {
            button.textContent = `✓ ${formatted}`;
            button.classList.add('success');
            button.style.background = '#4CAF50';
            button.style.color = 'white';
            button.style.borderColor = '#4CAF50';
        }
    } else if (context === 'vitals') {
        document.getElementById('patient-aadhaar').value = formatted;
    } else if (context === 'records') {
        document.getElementById('records-patient-aadhaar').value = formatted;
    }
    
    window.keralaHealthApp.showNotification('Aadhaar number entered successfully!', 'success');
}

function startAadharScan() {
    const scanBtn = document.getElementById('scan-btn');
    const scannerContainer = document.getElementById('scanner-container');
    
    if (scanningActive) {
        stopAadharScan();
        return;
    }
    
    scanBtn.textContent = '⏹️ Stop Scanning';
    scanBtn.onclick = stopAadharScan;
    scanningActive = true;
    
    // Show camera interface
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })
            .then(stream => {
                currentStream = stream;
                scannerContainer.classList.remove('hidden');
                
                // Create video element if it doesn't exist
                let video = document.getElementById('scanner-video');
                if (!video) {
                    video = document.createElement('video');
                    video.id = 'scanner-video';
                    video.autoplay = true;
                    video.playsInline = true;
                    video.style.width = '100%';
                    video.style.maxWidth = '400px';
                    video.style.borderRadius = '8px';
                    scannerContainer.appendChild(video);
                }
                
                video.srcObject = stream;
                
                // Add capture button if it doesn't exist
                let captureBtn = document.getElementById('capture-btn');
                if (!captureBtn) {
                    captureBtn = document.createElement('button');
                    captureBtn.id = 'capture-btn';
                    captureBtn.className = 'btn-primary';
                    captureBtn.textContent = '📸 Capture & Process';
                    captureBtn.style.marginTop = '12px';
                    captureBtn.onclick = () => simulateAadharDetection();
                    scannerContainer.appendChild(captureBtn);
                }
                
                window.keralaHealthApp.showNotification('Camera ready - position Aadhaar card in frame', 'info');
            })
            .catch(error => {
                console.error('Camera access error:', error);
                window.keralaHealthApp.showNotification('Camera access denied. Please allow camera access.', 'error');
                stopAadharScan();
            });
    } else {
        // Fallback for browsers without camera support
        window.keralaHealthApp.showNotification('Camera not supported. Using file upload instead.', 'info');
        uploadAadharPhoto();
    }
}

function stopAadharScan() {
    const scannerContainer = document.getElementById('scanner-container');
    const scanBtn = document.getElementById('scan-btn');
    
    if (currentStream) {
        currentStream.getTracks().forEach(track => track.stop());
        currentStream = null;
    }
    
    scannerContainer.classList.add('hidden');
    scanBtn.textContent = '📷 Scan Aadhar Card';
    scanBtn.onclick = startAadharScan;
    scanningActive = false;
}

function simulateAadharDetection() {
    // Simulate successful OCR detection
    const sampleNames = ['राजेश कुमार', 'प्रिया शर्मा', 'अमित पटेल', 'सुनीता देवी', 'रमेश गुप्ता'];
    const detectedName = sampleNames[Math.floor(Math.random() * sampleNames.length)];
    const detectedAadhar = Math.floor(100000000000 + Math.random() * 900000000000).toString().replace(/(\d{4})(\d{4})(\d{4})/, '$1 $2 $3');
    
    // Close camera modal
    document.querySelector('.modal')?.remove();
    document.body.style.overflow = '';
    
    // Show processing message
    window.keralaHealthApp.showNotification('Processing Aadhaar card...', 'info');
    
    setTimeout(() => {
        document.getElementById('detected-name').textContent = detectedName;
        document.getElementById('detected-aadhar').textContent = detectedAadhar;
        
        // Show result
        document.getElementById('scan-result').classList.remove('hidden');
        document.getElementById('aadhar-next').disabled = false;
        
        window.keralaHealthApp.showNotification('Aadhaar card scanned successfully!', 'success');
        if (window.keralaHealthApp.hapticFeedback) {
            window.keralaHealthApp.hapticFeedback('medium');
        }
        
        // Store extracted data
        const userData = JSON.parse(localStorage.getItem('temp-registration') || '{}');
        userData.aadharName = detectedName;
        userData.aadharNumber = detectedAadhar;
        localStorage.setItem('temp-registration', JSON.stringify(userData));
        
    }, 1500);
}



function generateABHA() {
    const abhaId = '12-' + Math.floor(1000 + Math.random() * 9000) + '-' + 
                   Math.floor(1000 + Math.random() * 9000) + '-' + 
                   Math.floor(1000 + Math.random() * 9000);
    
    document.getElementById('abha-id').value = abhaId;
    window.keralaHealthApp.showNotification('ABHA ID generated!', 'success');
}

function uploadAadharPhoto() {
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = 'image/*';
    fileInput.capture = 'environment';
    
    fileInput.onchange = function(e) {
        const file = e.target.files[0];
        if (file) {
            window.keralaHealthApp.showNotification('Processing Aadhar image...', 'info');
            setTimeout(() => {
                simulateAadharDetection();
            }, 2000);
        }
    };
    
    fileInput.click();
}

function validateManualAadhar() {
    const aadharInput = document.getElementById('manual-aadhar');
    const aadharNumber = aadharInput.value.trim();
    
    // Validate Aadhar number format (12 digits)
    if (!/^[0-9]{12}$/.test(aadharNumber)) {
        window.keralaHealthApp.showNotification('Please enter a valid 12-digit Aadhar number', 'error');
        return;
    }
    
    // Show processing message
    window.keralaHealthApp.showNotification('Validating Aadhar number...', 'info');
    
    // Simulate validation process
    setTimeout(() => {
        // Mock successful validation
        const detectedName = 'Manual Entry User';
        const detectedAadhar = aadharNumber.replace(/(\d{4})(\d{4})(\d{4})/, '$1 $2 $3');
        
        document.getElementById('detected-name').textContent = detectedName;
        document.getElementById('detected-aadhar').textContent = detectedAadhar;
        document.getElementById('scan-result').classList.remove('hidden');
        document.getElementById('aadhar-next').disabled = false;
        
        // Store extracted data
        const userData = JSON.parse(localStorage.getItem('temp-registration') || '{}');
        userData.aadharName = detectedName;
        userData.aadharNumber = detectedAadhar;
        localStorage.setItem('temp-registration', JSON.stringify(userData));
        
        window.keralaHealthApp.showNotification('Aadhar number validated successfully!', 'success');
        window.keralaHealthApp.hapticFeedback('medium');
        
        // Clear the input
        aadharInput.value = '';
    }, 1500);
}

function skipAadharVerification() {
    // Allow user to skip Aadhar verification
    document.getElementById('detected-name').textContent = 'Verification Skipped';
    document.getElementById('detected-aadhar').textContent = 'Not Provided';
    document.getElementById('scan-result').classList.remove('hidden');
    document.getElementById('aadhar-next').disabled = false;
    
    const userData = JSON.parse(localStorage.getItem('temp-registration') || '{}');
    userData.aadharName = 'Not Verified';
    userData.aadharNumber = 'Not Provided';
    localStorage.setItem('temp-registration', JSON.stringify(userData));
    
    window.keralaHealthApp.showNotification('Aadhar verification skipped', 'info');
}

function toggleRoleFields() {
    const role = document.getElementById('reg-role').value;
    const emailField = document.getElementById('reg-email');
    const hospitalField = document.getElementById('reg-hospital');
    const languageField = document.getElementById('reg-language');
    const abhaField = document.getElementById('abha-id');
    const generateAbhaBtn = document.getElementById('generate-abha-btn');
    const step3Title = document.getElementById('step3-title');
    const step3Desc = document.getElementById('step3-desc');
    
    if (role === 'supervisor') {
        // Supervisor: Only name, phone, password, Aadhaar scan
        emailField.style.display = 'none';
        hospitalField.style.display = 'none';
        languageField.style.display = 'none';
        hospitalField.required = false;
        emailField.required = false;
        languageField.required = false;
        if (abhaField) abhaField.style.display = 'none';
        if (generateAbhaBtn) generateAbhaBtn.style.display = 'none';
        if (step3Title) step3Title.textContent = 'Complete Registration';
        if (step3Desc) step3Desc.textContent = 'Finalize your administrator registration';
    } else if (role === 'doctor') {
        emailField.style.display = 'none';
        hospitalField.style.display = 'block';
        languageField.style.display = 'none';
        hospitalField.required = true;
        emailField.required = false;
        languageField.required = false;
        if (abhaField) abhaField.style.display = 'none';
        if (generateAbhaBtn) generateAbhaBtn.style.display = 'none';
        if (step3Title) step3Title.textContent = 'Complete Registration';
        if (step3Desc) step3Desc.textContent = 'Finalize your doctor registration';
    } else {
        // Patient: All fields
        emailField.style.display = 'block';
        hospitalField.style.display = 'none';
        languageField.style.display = 'block';
        hospitalField.required = false;
        emailField.required = false;
        languageField.required = true;
        if (abhaField) abhaField.style.display = 'block';
        if (generateAbhaBtn) generateAbhaBtn.style.display = 'block';
        if (step3Title) step3Title.textContent = 'ABHA ID Integration';
        if (step3Desc) step3Desc.textContent = 'Link your Ayushman Bharat Health Account';
    }
}

async function completeRegistration() {
    const role = document.getElementById('reg-role').value;
    const name = document.getElementById('reg-name').value;
    const phone = document.getElementById('reg-phone').value;
    const password = document.getElementById('reg-password').value;
    const email = document.getElementById('reg-email').value;
    const hospital = document.getElementById('reg-hospital').value;
    const language = document.getElementById('reg-language').value;
    const abhaId = document.getElementById('abha-id').value;
    
    // Get Aadhar data from temp storage
    const tempData = JSON.parse(localStorage.getItem('temp-registration') || '{}');
    
    // Basic validation for all roles
    if (!role || !name || !phone || !password) {
        window.keralaHealthApp.showNotification('Please fill required fields', 'error');
        return;
    }
    
    // Role-specific validation
    if (role === 'doctor' && !hospital) {
        window.keralaHealthApp.showNotification('Hospital name is required for doctors', 'error');
        return;
    }
    
    if (role === 'patient' && !language) {
        window.keralaHealthApp.showNotification('Language selection is required for patients', 'error');
        return;
    }
    
    const registrationData = {
        role: role,
        name: name,
        phone: phone,
        email: (role === 'doctor' || role === 'supervisor') ? '' : (email || ''),
        hospital: hospital || '',
        aadharNumber: parseInt(tempData.aadharNumber?.replace(/\s/g, '') || Math.floor(Math.random() * 900000000000) + 100000000000),
        abhaId: (role === 'doctor' || role === 'supervisor') ? '' : (abhaId || ''),
        password: password
    };
    
    try {
        window.keralaHealthApp.showNotification('Creating account...', 'info');
        
        const response = await fetch('/api/auth/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(registrationData)
        });
        
        const result = await response.json();
        
        if (response.ok) {
            const user = {
                id: 'user_' + Date.now(),
                name: name,
                phone: phone,
                email: email,
                language: language,
                role: 'patient',
                aadharName: tempData.aadharName || name,
                aadharNumber: tempData.aadharNumber || 'Not provided',
                abhaId: abhaId || '',
                verified: tempData.aadharName !== 'Not Verified',
                createdAt: new Date().toISOString()
            };
            
            localStorage.setItem('kerala-health-user', JSON.stringify(user));
            localStorage.removeItem('temp-registration');
            window.keralaHealthApp.currentUser = user;
            window.keralaHealthApp.currentRole = 'patient';
            window.keralaHealthApp.closeModal('auth-modal');
            document.getElementById('auth-check').style.display = 'none';
            window.keralaHealthApp.updateRoleBasedUI('patient');
            window.keralaHealthApp.loadUserProfile(user);
            window.keralaHealthApp.showView('dashboard');
            window.keralaHealthApp.showNotification('Registration completed successfully! Please login with your credentials.', 'success');
            
            // Switch to login form
            showLoginForm();
            
            // Pre-fill phone number and role
            document.getElementById('login-phone').value = phone;
            document.getElementById('login-role').value = role;
        } else {
            window.keralaHealthApp.showNotification(result.error || 'Registration failed', 'error');
        }
        
    } catch (error) {
        console.error('Registration error:', error);
        window.keralaHealthApp.showNotification('Network error. Please try again.', 'error');
    }
}

function showQRCard() {
    window.keralaHealthApp.showQRCard();
}

function downloadCard() {
    window.keralaHealthApp.downloadCard();
}

function toggleEditProfile() {
    const profileInfo = document.getElementById('profile-info');
    const profileEdit = document.getElementById('profile-edit');
    const editBtn = document.getElementById('edit-profile-btn');
    
    if (profileEdit.style.display === 'none') {
        // Load current values
        document.getElementById('edit-name').value = document.getElementById('profile-name').textContent;
        document.getElementById('edit-phone').value = document.getElementById('profile-phone').textContent;
        
        const user = JSON.parse(localStorage.getItem('kerala-health-user') || '{}');
        
        // Show/hide edit fields based on role
        const editAbha = document.getElementById('edit-abha');
        const editLanguage = document.getElementById('edit-language');
        const editHospital = document.getElementById('edit-hospital');
        
        if (user.role === 'patient') {
            editAbha.style.display = 'block';
            editLanguage.style.display = 'block';
            editHospital.style.display = 'none';
            editAbha.value = document.getElementById('profile-abha')?.textContent || '';
            editLanguage.value = user.language || 'en';
        } else if (user.role === 'doctor') {
            editAbha.style.display = 'none';
            editLanguage.style.display = 'none';
            editHospital.style.display = 'block';
            editHospital.value = user.hospital || '';
        } else if (user.role === 'supervisor') {
            editAbha.style.display = 'none';
            editLanguage.style.display = 'none';
            editHospital.style.display = 'none';
        }
        
        profileInfo.style.display = 'none';
        profileEdit.style.display = 'block';
        editBtn.textContent = 'Cancel';
        editBtn.onclick = cancelEditProfile;
    } else {
        cancelEditProfile();
    }
}

function cancelEditProfile() {
    document.getElementById('profile-info').style.display = 'block';
    document.getElementById('profile-edit').style.display = 'none';
    document.getElementById('edit-profile-btn').textContent = 'Edit Profile';
    document.getElementById('edit-profile-btn').onclick = toggleEditProfile;
}

async function saveProfile() {
    const name = document.getElementById('edit-name').value;
    const phone = document.getElementById('edit-phone').value;
    const abha = document.getElementById('edit-abha').value;
    const language = document.getElementById('edit-language').value;
    
    if (!name || !phone) {
        window.keralaHealthApp.showNotification('Name and phone are required', 'error');
        return;
    }
    
    try {
        const user = JSON.parse(localStorage.getItem('kerala-health-user') || '{}');
        
        const response = await fetch('/api/profile/update', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                aadhaar_number: user.aadhaar_number || user.id,
                name: name,
                phone: phone,
                abha_id: abha
            })
        });
        
        const result = await response.json();
        
        if (response.ok) {
            // Update display
            document.getElementById('profile-name').textContent = name;
            document.getElementById('profile-phone').textContent = phone;
            document.getElementById('profile-abha').textContent = abha;
            document.getElementById('profile-language').textContent = language;
            
            // Update localStorage
            user.name = name;
            user.phone = phone;
            user.abhaId = abha;
            user.language = language;
            localStorage.setItem('kerala-health-user', JSON.stringify(user));
            
            cancelEditProfile();
            window.keralaHealthApp.showNotification('Profile updated in database!', 'success');
        } else {
            window.keralaHealthApp.showNotification(result.error || 'Update failed', 'error');
        }
    } catch (error) {
        console.error('Profile update error:', error);
        window.keralaHealthApp.showNotification('Network error. Please try again.', 'error');
    }
}

function editProfile() {
    toggleEditProfile();
}

function logout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('kerala-health-user');
        window.keralaHealthApp.currentUser = null;
        window.keralaHealthApp.currentRole = 'patient';
        document.getElementById('auth-check').style.display = 'flex';
        window.keralaHealthApp.showNotification('Logged out successfully', 'success');
        // Reload page to clear all cached data
        setTimeout(() => window.location.reload(), 1000);
    }
}

// Global error handler - only log, don't show notifications during loading
window.addEventListener('error', (event) => {
    console.error('Global error:', event.error);
    // Don't show notifications automatically - let specific functions handle their own errors
});

// Handle unhandled promise rejections - only log
window.addEventListener('unhandledrejection', (event) => {
    console.error('Unhandled promise rejection:', event.reason);
    // Don't show notifications automatically - let specific functions handle their own errors
});

// Offline-First Data Management
class OfflineManager {
    constructor() {
        this.syncQueue = JSON.parse(localStorage.getItem('syncQueue') || '[]');
        this.isOnline = navigator.onLine;
        this.syncInProgress = false;
        this.init();
    }

    init() {
        this.updateSyncStatus();
        this.setupEventListeners();
        this.startBackgroundSync();
        this.updateQueueUI();
    }

    setupEventListeners() {
        window.addEventListener('online', () => {
            this.isOnline = true;
            this.updateSyncStatus();
            this.showNotification('Connection restored', 'success');
            this.processSyncQueue();
        });

        window.addEventListener('offline', () => {
            this.isOnline = false;
            this.updateSyncStatus();
            this.showNotification('Working offline', 'info');
        });
    }

    updateSyncStatus() {
        const syncStatus = document.getElementById('sync-status');
        
        if (this.syncInProgress) {
            syncStatus.className = 'sync-status syncing';
            syncStatus.innerHTML = '<span class="material-icons">sync</span>';
        } else if (this.isOnline) {
            syncStatus.className = 'sync-status online';
            syncStatus.innerHTML = '<span class="material-icons">cloud_done</span>';
        } else {
            syncStatus.className = 'sync-status offline';
            syncStatus.innerHTML = '<span class="material-icons">cloud_off</span>';
        }
    }

    addToQueue(type, data, action = 'create') {
        const queueItem = {
            id: Date.now(),
            type,
            action,
            data,
            timestamp: new Date().toISOString(),
            status: 'pending',
            retries: 0
        };
        
        this.syncQueue.push(queueItem);
        this.saveSyncQueue();
        this.updateQueueUI();
        
        if (this.isOnline) {
            this.processSyncQueue();
        }
        
        return queueItem.id;
    }

    async processSyncQueue() {
        if (!this.isOnline || this.syncInProgress || this.syncQueue.length === 0) {
            return;
        }

        this.syncInProgress = true;
        this.updateSyncStatus();

        const pendingItems = this.syncQueue.filter(item => item.status === 'pending');
        
        for (const item of pendingItems) {
            try {
                item.status = 'syncing';
                this.updateQueueUI();
                
                await this.syncItem(item);
                
                item.status = 'completed';
                this.removeFromQueue(item.id);
                
            } catch (error) {
                item.status = 'failed';
                item.retries++;
                item.error = error.message;
                
                if (item.retries >= 3) {
                    this.showNotification(`Sync failed: ${item.type}`, 'error');
                }
            }
        }

        this.syncInProgress = false;
        this.updateSyncStatus();
        this.saveSyncQueue();
        this.updateQueueUI();
        
        if (pendingItems.length > 0) {
            this.showNotification('Data synchronized', 'success');
        }
    }

    async syncItem(item) {
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        if (Math.random() < 0.1) {
            this.handleConflict(item);
            throw new Error('Data conflict detected');
        }
    }

    handleConflict(item) {
        const modal = document.getElementById('conflictModal');
        const localData = document.getElementById('localData');
        const serverData = document.getElementById('serverData');
        
        localData.innerHTML = `<pre>${JSON.stringify(item.data, null, 2)}</pre>`;
        serverData.innerHTML = `<pre>${JSON.stringify({...item.data, serverModified: true}, null, 2)}</pre>`;
        
        modal.classList.remove('hidden');
        modal.classList.add('active');
        
        window.currentConflictItem = item;
    }

    removeFromQueue(id) {
        this.syncQueue = this.syncQueue.filter(item => item.id !== id);
        this.saveSyncQueue();
        this.updateQueueUI();
    }

    saveSyncQueue() {
        localStorage.setItem('syncQueue', JSON.stringify(this.syncQueue));
    }

    updateQueueUI() {
        const uploadQueue = document.getElementById('uploadQueue');
        const downloadQueue = document.getElementById('downloadQueue');
        const queueCount = document.getElementById('queueCount');
        
        if (!uploadQueue || !downloadQueue || !queueCount) return;
        
        const uploads = this.syncQueue.filter(item => item.action !== 'download');
        const downloads = this.syncQueue.filter(item => item.action === 'download');
        
        uploadQueue.innerHTML = uploads.length ? 
            uploads.map(item => this.createQueueItemHTML(item)).join('') :
            '<p class="text-center">No pending uploads</p>';
            
        downloadQueue.innerHTML = downloads.length ?
            downloads.map(item => this.createQueueItemHTML(item)).join('') :
            '<p class="text-center">No pending downloads</p>';
            
        const totalPending = this.syncQueue.filter(item => item.status === 'pending').length;
        
        if (totalPending > 0) {
            queueCount.textContent = totalPending;
            queueCount.classList.remove('hidden');
        } else {
            queueCount.classList.add('hidden');
        }
    }

    createQueueItemHTML(item) {
        return `
            <div class="queue-item">
                <div class="queue-item-info">
                    <div>${item.type}</div>
                    <div style="font-size: 12px; color: #666;">${new Date(item.timestamp).toLocaleTimeString()}</div>
                </div>
                <div class="queue-item-status ${item.status}">${item.status}</div>
            </div>
        `;
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `sync-notification ${type}`;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        setTimeout(() => notification.classList.add('show'), 100);
        
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => document.body.removeChild(notification), 300);
        }, 3000);
    }

    startBackgroundSync() {
        setInterval(() => {
            if (this.isOnline && this.syncQueue.length > 0) {
                this.processSyncQueue();
            }
        }, 30000);
    }

    getStorageUsage() {
        let totalSize = 0;
        let patientSize = 0;
        let cacheSize = 0;
        
        for (let key in localStorage) {
            if (localStorage.hasOwnProperty(key)) {
                const size = localStorage[key].length;
                totalSize += size;
                
                if (key.startsWith('patient_') || key.startsWith('health_')) {
                    patientSize += size;
                } else if (key.startsWith('cache_')) {
                    cacheSize += size;
                }
            }
        }
        
        return {
            total: this.formatBytes(totalSize),
            patient: this.formatBytes(patientSize),
            cache: this.formatBytes(cacheSize)
        };
    }

    formatBytes(bytes) {
        if (bytes === 0) return '0 B';
        const k = 1024;
        const sizes = ['B', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
    }

    clearCache() {
        for (let key in localStorage) {
            if (key.startsWith('cache_')) {
                localStorage.removeItem(key);
            }
        }
        this.showNotification('Cache cleared', 'success');
        this.updateStorageUI();
    }

    clearAllData() {
        if (confirm('Are you sure you want to clear all data? This cannot be undone.')) {
            localStorage.clear();
            this.syncQueue = [];
            this.showNotification('All data cleared', 'info');
            this.updateStorageUI();
            this.updateQueueUI();
        }
    }

    updateStorageUI() {
        const usage = this.getStorageUsage();
        const totalStorage = document.getElementById('totalStorage');
        const patientStorage = document.getElementById('patientStorage');
        const cacheStorage = document.getElementById('cacheStorage');
        
        if (totalStorage) totalStorage.textContent = usage.total;
        if (patientStorage) patientStorage.textContent = usage.patient;
        if (cacheStorage) cacheStorage.textContent = usage.cache;
    }
}

// Global functions for UI interactions
function toggleQueuePanel() {
    const panel = document.getElementById('queuePanel');
    if (panel) {
        panel.classList.toggle('open');
    }
}

function closeConflictModal() {
    const modal = document.getElementById('conflictModal');
    if (modal) {
        modal.classList.remove('active');
        modal.classList.add('hidden');
    }
}

function resolveConflict(choice) {
    const item = window.currentConflictItem;
    if (!item) return;
    
    if (choice === 'local') {
        window.offlineManager.removeFromQueue(item.id);
    } else {
        item.data = {...item.data, serverModified: true};
        item.status = 'pending';
    }
    
    closeConflictModal();
    window.offlineManager.showNotification(`Conflict resolved: ${choice} version kept`, 'success');
}

function openStorageModal() {
    const modal = document.getElementById('storageModal');
    if (modal && window.offlineManager) {
        window.offlineManager.updateStorageUI();
        modal.classList.remove('hidden');
        modal.classList.add('active');
    }
}

function closeStorageModal() {
    const modal = document.getElementById('storageModal');
    if (modal) {
        modal.classList.remove('active');
        modal.classList.add('hidden');
    }
}

function clearCache() {
    if (window.offlineManager) {
        window.offlineManager.clearCache();
    }
}

function clearAllData() {
    if (window.offlineManager) {
        window.offlineManager.clearAllData();
    }
}

// Vital Signs Management
class VitalSignsManager {
    constructor() {
        this.currentVitals = null;
        this.vitalsHistory = [];
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadLatestVitals();
    }

    setupEventListeners() {
        const form = document.getElementById('vital-signs-form');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.saveVitalSigns();
            });
        }
    }

    async loadLatestVitals() {
        try {
            const user = JSON.parse(localStorage.getItem('kerala-health-user') || '{}');
            const aadhaarnum = user.aadharNumber || user.aadhaar_number || '123456789012';

            // Check for real-time updates from doctors first
            const patientUpdates = JSON.parse(localStorage.getItem('patient-vital-updates') || '{}');
            if (patientUpdates[aadhaarnum]) {
                const realtimeVitals = patientUpdates[aadhaarnum];
                this.currentVitals = {
                    bloodPressure: realtimeVitals.bloodPressure,
                    heartRate: realtimeVitals.heartRate,
                    weight: realtimeVitals.weight
                };
                
                // Show notification about new vitals
                if (window.keralaHealthApp) {
                    window.keralaHealthApp.showNotification('Your vital signs have been updated by your doctor', 'info');
                }
                
                // Clear the update after showing
                delete patientUpdates[aadhaarnum];
                localStorage.setItem('patient-vital-updates', JSON.stringify(patientUpdates));
            } else {
                // Load from database
                const response = await fetch(`/api/vital-signs/${aadhaarnum}`);

                if (response.ok) {
                    const vitals = await response.json();
                    this.vitalsHistory = vitals;
                    if (vitals.length > 0) {
                        const latest = vitals[0];
                        this.currentVitals = {
                            bloodPressure: `${latest['Blood Pressure Upper Range'] || '--'}/${latest['Blood Pressure Lower Range'] || '--'}`,
                            heartRate: latest['Heart Rate'] || '--',
                            weight: latest['Weight'] || '--'
                        };
                    }
                }
            }
        } catch (error) {
            console.error('Error loading vitals:', error);
        }
        
        this.setDefaultVitals();
        this.updateDashboardVitals();
    }

    setDefaultVitals() {
        if (!this.currentVitals) {
            this.currentVitals = {
                bloodPressure: '120/80',
                heartRate: 72,
                temperature: 98.6,
                weight: 70
            };
        }
    }

    updateDashboardVitals() {
        const bpDisplay = document.getElementById('bp-display');
        const hrDisplay = document.getElementById('hr-display');
        const tempDisplay = document.getElementById('temp-display');
        const weightDisplay = document.getElementById('weight-display');

        if (bpDisplay) {
            bpDisplay.textContent = this.currentVitals.bloodPressure || '--/--';
            this.updateVitalStatus('bp', this.currentVitals.bloodPressure);
        }

        if (hrDisplay) {
            hrDisplay.textContent = this.currentVitals.heartRate || '--';
            this.updateVitalStatus('hr', this.currentVitals.heartRate);
        }

        if (tempDisplay) {
            tempDisplay.textContent = this.currentVitals.temperature ? `${this.currentVitals.temperature}°` : '--°';
            this.updateVitalStatus('temp', this.currentVitals.temperature);
        }

        if (weightDisplay) {
            weightDisplay.textContent = this.currentVitals.weight ? `${this.currentVitals.weight}kg` : '--kg';
            this.updateVitalStatus('weight', this.currentVitals.weight);
        }
    }

    updateVitalStatus(type, value) {
        const statusElement = document.getElementById(`${type}-status`);
        if (!statusElement || !value) return;

        let status = 'normal';
        let statusText = 'Normal';

        switch (type) {
            case 'bp':
                const [systolic, diastolic] = value.split('/').map(Number);
                if (systolic > 140 || diastolic > 90) {
                    status = 'critical';
                    statusText = 'High';
                } else if (systolic < 90 || diastolic < 60) {
                    status = 'warning';
                    statusText = 'Low';
                }
                break;
            case 'hr':
                if (value > 100) {
                    status = 'warning';
                    statusText = 'High';
                } else if (value < 60) {
                    status = 'warning';
                    statusText = 'Low';
                }
                break;
            case 'temp':
                if (value > 100.4) {
                    status = 'critical';
                    statusText = 'High';
                } else if (value < 97) {
                    status = 'warning';
                    statusText = 'Low';
                }
                break;
        }

        statusElement.className = `vital-status ${status}`;
        statusElement.textContent = statusText;
    }

    async saveVitalSigns() {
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
                oxygen_saturation: parseInt(document.getElementById('oxygen-saturation').value) || null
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
                const user = JSON.parse(localStorage.getItem('kerala-health-user') || '{}');
                if (user.role === 'doctor') {
                    window.keralaHealthApp.showNotification(`Vital signs recorded for patient ${aadhaarnum}`, 'success');
                    // Update patient's vitals in real-time
                    this.updatePatientVitals(aadhaarnum);
                } else {
                    window.keralaHealthApp.showNotification('Vital signs saved!', 'success');
                    // Only update dashboard for patients
                    this.updateDashboardWithSavedVitals(formData);
                }
                
                this.clearForm();
                this.closeVitalSignsModal();
            } else {
                window.keralaHealthApp.showNotification(result.error || 'Error saving vitals', 'error');
            }
            
        } catch (error) {
            console.error('Error saving vitals:', error);
            window.keralaHealthApp.showNotification('Network error. Please try again.', 'error');
        }
    }

    clearForm() {
        document.getElementById('vital-signs-form').reset();
    }

    closeVitalSignsModal() {
        const modal = document.getElementById('vital-signs-modal');
        if (modal) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    }
    
    updateDashboardWithSavedVitals(formData) {
        // Immediately update dashboard with the values just saved
        const bpDisplay = document.getElementById('bp-display');
        const hrDisplay = document.getElementById('hr-display');
        const weightDisplay = document.getElementById('weight-display');

        if (bpDisplay && formData.bp_systolic && formData.bp_diastolic) {
            bpDisplay.textContent = `${formData.bp_systolic}/${formData.bp_diastolic}`;
            this.updateVitalStatus('bp', `${formData.bp_systolic}/${formData.bp_diastolic}`);
        }

        if (hrDisplay && formData.heart_rate) {
            hrDisplay.textContent = formData.heart_rate;
            this.updateVitalStatus('hr', formData.heart_rate);
        }

        if (weightDisplay && formData.weight) {
            weightDisplay.textContent = `${formData.weight}kg`;
            this.updateVitalStatus('weight', formData.weight);
        }
        
        // Store the current vitals for future reference
        this.currentVitals = {
            bloodPressure: formData.bp_systolic && formData.bp_diastolic ? `${formData.bp_systolic}/${formData.bp_diastolic}` : this.currentVitals.bloodPressure,
            heartRate: formData.heart_rate || this.currentVitals.heartRate,
            weight: formData.weight || this.currentVitals.weight
        };
    }
    
    // Function to update patient vitals in real-time (for when doctor records vitals)
    async updatePatientVitals(patientAadhaar) {
        try {
            const response = await fetch(`/api/vital-signs/${patientAadhaar}`);
            if (response.ok) {
                const vitals = await response.json();
                if (vitals.length > 0) {
                    const latest = vitals[0];
                    // Store updated vitals for this patient
                    const patientVitals = {
                        aadhaar: patientAadhaar,
                        bloodPressure: `${latest['Blood Pressure Upper Range'] || '--'}/${latest['Blood Pressure Lower Range'] || '--'}`,
                        heartRate: latest['Heart Rate'] || '--',
                        weight: latest['Weight'] || '--',
                        lastUpdated: new Date().toISOString()
                    };
                    
                    // Store in localStorage for patient to see when they login
                    const patientUpdates = JSON.parse(localStorage.getItem('patient-vital-updates') || '{}');
                    patientUpdates[patientAadhaar] = patientVitals;
                    localStorage.setItem('patient-vital-updates', JSON.stringify(patientUpdates));
                    
                    console.log(`Vitals updated for patient ${patientAadhaar}:`, patientVitals);
                }
            }
        } catch (error) {
            console.error('Error updating patient vitals:', error);
        }
    }
}

// Global vital signs functions
function showVitalSignsModal() {
    const modal = document.getElementById('vital-signs-modal');
    if (modal) {
        modal.classList.add('active');
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        
        // If doctor, show patient Aadhaar input
        const user = JSON.parse(localStorage.getItem('kerala-health-user') || '{}');
        if (user.role === 'doctor') {
            const patientAadhaarField = document.getElementById('patient-aadhaar-field');
            if (patientAadhaarField) {
                patientAadhaarField.style.display = 'block';
            }
        }
    }
}

function showViewRecordsModal() {
    try {
        const modal = document.getElementById('view-records-modal');
        if (modal) {
            // Ensure modal is properly reset before showing
            modal.classList.remove('active');
            modal.style.display = 'none';
            
            // Clear any existing content first
            const recordsDisplay = document.getElementById('patient-records-display');
            if (recordsDisplay) {
                recordsDisplay.innerHTML = '';
            }
            
            // Reset aadhaar input
            const aadhaarInput = document.getElementById('records-patient-aadhaar');
            if (aadhaarInput) {
                aadhaarInput.value = '';
            }
            
            // Small delay to ensure cleanup is complete
            setTimeout(() => {
                modal.classList.add('active');
                modal.style.display = 'flex';
                document.body.style.overflow = 'hidden';
            }, 50);
        }
    } catch (error) {
        console.error('Error showing view records modal:', error);
    }
}

function closeViewRecordsModal() {
    try {
        const modal = document.getElementById('view-records-modal');
        if (modal) {
            modal.classList.remove('active');
            modal.style.display = 'none';
            
            // Clear any existing content
            const recordsDisplay = document.getElementById('patient-records-display');
            if (recordsDisplay) {
                recordsDisplay.innerHTML = '';
            }
            
            // Reset aadhaar input
            const aadhaarInput = document.getElementById('records-patient-aadhaar');
            if (aadhaarInput) {
                aadhaarInput.value = '';
            }
            
            // Restore body scroll
            document.body.style.overflow = '';
            document.body.style.position = '';
            document.body.style.height = '';
        }
    } catch (error) {
        console.error('Error closing view records modal:', error);
        // Fallback cleanup
        document.body.style.overflow = '';
    }
}

function enterAadhaarForRecords() {
    const input = document.getElementById('records-patient-aadhaar');
    if (input) {
        input.focus();
    }
}

function loadPatientRecords() {
    const aadhaarInput = document.getElementById('records-patient-aadhaar');
    const recordsDisplay = document.getElementById('patient-records-display');
    
    if (!aadhaarInput.value) {
        window.keralaHealthApp.showNotification('Please scan or enter patient Aadhaar first', 'error');
        return;
    }
    
    // Mock patient records display
    recordsDisplay.innerHTML = `
        <div class="patient-info-header">
            <h4>Patient Records</h4>
            <p>Aadhaar: ${aadhaarInput.value}</p>
        </div>
        <div class="records-sections">
            <div class="record-section">
                <h5>Recent Vital Signs</h5>
                <p>BP: 120/80 mmHg | HR: 72 bpm | Weight: 70 kg</p>
            </div>
            <div class="record-section">
                <h5>Recent Prescriptions</h5>
                <p>Paracetamol 500mg - Take twice daily</p>
            </div>
            <div class="record-section">
                <h5>Medical History</h5>
                <p>No significant medical history</p>
            </div>
        </div>
    `;
}

function showPrescriptionModal() {
    const modal = document.getElementById('prescription-modal');
    if (modal) {
        modal.classList.add('active');
        modal.style.display = 'flex';
        
        // Allow scrolling for prescription modal
        document.body.style.overflow = 'auto';
        modal.style.overflowY = 'auto';
        modal.style.webkitOverflowScrolling = 'touch';
        
        // Set minimum follow-up date to tomorrow
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        document.getElementById('prescription-followup').min = tomorrow.toISOString().split('T')[0];
    }
}

function closePrescriptionModal() {
    const modal = document.getElementById('prescription-modal');
    if (modal) {
        modal.classList.remove('active');
        modal.style.display = 'none';
        document.body.style.overflow = '';
        
        // Reset form and button states
        const form = document.getElementById('prescription-form');
        if (form) {
            form.reset();
        }
        
        // Reset Aadhaar button
        const button = document.querySelector('#prescription-modal .prescription-input-group button');
        if (button) {
            button.textContent = '📝 Enter Patient Aadhaar';
            button.classList.remove('success');
            button.style.background = '';
            button.style.color = '';
            button.style.borderColor = '';
        }
        
        // Clear hidden field
        const aadhaarField = document.getElementById('prescription-patient-aadhaar');
        if (aadhaarField) {
            aadhaarField.value = '';
        }
    }
}

// Prescription Management
function enterAadhaarForPrescription() {
    const input = document.getElementById('prescription-patient-aadhaar');
    if (input) {
        input.focus();
    }
}

function showFileUploadOption(context) {
    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>📄 Upload Aadhaar Card</h3>
                <button class="close-btn" onclick="this.closest('.modal').remove(); document.body.style.overflow = '';">
                    <span class="material-icons">close</span>
                </button>
            </div>
            <div class="modal-body" style="text-align: center;">
                <p>Take a photo or select an image of the Aadhaar card</p>
                <input type="file" id="aadhaar-file" accept="image/*" capture="environment" style="display: none;">
                <div style="display: flex; gap: 12px; justify-content: center; margin: 20px 0;">
                    <button class="btn-primary" onclick="document.getElementById('aadhaar-file').click()">📷 Take Photo</button>
                    <button class="btn-secondary" onclick="selectAadhaarFile()">📁 Choose File</button>
                </div>
                <div id="upload-status" style="display: none; margin-top: 16px;">
                    <p>🔄 Processing image...</p>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
    
    // Handle file selection
    document.getElementById('aadhaar-file').onchange = function(e) {
        if (e.target.files[0]) {
            processAadhaarFile(e.target.files[0], context);
        }
    };
}

function selectAadhaarFile() {
    const input = document.getElementById('aadhaar-file');
    input.removeAttribute('capture');
    input.click();
}

async function processAadhaarFile(file, context) {
    try {
        document.getElementById('upload-status').style.display = 'block';
        
        const formData = new FormData();
        formData.append('image', file);
        
        const response = await fetch('/api/scan-aadhaar-image', {
            method: 'POST',
            body: formData
        });
        
        const result = await response.json();
        
        if (response.ok && result.success && result.aadhaar_number) {
            const checkResponse = await fetch(`/api/check-aadhaar/${result.aadhaar_number.replace(/\s/g, '')}`);
            const checkResult = await checkResponse.json();
            
            if (checkResult.registered) {
                if (context === 'prescription') {
                    document.getElementById('prescription-patient-aadhaar').value = result.aadhaar_number;
                    document.getElementById('prescription-patient-name').value = checkResult.name;
                }
                
                document.querySelector('.modal').remove();
                document.body.style.overflow = '';
                window.keralaHealthApp.showNotification(`✅ Patient found: ${checkResult.name}`, 'success');
            } else {
                window.keralaHealthApp.showNotification(`❌ Aadhaar ${result.aadhaar_number} not registered`, 'error');
            }
        } else {
            // Show manual input instead of error
            document.querySelector('.modal').remove();
            document.body.style.overflow = '';
            showManualAadhaarInput(context);
        }
    } catch (error) {
        console.error('Processing error:', error);
        document.querySelector('.modal').remove();
        document.body.style.overflow = '';
        showManualAadhaarInput(context);
    }
}

function showAadhaarCameraModal(stream, context) {
    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.innerHTML = `
        <div class="modal-content" style="max-width: 600px;">
            <div class="modal-header">
                <h3>📷 Scan Aadhaar Card</h3>
                <button class="close-btn" onclick="stopAadhaarCamera()">
                    <span class="material-icons">close</span>
                </button>
            </div>
            <div class="modal-body" style="text-align: center;">
                <video id="aadhaar-camera" autoplay playsinline style="width: 100%; max-width: 500px; border-radius: 8px; background: #000;"></video>
                <div style="margin: 16px 0; padding: 12px; background: #e3f2fd; border-radius: 8px;">
                    <p style="margin: 0; color: #1976d2;">📄 Position Aadhaar card clearly in frame</p>
                    <p style="margin: 8px 0 0 0; font-size: 14px; color: #666;">Click capture when card is visible</p>
                </div>
                <div style="display: flex; gap: 12px; justify-content: center;">
                    <button class="btn-secondary" onclick="stopAadhaarCamera()">Cancel</button>
                    <button class="btn-primary" onclick="captureAadhaar('${context}')">📸 Capture & Scan</button>
                </div>
                <div id="scan-status" style="margin-top: 16px; display: none;">
                    <p>🔄 Processing image with AI...</p>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
    
    // Connect stream to video
    const video = document.getElementById('aadhaar-camera');
    if (video) {
        video.srcObject = stream;
        window.currentAadhaarStream = stream;
    }
}

async function captureAadhaar(context) {
    const video = document.getElementById('aadhaar-camera');
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    // Set canvas size to video size
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    
    // Draw current video frame to canvas
    ctx.drawImage(video, 0, 0);
    
    // Convert to blob
    canvas.toBlob(async (blob) => {
        try {
            document.getElementById('scan-status').style.display = 'block';
            
            // Create form data for upload
            const formData = new FormData();
            formData.append('image', blob, 'aadhaar.jpg');
            
            // Send to AI processing endpoint
            const response = await fetch('/api/scan-aadhaar-image', {
                method: 'POST',
                body: formData
            });
            
            const result = await response.json();
            
            if (response.ok && result.aadhaar_number) {
                // Check if Aadhaar is registered
                const checkResponse = await fetch(`/api/check-aadhaar/${result.aadhaar_number.replace(/\s/g, '')}`);
                const checkResult = await checkResponse.json();
                
                if (checkResult.registered) {
                    // Fill the form fields
                    if (context === 'prescription') {
                        document.getElementById('prescription-patient-aadhaar').value = result.aadhaar_number;
                        document.getElementById('prescription-patient-name').value = checkResult.name || result.name;
                    } else if (context === 'vitals') {
                        document.getElementById('patient-aadhaar').value = result.aadhaar_number;
                    } else if (context === 'records') {
                        document.getElementById('records-patient-aadhaar').value = result.aadhaar_number;
                    }
                    
                    stopAadhaarCamera();
                    window.keralaHealthApp.showNotification(`✅ Patient found: ${checkResult.name}`, 'success');
                    
                    // Auto-load records if in records context
                    if (context === 'records') {
                        setTimeout(loadPatientRecords, 500);
                    }
                } else {
                    stopAadhaarCamera();
                    window.keralaHealthApp.showNotification(`❌ Aadhaar ${result.aadhaar_number} not registered in system`, 'error');
                }
            } else {
                // Show manual input instead of error
            document.querySelector('.modal')?.remove();
            document.body.style.overflow = '';
            showManualAadhaarInput(context);
            }
        } catch (error) {
            console.error('Scan processing error:', error);
            window.keralaHealthApp.showNotification('Scan processing failed. Please try again.', 'error');
        }
    }, 'image/jpeg', 0.8);
}

function stopAadhaarCamera() {
    if (window.currentAadhaarStream) {
        window.currentAadhaarStream.getTracks().forEach(track => track.stop());
        window.currentAadhaarStream = null;
    }
    document.querySelector('.modal')?.remove();
    document.body.style.overflow = '';
}

function processManualAadhar() {
    const aadharInput = document.getElementById('manual-aadhar-input');
    const nameInput = document.getElementById('manual-name-input');
    
    const aadharNumber = aadharInput.value.replace(/\s/g, '');
    const name = nameInput.value.trim();
    
    if (!aadharNumber || aadharNumber.length !== 12) {
        window.keralaHealthApp.showNotification('Please enter a valid 12-digit Aadhaar number', 'error');
        return;
    }
    
    if (!name) {
        window.keralaHealthApp.showNotification('Please enter your name', 'error');
        return;
    }
    
    // Process the manual entry
    const detectedName = name;
    const detectedAadhar = aadharInput.value;
    
    document.getElementById('detected-name').textContent = detectedName;
    document.getElementById('detected-aadhar').textContent = detectedAadhar;
    document.getElementById('scan-result').classList.remove('hidden');
    document.getElementById('aadhar-next').disabled = false;
    
    // Store extracted data
    const userData = JSON.parse(localStorage.getItem('temp-registration') || '{}');
    userData.aadharName = detectedName;
    userData.aadharNumber = detectedAadhar;
    localStorage.setItem('temp-registration', JSON.stringify(userData));
    
    window.keralaHealthApp.showNotification('Aadhaar details entered successfully!', 'success');
}

// Format Aadhaar input fields
function formatAadhaarInput(input) {
    input.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 12) value = value.slice(0, 12);
        e.target.value = value.replace(/(\d{4})(\d{4})(\d{4})/, '$1 $2 $3').trim();
    });
}

// Initialize Aadhaar input formatting when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Format all Aadhaar input fields
    const aadhaarInputs = [
        'prescription-patient-aadhaar',
        'records-patient-aadhaar', 
        'patient-aadhaar',
        'manual-aadhar-input'
    ];
    
    aadhaarInputs.forEach(id => {
        const input = document.getElementById(id);
        if (input) {
            formatAadhaarInput(input);
        }
    });
});

async function savePrescription() {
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
        
        const response = await fetch('/api/prescriptions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(prescriptionData)
        });
        
        const result = await response.json();
        
        if (response.ok) {
            window.keralaHealthApp.showNotification(`Prescription saved for patient ${patientName}`, 'success');
            document.getElementById('prescription-form').reset();
            // Clear the hidden aadhaar field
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

// Load health records for patient - enhanced version with real data
window.loadHealthRecordsSimple = async function() {
    console.log('=== LOAD HEALTH RECORDS SIMPLE CALLED ===');
    
    // First ensure we're on the health records view
    if (window.keralaHealthApp) {
        window.keralaHealthApp.showView('health-records');
    }
    
    setTimeout(async () => {
        const recordsList = document.getElementById('records-list');
        console.log('Looking for records-list element...', recordsList);
        
        if (!recordsList) {
            console.error('records-list element not found! Available elements:');
            console.log('All elements with id:', document.querySelectorAll('[id]'));
            return;
        }
        
        console.log('Found records-list element, loading real data...');
        
        try {
            const user = JSON.parse(localStorage.getItem('kerala-health-user') || '{}');
            let aadhaarnum = user.aadhaar_number || user.aadharNumber || user.id;
            
            if (typeof aadhaarnum === 'string') {
                aadhaarnum = aadhaarnum.replace(/\s/g, '');
            }
            aadhaarnum = String(aadhaarnum);
            
            console.log('Loading health records for Aadhaar:', aadhaarnum);
            
            // Load prescriptions
            const prescriptionResponse = await fetch(`/api/prescriptions/${aadhaarnum}`);
            let prescriptionsHTML = '';
            
            if (prescriptionResponse.ok) {
                const prescriptions = await prescriptionResponse.json();
                console.log('Loaded prescriptions:', prescriptions);
                
                if (prescriptions && prescriptions.length > 0) {
                    prescriptionsHTML = `
                        <h4 style="color: var(--kerala-green); margin-bottom: 16px;">📋 Your Prescriptions</h4>
                        ${prescriptions.slice(0, 3).map(prescription => `
                            <div class="record-item" style="background: #f8f9fa; padding: 16px; margin-bottom: 12px; border-radius: 8px; border-left: 4px solid var(--kerala-green);">
                                <div style="margin-bottom: 8px;"><strong>Doctor:</strong> ${prescription['Doctor Name'] || prescription.doctor_name || 'Dr. Unknown'}</div>
                                <div style="margin-bottom: 8px;"><strong>Diagnosis:</strong> ${prescription['Diagnosis'] || prescription.diagnosis || 'Not specified'}</div>
                                <div style="margin-bottom: 8px;"><strong>Medications:</strong> ${prescription['Medications'] || prescription.medications || 'Not specified'}</div>
                                <div style="font-size: 12px; color: #666;"><strong>Date:</strong> ${prescription['Prescribed Date'] || prescription.prescribed_date || 'Recent'}</div>
                            </div>
                        `).join('')}
                    `;
                } else {
                    prescriptionsHTML = `
                        <h4 style="color: var(--kerala-green); margin-bottom: 16px;">📋 Your Prescriptions</h4>
                        <div style="text-align: center; padding: 20px; color: #666; background: #f8f9fa; border-radius: 8px; margin-bottom: 12px;">
                            <p>No prescriptions found.</p>
                            <p style="font-size: 14px;">Prescriptions from your doctor will appear here.</p>
                        </div>
                    `;
                }
            } else {
                prescriptionsHTML = `
                    <h4 style="color: var(--kerala-green); margin-bottom: 16px;">📋 Your Prescriptions</h4>
                    <div style="text-align: center; padding: 20px; color: #f44336; background: #ffebee; border-radius: 8px; margin-bottom: 12px;">
                        <p>Unable to load prescriptions at this time.</p>
                    </div>
                `;
            }
            
            // Load vital signs
            const vitalsResponse = await fetch(`/api/vital-signs/${aadhaarnum}`);
            let vitalsHTML = '';
            
            if (vitalsResponse.ok) {
                const vitals = await vitalsResponse.json();
                console.log('Loaded vitals:', vitals);
                
                if (vitals && vitals.length > 0) {
                    const latest = vitals[0];
                    vitalsHTML = `
                        <h4 style="color: var(--kerala-green); margin: 20px 0 16px 0;">💓 Recent Vital Signs</h4>
                        <div class="record-item" style="background: #f8f9fa; padding: 16px; margin-bottom: 12px; border-radius: 8px; border-left: 4px solid var(--kerala-green);">
                            <div style="margin-bottom: 8px;"><strong>Blood Pressure:</strong> ${latest['Blood Pressure Upper Range'] || '--'}/${latest['Blood Pressure Lower Range'] || '--'} mmHg</div>
                            <div style="margin-bottom: 8px;"><strong>Heart Rate:</strong> ${latest['Heart Rate'] || '--'} bpm</div>
                            <div style="margin-bottom: 8px;"><strong>Weight:</strong> ${latest['Weight'] || '--'} kg</div>
                            <div style="margin-bottom: 8px;"><strong>Height:</strong> ${latest['Height'] || '--'} cm</div>
                            <div style="font-size: 12px; color: #666;"><strong>Recorded:</strong> Recently</div>
                        </div>
                    `;
                } else {
                    vitalsHTML = `
                        <h4 style="color: var(--kerala-green); margin: 20px 0 16px 0;">💓 Recent Vital Signs</h4>
                        <div style="text-align: center; padding: 20px; color: #666; background: #f8f9fa; border-radius: 8px; margin-bottom: 12px;">
                            <p>No vital signs recorded yet.</p>
                            <p style="font-size: 14px;">Your vital signs will appear here when recorded.</p>
                        </div>
                    `;
                }
            } else {
                vitalsHTML = `
                    <h4 style="color: var(--kerala-green); margin: 20px 0 16px 0;">💓 Recent Vital Signs</h4>
                    <div style="text-align: center; padding: 20px; color: #f44336; background: #ffebee; border-radius: 8px; margin-bottom: 12px;">
                        <p>Unable to load vital signs at this time.</p>
                    </div>
                `;
            }
            
            recordsList.innerHTML = prescriptionsHTML + vitalsHTML;
            console.log('Health records content updated successfully with real data!');
            
        } catch (error) {
            console.error('Error loading health records:', error);
            recordsList.innerHTML = `
                <div style="text-align: center; padding: 40px; color: #f44336;">
                    <p>Error loading health records.</p>
                    <p style="font-size: 14px;">${error.message}</p>
                </div>
            `;
        }
    }, 500);
};

// Override the conflicting function
window.loadHealthRecords = window.loadHealthRecordsSimple;

// Also define as regular function for compatibility
function loadHealthRecords() {
    return window.loadHealthRecordsSimple();
}

// Load prescriptions for patient
async function loadPrescriptions() {
    try {
        const user = JSON.parse(localStorage.getItem('kerala-health-user') || '{}');
        console.log('Loading prescriptions for user:', user);
        
        // Try multiple ways to get the Aadhaar number
        let aadhaarnum = user.aadhaar_number || user.aadharNumber || user.id;
        
        // If we have a string Aadhaar number, clean it
        if (typeof aadhaarnum === 'string') {
            aadhaarnum = aadhaarnum.replace(/\s/g, '');
        }
        
        // Convert to string for API call
        aadhaarnum = String(aadhaarnum);
        
        console.log('Using Aadhaar number for prescription lookup:', aadhaarnum);
        
        const response = await fetch(`/api/prescriptions/${aadhaarnum}`);
        console.log('Prescription API response status:', response.status);
        
        if (response.ok) {
            const prescriptions = await response.json();
            console.log('Prescriptions received:', prescriptions);
            const medicationsList = document.getElementById('medications-list');
            
            if (prescriptions && prescriptions.length > 0) {
                medicationsList.innerHTML = prescriptions.map((prescription, index) => `
                    <div class="prescription-item" style="background: #f8f9fa; padding: 16px; margin-bottom: 12px; border-radius: 8px; border-left: 4px solid var(--kerala-green);">
                        <div class="prescription-header" style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 12px;">
                            <h4 style="color: var(--kerala-green); margin: 0;">Prescription #${index + 1}</h4>
                            <span class="prescription-date" style="font-size: 12px; color: #666;">${prescription['Prescribed Date'] || prescription.prescribed_date || 'Recent'}</span>
                        </div>
                        <div class="prescription-content" style="display: grid; gap: 8px;">
                            <div><strong>Doctor:</strong> ${prescription['Doctor Name'] || prescription.doctor_name || 'Dr. Unknown'}</div>
                            <div><strong>Diagnosis:</strong> ${prescription['Diagnosis'] || prescription.diagnosis || 'Not specified'}</div>
                            <div><strong>Medications:</strong> ${prescription['Medications'] || prescription.medications || 'Not specified'}</div>
                            ${(prescription['Instructions'] || prescription.instructions) ? `<div><strong>Instructions:</strong> ${prescription['Instructions'] || prescription.instructions}</div>` : ''}
                            ${(prescription['Followup Date'] || prescription.followup_date) ? `<div><strong>Follow-up Date:</strong> ${prescription['Followup Date'] || prescription.followup_date}</div>` : ''}
                        </div>
                    </div>
                `).join('');
                console.log('Prescriptions displayed successfully');
            } else {
                console.log('No prescriptions found for user');
                medicationsList.innerHTML = `
                    <div style="text-align: center; padding: 40px; color: #666;">
                        <span class="material-icons" style="font-size: 48px; display: block; margin-bottom: 16px;">medication</span>
                        <p>No prescriptions found for your account.</p>
                        <p style="font-size: 14px; margin-top: 8px;">Prescriptions from your doctor will appear here.</p>
                    </div>
                `;
            }
        } else {
            console.error('Failed to load prescriptions, status:', response.status);
            document.getElementById('medications-list').innerHTML = `
                <div style="text-align: center; padding: 40px; color: #f44336;">
                    <p>Error loading prescriptions. Please try again later.</p>
                    <p style="font-size: 14px;">Status: ${response.status}</p>
                </div>
            `;
        }
    } catch (error) {
        console.error('Error loading prescriptions:', error);
        document.getElementById('medications-list').innerHTML = `
            <div style="text-align: center; padding: 40px; color: #f44336;">
                <p>Network error. Please check your connection.</p>
                <p style="font-size: 14px;">${error.message}</p>
            </div>
        `;
    }
}

function closeVitalSignsModal() {
    if (window.vitalSignsManager) {
        window.vitalSignsManager.closeVitalSignsModal();
    }
}

// Global function for View History button
window.showVitalHistoryModal = async function() {
    try {
        const modal = document.getElementById('vital-history-modal');
        if (modal) {
            modal.classList.add('active');
            modal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
            
            // Load and display vital signs history
            await loadVitalSignsHistory();
        }
    } catch (error) {
        console.error('Error showing vital history modal:', error);
        if (window.keralaHealthApp) {
            window.keralaHealthApp.showNotification('Error loading vital signs history', 'error');
        }
    }
};

// Also define as regular function for compatibility
async function showVitalHistoryModal() {
    return window.showVitalHistoryModal();
}

async function loadVitalSignsHistory() {
    try {
        // Get current user's Aadhaar number
        const user = JSON.parse(localStorage.getItem('kerala-health-user') || '{}');
        const aadhaarnum = user.aadhaar_number || user.aadharNumber || '123456789012';
        
        const response = await fetch(`/api/vital-signs/${aadhaarnum}`);
        
        if (response.ok) {
            const vitals = await response.json();
            const historyList = document.getElementById('vital-signs-list');
            
            if (vitals.length > 0) {
                historyList.innerHTML = vitals.map((vital, index) => `
                    <div class="vital-history-item" style="background: #f8f9fa; padding: 16px; margin-bottom: 12px; border-radius: 8px; border-left: 4px solid var(--kerala-green);">
                        <div class="vital-date" style="font-weight: 600; color: var(--kerala-green); margin-bottom: 8px;">Record ${index + 1}</div>
                        <div class="vital-data" style="display: grid; gap: 8px;">
                            <div style="display: flex; justify-content: space-between;"><strong>Blood Pressure:</strong> <span>${vital['Blood Pressure Upper Range'] || '--'}/${vital['Blood Pressure Lower Range'] || '--'} mmHg</span></div>
                            <div style="display: flex; justify-content: space-between;"><strong>Heart Rate:</strong> <span>${vital['Heart Rate'] || '--'} bpm</span></div>
                            <div style="display: flex; justify-content: space-between;"><strong>Weight:</strong> <span>${vital['Weight'] || '--'} kg</span></div>
                            <div style="display: flex; justify-content: space-between;"><strong>Height:</strong> <span>${vital['Height'] || '--'} cm</span></div>
                            <div style="display: flex; justify-content: space-between;"><strong>Oxygen Saturation:</strong> <span>${vital['Oxygen Saturation'] || '--'}%</span></div>
                            ${vital['Recorded'] ? `<div style="display: flex; justify-content: space-between;"><strong>Recorded By:</strong> <span>${vital['Recorded']}</span></div>` : ''}
                            ${vital['Notes'] ? `<div style="margin-top: 8px; padding-top: 8px; border-top: 1px solid #ddd;"><strong>Notes:</strong> ${vital['Notes']}</div>` : ''}
                        </div>
                    </div>
                `).join('');
            } else {
                historyList.innerHTML = '<div style="text-align: center; padding: 40px; color: #666;"><span class="material-icons" style="font-size: 48px; display: block; margin-bottom: 16px;">monitor_heart</span><p>No vital signs recorded yet</p><p style="font-size: 14px;">Record your first vital signs to see them here</p></div>';
            }
        } else {
            document.getElementById('vital-signs-list').innerHTML = '<p class="text-center" style="color: #f44336;">Error loading vital signs history</p>';
        }
    } catch (error) {
        console.error('Error loading vital signs history:', error);
        document.getElementById('vital-signs-list').innerHTML = '<p class="text-center" style="color: #f44336;">Network error loading vital signs history</p>';
    }
}

function closeVitalHistoryModal() {
    const modal = document.getElementById('vital-history-modal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

function showVitalDetails(type) {
    window.keralaHealthApp.hapticFeedback('light');
    showVitalHistoryModal();
}

// Book Appointment Functions
function showBookAppointmentModal() {
    const modal = document.getElementById('book-appointment-modal');
    if (modal) {
        modal.classList.add('active');
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        
        // Load default hospitals immediately
        loadDefaultHospitalsList();
        
        // Initialize the find hospitals button
        const findBtn = document.getElementById('find-hospitals-btn');
        if (findBtn) {
            findBtn.textContent = '📍 Find Hospitals';
            findBtn.disabled = false;
            findBtn.onclick = findNearbyHospitals;
        }
    }
}

function loadDefaultHospitalsList() {
    const hospitalsList = document.getElementById('hospitals-list');
    if (hospitalsList) {
        // Show top 20 hospitals from major cities
        const topHospitals = [
            { name: 'Government Medical College Hospital, Thiruvananthapuram', phone: '0471-2528300', state: 'Kerala', lat: 8.5241, lng: 76.9366 },
            { name: 'Government General Hospital, Chennai', phone: '044-25305000', state: 'Tamil Nadu', lat: 13.0827, lng: 80.2707 },
            { name: 'Victoria Hospital, Bangalore', phone: '080-26700447', state: 'Karnataka', lat: 12.9716, lng: 77.5946 },
            { name: 'All India Institute of Medical Sciences, Delhi', phone: '011-26588500', state: 'Delhi', lat: 28.5672, lng: 77.2100 },
            { name: 'King Edward Memorial Hospital, Mumbai', phone: '022-24136051', state: 'Maharashtra', lat: 18.9894, lng: 72.8313 },
            { name: 'Medical College Hospital, Kolkata', phone: '033-22041101', state: 'West Bengal', lat: 22.5726, lng: 88.3639 },
            { name: 'Civil Hospital, Ahmedabad', phone: '079-22680074', state: 'Gujarat', lat: 23.0225, lng: 72.5714 },
            { name: 'SMS Hospital, Jaipur', phone: '0141-2560291', state: 'Rajasthan', lat: 26.9124, lng: 75.7873 },
            { name: 'King George Medical University, Lucknow', phone: '0522-2257540', state: 'Uttar Pradesh', lat: 26.8467, lng: 80.9462 },
            { name: 'Government Medical College, Amritsar', phone: '0183-2258855', state: 'Punjab', lat: 31.6340, lng: 74.8723 },
            { name: 'Ernakulam General Hospital', phone: '0484-2370073', state: 'Kerala', lat: 9.9816, lng: 76.2999 },
            { name: 'Kozhikode Medical College Hospital', phone: '0495-2359126', state: 'Kerala', lat: 11.2588, lng: 75.7804 },
            { name: 'Madurai Government Hospital', phone: '0452-2530451', state: 'Tamil Nadu', lat: 9.9252, lng: 78.1198 },
            { name: 'Government Hospital, Mysore', phone: '0821-2422681', state: 'Karnataka', lat: 12.2958, lng: 76.6394 },
            { name: 'Government Medical College, Nagpur', phone: '0712-2740001', state: 'Maharashtra', lat: 21.1458, lng: 79.0882 },
            { name: 'Lok Nayak Hospital, Delhi', phone: '011-23234242', state: 'Delhi', lat: 28.6448, lng: 77.2097 },
            { name: 'Post Graduate Institute, Rohtak', phone: '01262-213051', state: 'Haryana', lat: 28.8955, lng: 76.6066 },
            { name: 'Gandhi Medical College, Bhopal', phone: '0755-2672355', state: 'Madhya Pradesh', lat: 23.2599, lng: 77.4126 },
            { name: 'Government General Hospital, Hyderabad', phone: '040-24600146', state: 'Andhra Pradesh', lat: 17.3850, lng: 78.4867 },
            { name: 'Patna Medical College Hospital', phone: '0612-2300441', state: 'Bihar', lat: 25.5941, lng: 85.1376 }
        ];
        
        hospitalsList.innerHTML = topHospitals.map(hospital => `
            <div class="hospital-card" onclick="openMap('${hospital.name.replace(/'/g, "\\'")}, ${hospital.state}', ${hospital.lat}, ${hospital.lng})">
                <div class="hospital-icon">🏥</div>
                <div class="hospital-info">
                    <h4 class="hospital-name">${hospital.name}</h4>
                    <p class="hospital-details">📞 ${hospital.phone}</p>
                    <p class="hospital-location">📍 ${hospital.state}</p>
                </div>
                <div class="hospital-arrow">›</div>
            </div>
        `).join('');
    }
}

// Location-based Hospital Finder
function initializeHospitalFinder() {
    const findBtn = document.getElementById('find-hospitals-btn');
    if (findBtn) {
        findBtn.onclick = findNearbyHospitals;
    }
}

async function findNearbyHospitals() {
    const findBtn = document.getElementById('find-hospitals-btn');
    
    // Always reset the onclick handler first
    findBtn.onclick = null;
    findBtn.textContent = 'Requesting location access...';
    findBtn.disabled = true;
    
    const resetButton = () => {
        findBtn.textContent = '📍 Find Hospitals';
        findBtn.disabled = false;
        findBtn.onclick = findNearbyHospitals;
    };
    
    try {
        // Check if permissions API is available
        if ('permissions' in navigator) {
            const permission = await navigator.permissions.query({name: 'geolocation'});
            if (permission.state === 'denied') {
                showLocationHelp();
                resetButton();
                return;
            }
        }
        
        if (navigator.geolocation) {
            findBtn.textContent = 'Click Allow when prompted...';
            
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const { latitude, longitude } = position.coords;
                    findBtn.textContent = 'Loading hospitals...';
                    loadNearbyHospitals(latitude, longitude);
                    findBtn.textContent = '📍 Refresh Hospitals';
                    findBtn.disabled = false;
                    findBtn.onclick = findNearbyHospitals;
                },
                (error) => {
                    if (error.code === error.PERMISSION_DENIED) {
                        showLocationHelp();
                    } else {
                        loadNearbyHospitals(20.5937, 78.9629);
                        findBtn.textContent = '📍 Refresh Hospitals (Location unavailable)';
                    }
                    findBtn.disabled = false;
                    findBtn.onclick = findNearbyHospitals;
                },
                {
                    enableHighAccuracy: false,
                    timeout: 10000,
                    maximumAge: 60000
                }
            );
        } else {
            showLocationHelp();
            resetButton();
        }
    } catch (error) {
        showLocationHelp();
        resetButton();
    }
}

function showLocationHelp() {
    const findBtn = document.getElementById('find-hospitals-btn');
    findBtn.textContent = '📍 Enable Location Access';
    findBtn.disabled = false;
    findBtn.onclick = findNearbyHospitals;
    
    if (window.keralaHealthApp) {
        window.keralaHealthApp.showNotification('Click the location icon in your browser address bar to enable location access', 'info');
    }
    
    // Show fallback options
    loadNearbyHospitals(20.5937, 78.9629);
}

function loadNearbyHospitals(lat, lng) {
    const hospitalSelect = document.getElementById('appointment-hospital');
    const findBtn = document.getElementById('find-hospitals-btn');
    
    // Government hospitals across India
    const hospitals = [
        // Kerala
        { name: 'Government Medical College Hospital, Thiruvananthapuram', lat: 8.5241, lng: 76.9366, phone: '0471-2528300', state: 'Kerala' },
        { name: 'Ernakulam General Hospital', lat: 9.9816, lng: 76.2999, phone: '0484-2370073', state: 'Kerala' },
        { name: 'Kozhikode Medical College Hospital', lat: 11.2588, lng: 75.7804, phone: '0495-2359126', state: 'Kerala' },
        { name: 'Kottayam Medical College Hospital', lat: 9.5916, lng: 76.5222, phone: '0481-2597471', state: 'Kerala' },
        { name: 'Thrissur Medical College Hospital', lat: 10.5276, lng: 76.2144, phone: '0487-2420142', state: 'Kerala' },
        { name: 'Kannur Medical College Hospital', lat: 11.8745, lng: 75.3704, phone: '0497-2700918', state: 'Kerala' },
        // Tamil Nadu
        { name: 'Government General Hospital, Chennai', lat: 13.0827, lng: 80.2707, phone: '044-25305000', state: 'Tamil Nadu' },
        { name: 'Madurai Government Hospital', lat: 9.9252, lng: 78.1198, phone: '0452-2530451', state: 'Tamil Nadu' },
        { name: 'Coimbatore Medical College Hospital', lat: 11.0168, lng: 76.9558, phone: '0422-2570170', state: 'Tamil Nadu' },
        { name: 'Tirunelveli Medical College Hospital', lat: 8.7139, lng: 77.7567, phone: '0462-2571851', state: 'Tamil Nadu' },
        { name: 'Salem Government Hospital', lat: 11.6643, lng: 78.1460, phone: '0427-2212281', state: 'Tamil Nadu' },
        // Karnataka
        { name: 'Victoria Hospital, Bangalore', lat: 12.9716, lng: 77.5946, phone: '080-26700447', state: 'Karnataka' },
        { name: 'Government Hospital, Mysore', lat: 12.2958, lng: 76.6394, phone: '0821-2422681', state: 'Karnataka' },
        { name: 'Hubli Government Hospital', lat: 15.3647, lng: 75.1240, phone: '0836-2377777', state: 'Karnataka' },
        { name: 'Mangalore Government Hospital', lat: 12.9141, lng: 74.8560, phone: '0824-2444444', state: 'Karnataka' },
        { name: 'Gulbarga Government Hospital', lat: 17.3297, lng: 76.8343, phone: '08472-263333', state: 'Karnataka' },
        // Maharashtra
        { name: 'King Edward Memorial Hospital, Mumbai', lat: 18.9894, lng: 72.8313, phone: '022-24136051', state: 'Maharashtra' },
        { name: 'Government Medical College, Nagpur', lat: 21.1458, lng: 79.0882, phone: '0712-2740001', state: 'Maharashtra' },
        { name: 'Sassoon General Hospital, Pune', lat: 18.5204, lng: 73.8567, phone: '020-26127301', state: 'Maharashtra' },
        { name: 'Government Medical College, Aurangabad', lat: 19.8762, lng: 75.3433, phone: '0240-2403502', state: 'Maharashtra' },
        { name: 'Indira Gandhi Government Medical College, Nagpur', lat: 21.1458, lng: 79.0882, phone: '0712-2740001', state: 'Maharashtra' },
        // Delhi
        { name: 'All India Institute of Medical Sciences, Delhi', lat: 28.5672, lng: 77.2100, phone: '011-26588500', state: 'Delhi' },
        { name: 'Lok Nayak Hospital, Delhi', lat: 28.6448, lng: 77.2097, phone: '011-23234242', state: 'Delhi' },
        { name: 'Ram Manohar Lohia Hospital, Delhi', lat: 28.6139, lng: 77.2090, phone: '011-23365525', state: 'Delhi' },
        { name: 'Guru Teg Bahadur Hospital, Delhi', lat: 28.6692, lng: 77.3082, phone: '011-22590404', state: 'Delhi' },
        { name: 'Lady Hardinge Medical College, Delhi', lat: 28.6328, lng: 77.2197, phone: '011-23408142', state: 'Delhi' },
        // West Bengal
        { name: 'Medical College Hospital, Kolkata', lat: 22.5726, lng: 88.3639, phone: '033-22041101', state: 'West Bengal' },
        { name: 'SSKM Hospital, Kolkata', lat: 22.5726, lng: 88.3639, phone: '033-22041101', state: 'West Bengal' },
        { name: 'North Bengal Medical College, Siliguri', lat: 26.7271, lng: 88.3953, phone: '0353-2528142', state: 'West Bengal' },
        { name: 'Burdwan Medical College Hospital', lat: 23.2324, lng: 87.8615, phone: '0342-2664101', state: 'West Bengal' },
        // Gujarat
        { name: 'Civil Hospital, Ahmedabad', lat: 23.0225, lng: 72.5714, phone: '079-22680074', state: 'Gujarat' },
        { name: 'Government Medical College, Surat', lat: 21.1702, lng: 72.8311, phone: '0261-2470957', state: 'Gujarat' },
        { name: 'Government Medical College, Vadodara', lat: 22.3072, lng: 73.1812, phone: '0265-2570810', state: 'Gujarat' },
        { name: 'Government Medical College, Rajkot', lat: 22.3039, lng: 70.8022, phone: '0281-2577777', state: 'Gujarat' },
        // Rajasthan
        { name: 'SMS Hospital, Jaipur', lat: 26.9124, lng: 75.7873, phone: '0141-2560291', state: 'Rajasthan' },
        { name: 'Government Medical College, Jodhpur', lat: 26.2389, lng: 73.0243, phone: '0291-2636301', state: 'Rajasthan' },
        { name: 'Government Medical College, Kota', lat: 25.2138, lng: 75.8648, phone: '0744-2323001', state: 'Rajasthan' },
        { name: 'Government Medical College, Udaipur', lat: 24.5854, lng: 73.7125, phone: '0294-2411101', state: 'Rajasthan' },
        // Uttar Pradesh
        { name: 'King George Medical University, Lucknow', lat: 26.8467, lng: 80.9462, phone: '0522-2257540', state: 'Uttar Pradesh' },
        { name: 'Institute of Medical Sciences, Varanasi', lat: 25.2677, lng: 83.0081, phone: '0542-2367568', state: 'Uttar Pradesh' },
        { name: 'Government Medical College, Kanpur', lat: 26.4499, lng: 80.3319, phone: '0512-2557441', state: 'Uttar Pradesh' },
        { name: 'Government Medical College, Agra', lat: 27.1767, lng: 78.0081, phone: '0562-2851330', state: 'Uttar Pradesh' },
        { name: 'Government Medical College, Allahabad', lat: 25.4358, lng: 81.8463, phone: '0532-2622301', state: 'Uttar Pradesh' },
        // Punjab
        { name: 'Government Medical College, Amritsar', lat: 31.6340, lng: 74.8723, phone: '0183-2258855', state: 'Punjab' },
        { name: 'Government Medical College, Patiala', lat: 30.3398, lng: 76.3869, phone: '0175-2220141', state: 'Punjab' },
        { name: 'Dayanand Medical College, Ludhiana', lat: 30.9010, lng: 75.8573, phone: '0161-4603333', state: 'Punjab' },
        // Haryana
        { name: 'Post Graduate Institute, Rohtak', lat: 28.8955, lng: 76.6066, phone: '01262-213051', state: 'Haryana' },
        { name: 'Government Medical College, Chandigarh', lat: 30.7333, lng: 76.7794, phone: '0172-2601023', state: 'Haryana' },
        // Madhya Pradesh
        { name: 'Gandhi Medical College, Bhopal', lat: 23.2599, lng: 77.4126, phone: '0755-2672355', state: 'Madhya Pradesh' },
        { name: 'Government Medical College, Indore', lat: 22.7196, lng: 75.8577, phone: '0731-2537777', state: 'Madhya Pradesh' },
        { name: 'Government Medical College, Jabalpur', lat: 23.1815, lng: 79.9864, phone: '0761-2677777', state: 'Madhya Pradesh' },
        // Andhra Pradesh
        { name: 'Government General Hospital, Hyderabad', lat: 17.3850, lng: 78.4867, phone: '040-24600146', state: 'Andhra Pradesh' },
        { name: 'Government Medical College, Visakhapatnam', lat: 17.6868, lng: 83.2185, phone: '0891-2844444', state: 'Andhra Pradesh' },
        { name: 'Government Medical College, Guntur', lat: 16.3067, lng: 80.4365, phone: '0863-2340101', state: 'Andhra Pradesh' },
        // Telangana
        { name: 'Osmania General Hospital, Hyderabad', lat: 17.3850, lng: 78.4867, phone: '040-24600146', state: 'Telangana' },
        { name: 'Gandhi Hospital, Hyderabad', lat: 17.4399, lng: 78.4983, phone: '040-24414071', state: 'Telangana' },
        // Odisha
        { name: 'SCB Medical College, Cuttack', lat: 20.4625, lng: 85.8828, phone: '0671-2302983', state: 'Odisha' },
        { name: 'MKCG Medical College, Berhampur', lat: 19.3149, lng: 84.7941, phone: '0680-2242644', state: 'Odisha' },
        // Bihar
        { name: 'Patna Medical College Hospital', lat: 25.5941, lng: 85.1376, phone: '0612-2300441', state: 'Bihar' },
        { name: 'Darbhanga Medical College', lat: 26.1542, lng: 85.8918, phone: '06272-224444', state: 'Bihar' },
        // Jharkhand
        { name: 'Rajendra Institute of Medical Sciences, Ranchi', lat: 23.3441, lng: 85.3096, phone: '0651-2450142', state: 'Jharkhand' },
        // Assam
        { name: 'Gauhati Medical College, Guwahati', lat: 26.1445, lng: 91.7362, phone: '0361-2528142', state: 'Assam' },
        { name: 'Silchar Medical College', lat: 24.8333, lng: 92.7789, phone: '03842-230101', state: 'Assam' },
        // Himachal Pradesh
        { name: 'Indira Gandhi Medical College, Shimla', lat: 31.1048, lng: 77.1734, phone: '0177-2804108', state: 'Himachal Pradesh' },
        // Uttarakhand
        { name: 'Government Medical College, Haldwani', lat: 29.2183, lng: 79.5130, phone: '05946-286142', state: 'Uttarakhand' },
        // Jammu & Kashmir
        { name: 'Government Medical College, Srinagar', lat: 34.0837, lng: 74.7973, phone: '0194-2401013', state: 'Jammu & Kashmir' },
        // Goa
        { name: 'Goa Medical College, Panaji', lat: 15.4909, lng: 73.8278, phone: '0832-2458700', state: 'Goa' },
        // Chhattisgarh
        { name: 'Government Medical College, Raipur', lat: 21.2514, lng: 81.6296, phone: '0771-2574142', state: 'Chhattisgarh' },
        { name: 'Government Medical College, Bilaspur', lat: 22.0797, lng: 82.1409, phone: '07752-258142', state: 'Chhattisgarh' },
        // Tripura
        { name: 'Agartala Government Medical College', lat: 23.8315, lng: 91.2868, phone: '0381-2325142', state: 'Tripura' },
        // Manipur
        { name: 'Regional Institute of Medical Sciences, Imphal', lat: 24.8170, lng: 93.9368, phone: '0385-2414142', state: 'Manipur' },
        // Meghalaya
        { name: 'North Eastern Indira Gandhi Regional Institute, Shillong', lat: 25.5788, lng: 91.8933, phone: '0364-2537777', state: 'Meghalaya' },
        // Mizoram
        { name: 'Government Medical College, Aizawl', lat: 23.7271, lng: 92.7176, phone: '0389-2322142', state: 'Mizoram' },
        // Nagaland
        { name: 'Government Medical College, Kohima', lat: 25.6751, lng: 94.1086, phone: '0370-2290142', state: 'Nagaland' },
        // Arunachal Pradesh
        { name: 'Tomo Riba Institute of Health, Naharlagun', lat: 27.1000, lng: 93.7000, phone: '0360-2244142', state: 'Arunachal Pradesh' },
        // Sikkim
        { name: 'Sikkim Manipal Institute, Gangtok', lat: 27.3389, lng: 88.6065, phone: '03592-231142', state: 'Sikkim' },
        // Additional Major Hospitals
        { name: 'Postgraduate Institute of Medical Education, Chandigarh', lat: 30.7614, lng: 76.7714, phone: '0172-2747585', state: 'Chandigarh' },
        { name: 'Jawaharlal Institute of Postgraduate Medical Education, Puducherry', lat: 11.9416, lng: 79.8083, phone: '0413-2272380', state: 'Puducherry' },
        // More Kerala Hospitals
        { name: 'Alappuzha Medical College Hospital', lat: 9.4981, lng: 76.3388, phone: '0477-2282142', state: 'Kerala' },
        { name: 'Pariyaram Medical College Hospital', lat: 11.9416, lng: 75.4849, phone: '0490-2358142', state: 'Kerala' },
        { name: 'Malappuram Medical College Hospital', lat: 11.0510, lng: 76.0711, phone: '0483-2736142', state: 'Kerala' },
        // More Tamil Nadu Hospitals
        { name: 'Thanjavur Medical College Hospital', lat: 10.7870, lng: 79.1378, phone: '04362-282142', state: 'Tamil Nadu' },
        { name: 'Chengalpattu Medical College Hospital', lat: 12.6819, lng: 79.9864, phone: '044-27422142', state: 'Tamil Nadu' },
        { name: 'Villupuram Medical College Hospital', lat: 11.9401, lng: 79.4861, phone: '04146-282142', state: 'Tamil Nadu' },
        { name: 'Dharmapuri Medical College Hospital', lat: 12.1211, lng: 78.1583, phone: '04342-282142', state: 'Tamil Nadu' },
        // More Karnataka Hospitals
        { name: 'Bellary Medical College Hospital', lat: 15.1394, lng: 76.9214, phone: '08392-282142', state: 'Karnataka' },
        { name: 'Shimoga Medical College Hospital', lat: 13.9299, lng: 75.5681, phone: '08182-282142', state: 'Karnataka' },
        { name: 'Bijapur Medical College Hospital', lat: 16.8302, lng: 75.7100, phone: '08352-282142', state: 'Karnataka' },
        { name: 'Hassan Medical College Hospital', lat: 13.0033, lng: 76.0997, phone: '08172-282142', state: 'Karnataka' },
        // More Maharashtra Hospitals
        { name: 'Government Medical College, Kolhapur', lat: 16.7050, lng: 74.2433, phone: '0231-2521142', state: 'Maharashtra' },
        { name: 'Government Medical College, Akola', lat: 20.7002, lng: 77.0082, phone: '0724-2421142', state: 'Maharashtra' },
        { name: 'Government Medical College, Nanded', lat: 19.1383, lng: 77.3210, phone: '02462-232142', state: 'Maharashtra' },
        { name: 'Government Medical College, Latur', lat: 18.4088, lng: 76.5604, phone: '02382-251142', state: 'Maharashtra' },
        // More Uttar Pradesh Hospitals
        { name: 'Government Medical College, Gorakhpur', lat: 26.7606, lng: 83.3732, phone: '0551-2340142', state: 'Uttar Pradesh' },
        { name: 'Government Medical College, Bareilly', lat: 28.3670, lng: 79.4304, phone: '0581-2577142', state: 'Uttar Pradesh' },
        { name: 'Government Medical College, Meerut', lat: 28.9845, lng: 77.7064, phone: '0121-2763142', state: 'Uttar Pradesh' },
        { name: 'Government Medical College, Jhansi', lat: 25.4484, lng: 78.5685, phone: '0510-2441142', state: 'Uttar Pradesh' },
        { name: 'Government Medical College, Azamgarh', lat: 26.0685, lng: 83.1836, phone: '05462-264142', state: 'Uttar Pradesh' },
        // More West Bengal Hospitals
        { name: 'Calcutta National Medical College', lat: 22.5726, lng: 88.3639, phone: '033-24142142', state: 'West Bengal' },
        { name: 'Midnapore Medical College', lat: 22.4241, lng: 87.3119, phone: '03222-275142', state: 'West Bengal' },
        { name: 'Malda Medical College', lat: 25.0961, lng: 88.1408, phone: '03512-222142', state: 'West Bengal' },
        // More Bihar Hospitals
        { name: 'Nalanda Medical College, Patna', lat: 25.5941, lng: 85.1376, phone: '0612-2677142', state: 'Bihar' },
        { name: 'Anugrah Narayan Magadh Medical College, Gaya', lat: 24.7914, lng: 85.0002, phone: '0631-2222142', state: 'Bihar' },
        { name: 'Government Medical College, Bettiah', lat: 26.8022, lng: 84.503, phone: '06254-242142', state: 'Bihar' },
        // More Rajasthan Hospitals
        { name: 'Government Medical College, Bharatpur', lat: 27.2152, lng: 77.4977, phone: '05644-233142', state: 'Rajasthan' },
        { name: 'Government Medical College, Bikaner', lat: 28.0229, lng: 73.3119, phone: '0151-2542142', state: 'Rajasthan' },
        { name: 'Government Medical College, Ajmer', lat: 26.4499, lng: 74.6399, phone: '0145-2627142', state: 'Rajasthan' },
        // More Gujarat Hospitals
        { name: 'Government Medical College, Bhavnagar', lat: 21.7645, lng: 72.1519, phone: '0278-2427142', state: 'Gujarat' },
        { name: 'Government Medical College, Jamnagar', lat: 22.4707, lng: 70.0577, phone: '0288-2677142', state: 'Gujarat' },
        { name: 'Government Medical College, Gandhinagar', lat: 23.2156, lng: 72.6369, phone: '079-23977142', state: 'Gujarat' },
        // More Madhya Pradesh Hospitals
        { name: 'Government Medical College, Gwalior', lat: 26.2183, lng: 78.1828, phone: '0751-2423142', state: 'Madhya Pradesh' },
        { name: 'Government Medical College, Rewa', lat: 24.5364, lng: 81.2961, phone: '07662-242142', state: 'Madhya Pradesh' },
        { name: 'Government Medical College, Sagar', lat: 23.8388, lng: 78.7378, phone: '07582-264142', state: 'Madhya Pradesh' },
        // More Andhra Pradesh/Telangana Hospitals
        { name: 'Government Medical College, Kurnool', lat: 15.8281, lng: 78.0373, phone: '08518-274142', state: 'Andhra Pradesh' },
        { name: 'Government Medical College, Anantapur', lat: 14.6819, lng: 77.6006, phone: '08554-255142', state: 'Andhra Pradesh' },
        { name: 'Government Medical College, Nizamabad', lat: 18.6725, lng: 78.0941, phone: '08462-242142', state: 'Telangana' },
        { name: 'Government Medical College, Warangal', lat: 17.9689, lng: 79.5941, phone: '0870-2577142', state: 'Telangana' }
    ];
    
    // Calculate distances and sort
    const hospitalsWithDistance = hospitals.map(hospital => ({
        ...hospital,
        distance: calculateDistance(lat, lng, hospital.lat, hospital.lng)
    })).sort((a, b) => a.distance - b.distance);
    
    // Populate hospitals list in modal
    const hospitalsList = document.getElementById('hospitals-list');
    if (hospitalsList) {
        hospitalsList.innerHTML = hospitalsWithDistance.slice(0, 20).map(hospital => `
            <div class="hospital-card" onclick="openMap('${hospital.name.replace(/'/g, "\\'")}, ${hospital.state}', ${hospital.lat}, ${hospital.lng})">
                <div class="hospital-icon">🏥</div>
                <div class="hospital-info">
                    <h4 class="hospital-name">${hospital.name}</h4>
                    <p class="hospital-details">📞 ${hospital.phone}</p>
                    <p class="hospital-location">📍 ${hospital.state}</p>
                </div>
                <div class="hospital-arrow">›</div>
            </div>
        `).join('');
    }
    
    // Update button
    findBtn.textContent = '📍 Refresh Hospitals';
    findBtn.disabled = false;
    findBtn.onclick = findNearbyHospitals;
}



function calculateDistance(lat1, lng1, lat2, lng2) {
    const R = 6371; // Earth's radius in km
    const dLat = toRadians(lat2 - lat1);
    const dLng = toRadians(lng2 - lng1);
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(toRadians(lat1)) * Math.cos(toRadians(lat2)) *
              Math.sin(dLng/2) * Math.sin(dLng/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
}

function toRadians(degrees) {
    return degrees * (Math.PI / 180);
}

function updateDoctorsByHospital() {
    const hospitalSelect = document.getElementById('appointment-hospital');
    const doctorSelect = document.getElementById('appointment-doctor');
    
    if (!hospitalSelect.value) {
        doctorSelect.innerHTML = '<option value="">Select Hospital First</option>';
        return;
    }
    
    // Mock doctors by hospital
    const doctors = [
        'Dr. Priya Nair - General Physician',
        'Dr. Rajesh Kumar - Cardiologist', 
        'Dr. Meera Singh - Pediatrician',
        'Dr. Arun Menon - Orthopedic',
        'Dr. Lakshmi Pillai - Gynecologist'
    ];
    
    doctorSelect.innerHTML = '<option value="">Select Doctor</option>';
    doctors.forEach(doctor => {
        const option = document.createElement('option');
        option.value = doctor;
        option.textContent = doctor;
        doctorSelect.appendChild(option);
    });
}

function closeBookAppointmentModal() {
    const modal = document.getElementById('book-appointment-modal');
    if (modal) {
        modal.classList.remove('active');
        modal.style.display = 'none';
        document.body.style.overflow = '';
        
        // Reset the find hospitals button
        const findBtn = document.getElementById('find-hospitals-btn');
        if (findBtn) {
            findBtn.textContent = '📍 Find Hospitals';
            findBtn.disabled = false;
            findBtn.onclick = findNearbyHospitals;
        }
    }
}

function loadAppointments() {
    const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
    const appointmentsList = document.getElementById('appointments-list');
    
    if (appointments.length > 0) {
        appointmentsList.innerHTML = appointments.map(apt => `
            <div class="appointment-item" style="background: #f8f9fa; padding: 16px; margin-bottom: 12px; border-radius: 8px; border-left: 4px solid var(--kerala-green);">
                <div style="display: flex; justify-content: space-between; align-items: start;">
                    <div>
                        <h4 style="color: var(--kerala-green); margin-bottom: 8px;">${apt.doctor}</h4>
                        ${apt.hospital ? `<p style="margin: 4px 0;"><strong>Hospital:</strong> ${apt.hospital}</p>` : ''}
                        ${apt.hospitalPhone ? `<p style="margin: 4px 0;"><strong>Phone:</strong> ${apt.hospitalPhone}</p>` : ''}
                        <p style="margin: 4px 0;"><strong>Date:</strong> ${new Date(apt.date).toLocaleDateString()}</p>
                        <p style="margin: 4px 0;"><strong>Time:</strong> ${apt.time}</p>
                        ${apt.reason ? `<p style="margin: 4px 0;"><strong>Reason:</strong> ${apt.reason}</p>` : ''}
                        <p style="margin: 4px 0; font-size: 12px; color: #666;">Status: ${apt.status}</p>
                    </div>
                    <div style="display: flex; flex-direction: column; gap: 8px;">
                        ${apt.hospitalLocation ? `<button class="btn-secondary" onclick="showHospitalLocation(${apt.hospitalLocation.lat}, ${apt.hospitalLocation.lng}, '${apt.hospital}')" style="font-size: 12px; padding: 6px 12px;">📍 Directions</button>` : ''}
                        <button class="btn-secondary" onclick="cancelAppointment('${apt.id}')" style="font-size: 12px; padding: 6px 12px;">Cancel</button>
                    </div>
                </div>
            </div>
        `).join('');
    } else {
        appointmentsList.innerHTML = '<p data-i18n="no_appointments_scheduled">No appointments scheduled</p>';
    }
}

// Show hospital location on map
function showHospitalLocation(lat, lng, hospitalName) {
    const mapUrl = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}&destination_place_id=${encodeURIComponent(hospitalName)}`;
    window.open(mapUrl, '_blank');
}

// Initialize offline manager after DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        window.offlineManager = new OfflineManager();
        window.vitalSignsManager = new VitalSignsManager();
        
        // Load initial vitals data
        if (window.vitalSignsManager) {
            window.vitalSignsManager.loadLatestVitals();
        }
        
        // Setup appointment form
        const appointmentForm = document.getElementById('appointment-form');
        if (appointmentForm) {
            appointmentForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const hospitalData = document.getElementById('appointment-hospital').value;
                const doctor = document.getElementById('appointment-doctor').value;
                const date = document.getElementById('appointment-date').value;
                const time = document.getElementById('appointment-time').value;
                const reason = document.getElementById('appointment-reason').value;
                
                if (!hospitalData || !doctor || !date || !time) {
                    window.keralaHealthApp.showNotification('Please fill all required fields', 'error');
                    return;
                }
                
                const hospital = JSON.parse(hospitalData);
                
                const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
                const newAppointment = {
                    id: Date.now().toString(),
                    hospital: hospital.name,
                    hospitalPhone: hospital.phone,
                    hospitalLocation: hospital.lat ? { lat: hospital.lat, lng: hospital.lng } : null,
                    doctor,
                    date,
                    time,
                    reason,
                    status: 'scheduled',
                    createdAt: new Date().toISOString()
                };
                appointments.push(newAppointment);
                localStorage.setItem('appointments', JSON.stringify(appointments));
                
                window.keralaHealthApp.showNotification(`Appointment booked at ${hospital.name}\nPhone: ${hospital.phone}\nDate: ${date} at ${time}`, 'success');
                closeBookAppointmentModal();
                loadAppointments();
            });
        }
        
        // Load appointments on page load
        loadAppointments();
        
        // Setup prescription form
        const prescriptionForm = document.getElementById('prescription-form');
        if (prescriptionForm) {
            prescriptionForm.addEventListener('submit', (e) => {
                e.preventDefault();
                savePrescription();
            });
        }
        
        // Load prescriptions when medications view is accessed
        document.querySelectorAll('[data-view="medications"]').forEach(link => {
            link.addEventListener('click', () => {
                setTimeout(loadPrescriptions, 300);
            });
        });
        
        // Load prescriptions immediately if on medications view
        if (window.keralaHealthApp && window.keralaHealthApp.currentView === 'medications') {
            setTimeout(loadPrescriptions, 500);
        }
        
        // Ensure login button is clickable
        const loginBtn = document.querySelector('#login-form button[onclick="handleLogin()"]');
        if (loginBtn) {
            loginBtn.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                console.log('Login button clicked via event listener');
                handleLogin();
            });
        }
        
        // Add event listener to main login/register button
        const mainLoginBtn = document.getElementById('main-login-btn');
        if (mainLoginBtn) {
            mainLoginBtn.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                console.log('Main login button clicked');
                showAuthModal();
            });
            console.log('Main login button event listener added');
        } else {
            console.error('Main login button not found');
        }
        
        // Add sample data to sync queue for demo
        if (window.offlineManager) {
            window.offlineManager.addToQueue('health-record', {
                type: 'vital-signs',
                data: { bp: '120/80', hr: '72' }
            });
            
            window.offlineManager.addToQueue('appointment', {
                doctor: 'Dr. Priya Nair',
                date: '2024-12-15',
                time: '10:30'
            });
        }
    }, 1000);
});

// Hospital Map Function
function openHospitalsMap() {
    try {
        const mapUrl = 'https://www.google.com/maps/search/government+hospital/@20.5937,78.9629,5z';
        window.open(mapUrl, '_blank');
        closeBookAppointmentModal();
    } catch (error) {
        console.error('Map error:', error);
        alert('Opening map...');
        window.location.href = 'https://www.google.com/maps/search/government+hospital';
    }
}

// Make function globally accessible
window.openHospitalsMap = openHospitalsMap;

// Find hospitals by city name
function findHospitalsByCity() {
    const cityInput = document.getElementById('city-input');
    const city = cityInput.value.trim().toLowerCase();
    
    if (!city) {
        if (window.keralaHealthApp) {
            window.keralaHealthApp.showNotification('Please enter a city name', 'error');
        }
        return;
    }
    
    // City coordinates mapping
    const cityCoords = {
        'mumbai': [19.0760, 72.8777],
        'delhi': [28.7041, 77.1025],
        'bangalore': [12.9716, 77.5946],
        'chennai': [13.0827, 80.2707],
        'kolkata': [22.5726, 88.3639],
        'hyderabad': [17.3850, 78.4867],
        'pune': [18.5204, 73.8567],
        'ahmedabad': [23.0225, 72.5714],
        'jaipur': [26.9124, 75.7873],
        'lucknow': [26.8467, 80.9462],
        'thiruvananthapuram': [8.5241, 76.9366],
        'kochi': [9.9312, 76.2673],
        'kozhikode': [11.2588, 75.7804],
        'thrissur': [10.5276, 76.2144],
        'kannur': [11.8745, 75.3704],
        'patna': [25.5941, 85.1376],
        'bhopal': [23.2599, 77.4126],
        'indore': [22.7196, 75.8577],
        'nagpur': [21.1458, 79.0882],
        'surat': [21.1702, 72.8311]
    };
    
    // Filter hospitals by city/state
    const hospitalsList = document.getElementById('hospitals-list');
    const allHospitals = [
        { name: 'Government Medical College Hospital, Thiruvananthapuram', phone: '0471-2528300', state: 'Kerala', lat: 8.5241, lng: 76.9366 },
        { name: 'Government General Hospital, Chennai', phone: '044-25305000', state: 'Tamil Nadu', lat: 13.0827, lng: 80.2707 },
        { name: 'Victoria Hospital, Bangalore', phone: '080-26700447', state: 'Karnataka', lat: 12.9716, lng: 77.5946 },
        { name: 'All India Institute of Medical Sciences, Delhi', phone: '011-26588500', state: 'Delhi', lat: 28.5672, lng: 77.2100 },
        { name: 'King Edward Memorial Hospital, Mumbai', phone: '022-24136051', state: 'Maharashtra', lat: 18.9894, lng: 72.8313 },
        { name: 'Medical College Hospital, Kolkata', phone: '033-22041101', state: 'West Bengal', lat: 22.5726, lng: 88.3639 },
        { name: 'Civil Hospital, Ahmedabad', phone: '079-22680074', state: 'Gujarat', lat: 23.0225, lng: 72.5714 },
        { name: 'SMS Hospital, Jaipur', phone: '0141-2560291', state: 'Rajasthan', lat: 26.9124, lng: 75.7873 },
        { name: 'King George Medical University, Lucknow', phone: '0522-2257540', state: 'Uttar Pradesh', lat: 26.8467, lng: 80.9462 },
        { name: 'Government Medical College, Amritsar', phone: '0183-2258855', state: 'Punjab', lat: 31.6340, lng: 74.8723 },
        { name: 'Ernakulam General Hospital', phone: '0484-2370073', state: 'Kerala', lat: 9.9816, lng: 76.2999 },
        { name: 'Kozhikode Medical College Hospital', phone: '0495-2359126', state: 'Kerala', lat: 11.2588, lng: 75.7804 },
        { name: 'Madurai Government Hospital', phone: '0452-2530451', state: 'Tamil Nadu', lat: 9.9252, lng: 78.1198 },
        { name: 'Government Hospital, Mysore', phone: '0821-2422681', state: 'Karnataka', lat: 12.2958, lng: 76.6394 },
        { name: 'Government Medical College, Nagpur', phone: '0712-2740001', state: 'Maharashtra', lat: 21.1458, lng: 79.0882 },
        { name: 'Lok Nayak Hospital, Delhi', phone: '011-23234242', state: 'Delhi', lat: 28.6448, lng: 77.2097 },
        { name: 'Post Graduate Institute, Rohtak', phone: '01262-213051', state: 'Haryana', lat: 28.8955, lng: 76.6066 },
        { name: 'Gandhi Medical College, Bhopal', phone: '0755-2672355', state: 'Madhya Pradesh', lat: 23.2599, lng: 77.4126 },
        { name: 'Government General Hospital, Hyderabad', phone: '040-24600146', state: 'Andhra Pradesh', lat: 17.3850, lng: 78.4867 },
        { name: 'Patna Medical College Hospital', phone: '0612-2300441', state: 'Bihar', lat: 25.5941, lng: 85.1376 }
    ];
    
    // Filter hospitals by city name or state
    const filteredHospitals = allHospitals.filter(hospital => 
        hospital.name.toLowerCase().includes(city) || 
        hospital.state.toLowerCase().includes(city) ||
        city.includes(hospital.state.toLowerCase().split(' ')[0])
    );
    
    if (filteredHospitals.length > 0) {
        hospitalsList.innerHTML = filteredHospitals.map(hospital => `
            <div class="hospital-card" onclick="openMap('${hospital.name.replace(/'/g, "\\'")}, ${hospital.state}', ${hospital.lat}, ${hospital.lng})">
                <div class="hospital-icon">🏥</div>
                <div class="hospital-info">
                    <h4 class="hospital-name">${hospital.name}</h4>
                    <p class="hospital-details">📞 ${hospital.phone}</p>
                    <p class="hospital-location">📍 ${hospital.state}</p>
                </div>
                <div class="hospital-arrow">›</div>
            </div>
        `).join('');
        
        if (window.keralaHealthApp) {
            window.keralaHealthApp.showNotification(`Found ${filteredHospitals.length} hospitals in ${city.charAt(0).toUpperCase() + city.slice(1)}`, 'success');
        }
    } else {
        hospitalsList.innerHTML = '<div style="text-align: center; padding: 40px; color: #666;">No hospitals found for "' + city + '". Try searching for a state name like Kerala, Tamil Nadu, etc.</div>';
        
        if (window.keralaHealthApp) {
            window.keralaHealthApp.showNotification(`No hospitals found for "${city}". Try a different city.`, 'info');
        }
    }
}

// Open specific hospital on map
function openMap(hospitalName, lat, lng) {
    const mapUrl = `https://www.google.com/maps/search/${encodeURIComponent(hospitalName)}/@${lat},${lng},15z`;
    window.open(mapUrl, '_blank');
}

window.openMap = openMap;
window.findHospitalsByCity = findHospitalsByCity;
window.showLocationHelp = showLocationHelp;

// Health Records Management
async function loadHealthRecords() {
    try {
        const currentUser = JSON.parse(localStorage.getItem('kerala-health-user') || '{}');
        console.log('Current user:', currentUser);
        const aadhaarnum = currentUser.aadhaar_number || currentUser.id || '282828382388';
        console.log('Using Aadhaar:', aadhaarnum);
        
        const recordsList = document.getElementById('records-list');
        recordsList.innerHTML = `<div style="text-align: center; padding: 20px;">🔄 Loading for ${aadhaarnum}...</div>`;
        
        const response = await fetch(`/api/health-records/${aadhaarnum}`);
        
        if (response.ok) {
            const records = await response.json();
            console.log('Records:', records);
            
            if (records && records.length > 0) {
                recordsList.innerHTML = records.map((record, index) => `
                    <div class="record-item" style="background: #f8f9fa; padding: 16px; margin-bottom: 12px; border-radius: 8px; border-left: 4px solid var(--kerala-green);">
                        <div class="record-header" style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 12px;">
                            <h4 style="color: var(--kerala-green); margin: 0;">Health Record #${index + 1}</h4>
                            <span class="record-date" style="font-size: 12px; color: #666;">${record.Date || 'Recent'}</span>
                        </div>
                        <div class="record-content" style="display: grid; gap: 8px;">
                            ${record.Disease ? `<div><strong>Diagnosis:</strong> ${record.Disease}</div>` : ''}
                            ${record.Report ? `<div><strong>Report:</strong> ${record.Report.endsWith('.pdf') ? `<a href="${record.Report}" target="_blank" style="color: var(--kerala-green); text-decoration: none;">📄 View PDF Report</a>` : record.Report.match(/\.(jpg|jpeg|png|gif)$/i) ? `<img src="${record.Report}" alt="Medical Report" style="max-width: 200px; max-height: 150px; border-radius: 4px; cursor: pointer;" onclick="window.open('${record.Report}', '_blank')">` : record.Report}</div>` : ''}
                            ${record.Medications ? `<div><strong>Medications:</strong> ${record.Medications}</div>` : ''}
                            ${record.Hospital ? `<div><strong>Hospital:</strong> ${record.Hospital}</div>` : ''}
                            ${record.Date ? `<div><strong>Date:</strong> ${record.Date}</div>` : ''}
                        </div>
                    </div>
                `).join('');
            } else {
                recordsList.innerHTML = `
                    <div style="text-align: center; padding: 40px; color: #666;">
                        <span class="material-icons" style="font-size: 48px; display: block; margin-bottom: 16px;">folder_open</span>
                        <p>No health records found for your account.</p>
                    </div>
                `;
            }
        } else {
            recordsList.innerHTML = `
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

// Load health records when view is shown
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        // Load health records when health records view is accessed
        document.querySelectorAll('[data-view="health-records"]').forEach(link => {
            link.addEventListener('click', () => {
                setTimeout(loadHealthRecords, 300);
            });
        });
        
        // Load health records immediately if on health records view
        if (window.keralaHealthApp && window.keralaHealthApp.currentView === 'health-records') {
            setTimeout(loadHealthRecords, 500);
        }
    }, 1000);
});

// View Records Modal for Doctors
function showViewRecordsModal() {
    const modal = document.getElementById('view-records-modal');
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeViewRecordsModal() {
    const modal = document.getElementById('view-records-modal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
        // Clear any displayed records
        document.getElementById('patient-records-display').innerHTML = '';
        document.getElementById('records-patient-aadhaar').value = '';
    }
}

async function scanAadhaarForRecords() {
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ 
            video: { 
                facingMode: 'environment',
                width: { ideal: 1280 },
                height: { ideal: 720 }
            } 
        });
        
        showAadhaarCameraModal(stream, 'records');
        
    } catch (error) {
        console.error('Camera error:', error);
        window.keralaHealthApp.showNotification('Camera not available. Please enter manually.', 'error');
    }
}

async function loadPatientRecords() {
    const patientAadhaar = document.getElementById('records-patient-aadhaar').value.replace(/\s/g, '');
    
    if (!patientAadhaar) {
        window.keralaHealthApp.showNotification('Please scan patient Aadhaar first', 'error');
        return;
    }
    
    const recordsDisplay = document.getElementById('patient-records-display');
    recordsDisplay.innerHTML = '<div style="text-align: center; padding: 20px;">🔄 Loading patient records...</div>';
    
    try {
        const response = await fetch(`/api/health-records/${patientAadhaar}`);
        
        if (response.ok) {
            const records = await response.json();
            
            if (records && records.length > 0) {
                recordsDisplay.innerHTML = `
                    <div style="background: #e8f5e8; padding: 12px; border-radius: 8px; margin-bottom: 16px;">
                        <h4 style="color: var(--kerala-green); margin: 0;">Patient: ${patientAadhaar}</h4>
                        <p style="margin: 4px 0; font-size: 14px;">Found ${records.length} health record(s)</p>
                    </div>
                    ${records.map((record, index) => `
                        <div class="record-item" style="background: #f8f9fa; padding: 16px; margin-bottom: 12px; border-radius: 8px; border-left: 4px solid var(--kerala-green);">
                            <div class="record-header" style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 12px;">
                                <h4 style="color: var(--kerala-green); margin: 0;">Record #${index + 1}</h4>
                                <span class="record-date" style="font-size: 12px; color: #666;">${record.Date || 'Recent'}</span>
                            </div>
                            <div class="record-content" style="display: grid; gap: 8px;">
                                ${record.Disease ? `<div><strong>Diagnosis:</strong> ${record.Disease}</div>` : ''}
                                ${record.Report ? `<div><strong>Report:</strong> ${record.Report.endsWith('.pdf') ? `<a href="${record.Report}" target="_blank" style="color: var(--kerala-green); text-decoration: none;">📄 View PDF Report</a>` : record.Report.match(/\.(jpg|jpeg|png|gif)$/i) ? `<img src="${record.Report}" alt="Medical Report" style="max-width: 200px; max-height: 150px; border-radius: 4px; cursor: pointer;" onclick="window.open('${record.Report}', '_blank')">` : record.Report}</div>` : ''}
                                ${record.Medications ? `<div><strong>Medications:</strong> ${record.Medications}</div>` : ''}
                                ${record.Hospital ? `<div><strong>Hospital:</strong> ${record.Hospital}</div>` : ''}
                                ${record.Date ? `<div><strong>Date:</strong> ${record.Date}</div>` : ''}
                            </div>
                        </div>
                    `).join('')}
                `;
                
                window.keralaHealthApp.showNotification(`Loaded ${records.length} records for patient ${patientAadhaar}`, 'success');
            } else {
                recordsDisplay.innerHTML = `
                    <div style="text-align: center; padding: 40px; color: #666;">
                        <span class="material-icons" style="font-size: 48px; display: block; margin-bottom: 16px;">folder_open</span>
                        <p>No health records found for patient ${patientAadhaar}</p>
                    </div>
                `;
                window.keralaHealthApp.showNotification('No records found for this patient', 'info');
            }
        } else {
            recordsDisplay.innerHTML = `
                <div style="text-align: center; padding: 40px; color: #f44336;">
                    <p>Error loading patient records. Please try again.</p>
                </div>
            `;
            window.keralaHealthApp.showNotification('Error loading patient records', 'error');
        }
    } catch (error) {
        console.error('Error loading patient records:', error);
        recordsDisplay.innerHTML = `
            <div style="text-align: center; padding: 40px; color: #f44336;">
                <p>Network error. Please check your connection.</p>
            </div>
        `;
        window.keralaHealthApp.showNotification('Network error loading records', 'error');
    }
}

// Administrator Functions
async function loadAllPatientRecords() {
    const recordsList = document.getElementById('all-records-list');
    recordsList.innerHTML = '<div style="text-align: center; padding: 20px;">🔄 Loading all patient records...</div>';
    
    try {
        const response = await fetch('/api/admin/all-records');
        
        if (response.ok) {
            const allRecords = await response.json();
            
            if (allRecords && allRecords.length > 0) {
                // Group records by patient
                const patientGroups = {};
                allRecords.forEach(record => {
                    const patientId = record.aadhaar_number || record.patient_id || 'Unknown';
                    if (!patientGroups[patientId]) {
                        patientGroups[patientId] = [];
                    }
                    patientGroups[patientId].push(record);
                });
                
                recordsList.innerHTML = Object.keys(patientGroups).map(patientId => `
                    <div class="patient-group" style="background: #f8f9fa; margin-bottom: 20px; border-radius: 8px; overflow: hidden;">
                        <div class="patient-header" style="background: var(--kerala-green); color: white; padding: 12px; cursor: pointer;" onclick="togglePatientRecords('${patientId}')">
                            <h4 style="margin: 0; display: flex; justify-content: space-between; align-items: center;">
                                <span>Patient: ${patientId}</span>
                                <span>${patientGroups[patientId].length} record(s)</span>
                            </h4>
                        </div>
                        <div id="records-${patientId}" class="patient-records" style="display: none; padding: 16px;">
                            ${patientGroups[patientId].map((record, index) => `
                                <div class="record-item" style="background: white; padding: 12px; margin-bottom: 8px; border-radius: 4px; border-left: 3px solid var(--kerala-green);">
                                    <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                                        <strong>Record #${index + 1}</strong>
                                        <span style="font-size: 12px; color: #666;">${record.Date || 'Recent'}</span>
                                    </div>
                                    ${record.Disease ? `<p><strong>Disease:</strong> ${record.Disease}</p>` : ''}
                                    ${record.Report ? `<p><strong>Report:</strong> ${record.Report}</p>` : ''}
                                    ${record.Medications ? `<p><strong>Medications:</strong> ${record.Medications}</p>` : ''}
                                    ${record.Hospital ? `<p><strong>Hospital:</strong> ${record.Hospital}</p>` : ''}
                                </div>
                            `).join('')}
                        </div>
                    </div>
                `).join('');
                
                window.keralaHealthApp.showNotification(`Loaded records for ${Object.keys(patientGroups).length} patients`, 'success');
            } else {
                recordsList.innerHTML = `
                    <div style="text-align: center; padding: 40px; color: #666;">
                        <span class="material-icons" style="font-size: 48px; display: block; margin-bottom: 16px;">folder_open</span>
                        <p>No patient records found in the system.</p>
                    </div>
                `;
            }
        } else {
            recordsList.innerHTML = `
                <div style="text-align: center; padding: 40px; color: #f44336;">
                    <p>Error loading patient records. Please try again later.</p>
                </div>
            `;
        }
    } catch (error) {
        console.error('Error loading all patient records:', error);
        recordsList.innerHTML = `
            <div style="text-align: center; padding: 40px; color: #f44336;">
                <p>Network error. Please check your connection.</p>
            </div>
        `;
    }
}

function togglePatientRecords(patientId) {
    const recordsDiv = document.getElementById(`records-${patientId}`);
    if (recordsDiv.style.display === 'none') {
        recordsDiv.style.display = 'block';
    } else {
        recordsDiv.style.display = 'none';
    }
}

// Global scroll fix function for emergency use
window.fixScrolling = function() {
    if (window.keralaHealthApp && window.keralaHealthApp.restoreScrolling) {
        window.keralaHealthApp.restoreScrolling();
    } else {
        // Fallback manual fix
        document.body.style.overflow = '';
        document.body.style.position = '';
        document.body.style.height = '';
        document.documentElement.style.overflow = '';
        document.body.offsetHeight; // Force reflow
        window.dispatchEvent(new Event('scroll'));
        console.log('Manual scroll fix applied');
    }
};

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = KeralaHealthApp;
}