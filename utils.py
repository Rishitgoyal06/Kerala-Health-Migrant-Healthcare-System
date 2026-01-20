"""
Kerala Health PWA Utilities
Common utility functions for validation and data processing
"""

import re
from config import Config

def validate_aadhaar(aadhaar_number):
    """
    Validate Aadhaar number format
    Returns: (is_valid: bool, cleaned_aadhaar: str, error_message: str)
    """
    if not aadhaar_number:
        return False, "", "Aadhaar number is required"
    
    # Remove spaces and special characters
    cleaned = re.sub(r'[^\d]', '', str(aadhaar_number))
    
    # Check length
    if len(cleaned) != Config.AADHAAR_LENGTH:
        return False, "", f"Aadhaar number must be {Config.AADHAAR_LENGTH} digits"
    
    # Check if all digits
    if not cleaned.isdigit():
        return False, "", "Aadhaar number must contain only digits"
    
    return True, cleaned, ""

def validate_phone(phone_number):
    """
    Validate phone number format
    Returns: (is_valid: bool, error_message: str)
    """
    if not phone_number:
        return False, "Phone number is required"
    
    # Remove spaces and special characters
    cleaned = re.sub(r'[^\d]', '', str(phone_number))
    
    # Check length (10 digits for Indian mobile numbers)
    if len(cleaned) != 10:
        return False, "Phone number must be 10 digits"
    
    # Check if starts with valid digits (6-9)
    if not cleaned[0] in '6789':
        return False, "Invalid phone number format"
    
    return True, ""

def validate_password(password):
    """
    Validate password strength
    Returns: (is_valid: bool, error_message: str)
    """
    if not password:
        return False, "Password is required"
    
    if len(password) < Config.MIN_PASSWORD_LENGTH:
        return False, f"Password must be at least {Config.MIN_PASSWORD_LENGTH} characters"
    
    return True, ""

def validate_role(role):
    """
    Validate user role
    Returns: (is_valid: bool, error_message: str)
    """
    if not role:
        return False, "Role is required"
    
    if role not in Config.VALID_ROLES:
        return False, f"Invalid role. Must be one of: {', '.join(Config.VALID_ROLES)}"
    
    return True, ""

def format_aadhaar_display(aadhaar_number):
    """
    Format Aadhaar number for display (XXXX XXXX XXXX)
    """
    if not aadhaar_number:
        return ""
    
    cleaned = re.sub(r'[^\d]', '', str(aadhaar_number))
    if len(cleaned) == 12:
        return f"{cleaned[:4]} {cleaned[4:8]} {cleaned[8:12]}"
    
    return cleaned

def create_api_response(success=True, data=None, message="", error="", status_code=200):
    """
    Create standardized API response
    """
    response = {
        "success": success,
        "timestamp": __import__('datetime').datetime.now().isoformat()
    }
    
    if success:
        if data is not None:
            response["data"] = data
        if message:
            response["message"] = message
    else:
        response["error"] = error or "An error occurred"
        if message:
            response["message"] = message
    
    return response, status_code

def safe_int_convert(value, default=None):
    """
    Safely convert value to integer
    """
    try:
        return int(value) if value is not None else default
    except (ValueError, TypeError):
        return default

def safe_float_convert(value, default=None):
    """
    Safely convert value to float
    """
    try:
        return float(value) if value is not None else default
    except (ValueError, TypeError):
        return default

def clean_string(value, max_length=None):
    """
    Clean and validate string input
    """
    if not value:
        return ""
    
    # Convert to string and strip whitespace
    cleaned = str(value).strip()
    
    # Limit length if specified
    if max_length and len(cleaned) > max_length:
        cleaned = cleaned[:max_length]
    
    return cleaned