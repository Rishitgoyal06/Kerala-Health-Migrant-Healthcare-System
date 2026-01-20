// Translation Verifier - Ensures all text elements are properly translated
(function() {
    'use strict';
    
    // Function to find all untranslated text elements
    function findUntranslatedElements() {
        const untranslated = [];
        const allElements = document.querySelectorAll('*');
        
        allElements.forEach(element => {
            // Skip script, style, and material icons
            if (['SCRIPT', 'STYLE', 'NOSCRIPT'].includes(element.tagName) || 
                element.classList.contains('material-icons')) {
                return;
            }
            
            const text = element.textContent?.trim();
            if (!text || text.length < 2) return;
            
            // Check if element has data-i18n attribute
            if (!element.hasAttribute('data-i18n')) {
                // Check if it's a text-only element (no child elements with text)
                const hasTextOnlyContent = element.children.length === 0 || 
                    (element.children.length > 0 && 
                     Array.from(element.children).every(child => 
                         child.classList.contains('material-icons') || 
                         !child.textContent?.trim()
                     ));
                
                if (hasTextOnlyContent && text.length > 1 && !/^[\d\s\-\/\(\)]+$/.test(text)) {
                    untranslated.push({
                        element: element,
                        text: text,
                        tagName: element.tagName,
                        className: element.className
                    });
                }
            }
        });
        
        return untranslated;
    }
    
    // Function to add missing translation keys
    function addMissingTranslations() {
        const missingTranslations = {
            // Common UI elements that might be missed
            'Click "View All Records" to load patient data': 'click_view_all_records',
            'Loading health records...': 'loading_data',
            'Loading prescriptions...': 'loading_data',
            'No appointments scheduled': 'no_appointments_scheduled',
            'No medications prescribed': 'no_medications_prescribed',
            'No health records found': 'no_health_records',
            'Hospital management features': 'hospital_features',
            'System analytics and reports': 'analytics_reports',
            'All Patient Records': 'all_patient_records',
            'View All Records': 'view_all_records',
            'Refresh': 'refresh',
            '🔄 Refresh': 'refresh',
            'Scanner': 'scanner',
            'Find Government Hospitals': 'find_hospitals',
            'Government Hospitals': 'find_hospitals',
            'Scan or enter patient\'s Aadhaar card to view their health records': 'scan_patient_aadhaar_instruction',
            'Patient Aadhaar Number': 'patient_aadhaar_number',
            'Scan Aadhaar & Load Records': 'scan_aadhaar_load_records',
            '📷 Scan Aadhaar & Load Records': 'scan_aadhaar_load_records',
            'Patient Records': 'patient_records',
            'Recent Vital Signs': 'recent_vital_signs',
            'Recent Prescriptions': 'recent_prescriptions',
            'Medical History': 'medical_history',
            'No significant medical history': 'no_medical_history',
            'Prescription': 'prescription',
            'Prescriptions': 'prescriptions',
            'Take twice daily': 'take_twice_daily',
            'Paracetamol 500mg': 'paracetamol_500mg',
            'Dr. Name or Self': 'doctor_name_or_self',
            'Additional observations...': 'additional_observations',
            'Patient\'s full name': 'patient_full_name',
            'Primary diagnosis': 'primary_diagnosis',
            'Medicine name, dosage, frequency, duration': 'medicine_details_placeholder',
            'Special instructions for patient': 'special_instructions_placeholder'
        };
        
        // Add these to the textToKeyMap in auto-translate.js
        Object.entries(missingTranslations).forEach(([text, key]) => {
            const elements = Array.from(document.querySelectorAll('*')).filter(el => 
                el.textContent?.trim() === text && !el.hasAttribute('data-i18n')
            );
            
            elements.forEach(element => {
                element.setAttribute('data-i18n', key);
            });
        });
    }
    
    // Function to verify translation coverage
    function verifyTranslationCoverage() {
        const untranslated = findUntranslatedElements();
        
        if (untranslated.length > 0) {
            console.group('🔍 Untranslated Elements Found:');
            untranslated.forEach((item, index) => {
                console.log(`${index + 1}. "${item.text}" in <${item.tagName.toLowerCase()}${item.className ? ' class="' + item.className + '"' : '}>`);
            });
            console.groupEnd();
            
            // Auto-add data-i18n for common patterns
            addMissingTranslations();
            
            return false;
        } else {
            console.log('✅ All text elements have translation attributes!');
            return true;
        }
    }
    
    // Function to check if all translations exist in translation system
    function checkTranslationCompleteness() {
        const elementsWithI18n = document.querySelectorAll('[data-i18n]');
        const missingKeys = [];
        
        elementsWithI18n.forEach(element => {
            const key = element.getAttribute('data-i18n');
            
            // Check if translation exists in the translation system
            if (window.translationSystem && 
                !window.translationSystem.translations.en[key]) {
                missingKeys.push({
                    key: key,
                    text: element.textContent?.trim(),
                    element: element
                });
            }
        });
        
        if (missingKeys.length > 0) {
            console.group('⚠️ Missing Translation Keys:');
            missingKeys.forEach((item, index) => {
                console.log(`${index + 1}. Key: "${item.key}" for text: "${item.text}"`);
            });
            console.groupEnd();
            return false;
        } else {
            console.log('✅ All translation keys exist in the translation system!');
            return true;
        }
    }
    
    // Function to run comprehensive translation check
    function runTranslationCheck() {
        console.log('🌐 Running Translation Verification...');
        
        const coverageComplete = verifyTranslationCoverage();
        const translationsComplete = checkTranslationCompleteness();
        
        if (coverageComplete && translationsComplete) {
            console.log('🎉 Translation system is complete!');
        } else {
            console.log('🔧 Translation system needs attention.');
        }
        
        return coverageComplete && translationsComplete;
    }
    
    // Auto-run verification after page load
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            setTimeout(runTranslationCheck, 2000);
        });
    } else {
        setTimeout(runTranslationCheck, 2000);
    }
    
    // Run verification periodically
    setInterval(() => {
        addMissingTranslations();
    }, 5000);
    
    // Export functions for manual use
    window.verifyTranslations = runTranslationCheck;
    window.findUntranslatedElements = findUntranslatedElements;
    window.addMissingTranslations = addMissingTranslations;
    
})();