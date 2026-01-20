// Force translate every text element
(function() {
    'use strict';
    
    function forceTranslateAll() {
        const textMap = {
            'Record Vitals': 'record_vital_signs',
            'Record Vital Signs': 'record_vital_signs',
            'Write Prescription': 'write_prescription',
            'View Records': 'view_records',
            'Scanner': 'scanner',
            'Refresh': 'refresh',
            '🔄 Refresh': 'refresh',
            'Loading health records...': 'loading_data',
            'Loading prescriptions...': 'loading_data',
            'No appointments scheduled': 'no_appointments_scheduled',
            'No medications prescribed': 'no_medications_prescribed',
            'Click "View All Records" to load patient data': 'click_view_all_records',
            'All Patient Records': 'all_patient_records',
            'View All Records': 'view_all_records'
        };
        
        document.querySelectorAll('*').forEach(element => {
            if (element.classList.contains('material-icons') || 
                ['SCRIPT', 'STYLE'].includes(element.tagName)) {
                return;
            }
            
            const text = element.textContent?.trim();
            if (text && textMap[text] && !element.hasAttribute('data-i18n')) {
                element.setAttribute('data-i18n', textMap[text]);
            }
        });
        
        // Force update translations
        if (window.translationSystem) {
            window.translationSystem.updateAllText();
        }
    }
    
    // Run immediately and periodically
    forceTranslateAll();
    setInterval(forceTranslateAll, 1000);
    
    // Run on DOM changes
    const observer = new MutationObserver(() => {
        setTimeout(forceTranslateAll, 100);
    });
    
    observer.observe(document.body, {
        childList: true,
        subtree: true
    });
})();