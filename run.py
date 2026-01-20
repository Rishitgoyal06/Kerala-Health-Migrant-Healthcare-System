#!/usr/bin/env python3
"""
Kerala Health - Python Flask Server
Simple startup script for the healthcare PWA
"""

import os
import sys
from app import app

def main():
    print("Kerala Health - Multilingual Healthcare PWA")
    print("=" * 50)
    
    # Set environment variables
    os.environ.setdefault('PORT', '3000')
    os.environ.setdefault('DEBUG', 'True')
    
    port = int(os.environ.get('PORT', 3000))
    debug = os.environ.get('DEBUG', 'True').lower() == 'true'
    
    print(f"Starting Flask server on port {port}")
    print(f"Access the app at: http://localhost:{port}")
    print(f"PWA features: Offline support, multilingual")
    print(f"Debug mode: {'ON' if debug else 'OFF'}")
    print("=" * 50)
    
    try:
        app.run(host='0.0.0.0', port=port, debug=debug)
    except KeyboardInterrupt:
        print("\nKerala Health server stopped")
    except Exception as e:
        print(f"Error starting server: {e}")
        sys.exit(1)

if __name__ == '__main__':
    main()