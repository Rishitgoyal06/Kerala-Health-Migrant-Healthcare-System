"""
Kerala Health PWA Configuration
Centralized configuration management for the application
"""

import os

class Config:
    """Base configuration class"""
    
    # Application settings
    APP_NAME = "Kerala Health"
    VERSION = "1.0.0"
    DEBUG = True
    
    # Server settings
    HOST = "0.0.0.0"
    PORT = int(os.environ.get('PORT', 3000))
    
    # Database settings
    PROJECT_ROOT = os.path.dirname(os.path.abspath(__file__))
    DATABASE_PATH = os.path.join(PROJECT_ROOT, "Database.db")
    
    # Security settings
    SECRET_KEY = os.environ.get('SECRET_KEY', 'kerala-health-secret-key-2024')
    
    # API settings
    MAX_CONTENT_LENGTH = 16 * 1024 * 1024  # 16MB max file upload
    
    # Validation settings
    AADHAAR_LENGTH = 12
    MIN_PASSWORD_LENGTH = 6
    
    # Supported roles
    VALID_ROLES = ['patient', 'doctor', 'supervisor']
    
    # Response messages
    MESSAGES = {
        'SUCCESS': 'Operation completed successfully',
        'INVALID_CREDENTIALS': 'Invalid credentials provided',
        'MISSING_DATA': 'Required data not provided',
        'INVALID_AADHAAR': 'Invalid Aadhaar number format',
        'REGISTRATION_SUCCESS': 'Registration completed successfully',
        'LOGIN_SUCCESS': 'Login successful',
        'VITALS_SAVED': 'Vital signs saved successfully',
        'PRESCRIPTION_SAVED': 'Prescription saved successfully',
        'RECORD_ADDED': 'Health record added successfully'
    }

class DevelopmentConfig(Config):
    """Development configuration"""
    DEBUG = True
    
class ProductionConfig(Config):
    """Production configuration"""
    DEBUG = False
    PORT = int(os.environ.get('PORT', 5000))

# Configuration mapping
config = {
    'development': DevelopmentConfig,
    'production': ProductionConfig,
    'default': DevelopmentConfig
}