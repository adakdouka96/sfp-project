#!/usr/bin/env python3
"""
Backend API Testing for SFP - ServiceFlix Partner
Tests all API endpoints defined in /app/app/api/[[...path]]/route.js
"""

import requests
import json
import os
from datetime import datetime

# Load environment variables
BASE_URL = os.getenv('NEXT_PUBLIC_BASE_URL', 'https://sfp-facilities.preview.emergentagent.com')
API_BASE = f"{BASE_URL}/api"

print("=" * 80)
print("SFP Backend API Testing")
print("=" * 80)
print(f"API Base URL: {API_BASE}")
print("=" * 80)

# Track test results
test_results = {
    'passed': 0,
    'failed': 0,
    'tests': []
}

def log_test(name, passed, details=""):
    """Log test result"""
    status = "✅ PASS" if passed else "❌ FAIL"
    print(f"\n{status}: {name}")
    if details:
        print(f"  Details: {details}")
    
    test_results['tests'].append({
        'name': name,
        'passed': passed,
        'details': details
    })
    
    if passed:
        test_results['passed'] += 1
    else:
        test_results['failed'] += 1

# Store created contact ID for later verification
created_contact_id = None

print("\n" + "=" * 80)
print("TEST 1: GET /api → Health Check (Root)")
print("=" * 80)
try:
    response = requests.get(f"{API_BASE}", timeout=10)
    print(f"Status Code: {response.status_code}")
    print(f"Response: {response.text}")
    
    if response.status_code == 200:
        data = response.json()
        has_status = data.get('status') == 'ok'
        has_service = data.get('service') == 'SFP API'
        has_time = 'time' in data and data['time']
        
        # Verify time is ISO format
        try:
            datetime.fromisoformat(data['time'].replace('Z', '+00:00'))
            time_valid = True
        except:
            time_valid = False
        
        # Check CORS headers
        has_cors = 'Access-Control-Allow-Origin' in response.headers
        
        if has_status and has_service and has_time and time_valid and has_cors:
            log_test("GET /api health check", True, f"Returns correct structure with CORS headers")
        else:
            log_test("GET /api health check", False, f"Missing fields: status={has_status}, service={has_service}, time={has_time}, time_valid={time_valid}, cors={has_cors}")
    else:
        log_test("GET /api health check", False, f"Expected 200, got {response.status_code}")
except Exception as e:
    log_test("GET /api health check", False, f"Exception: {str(e)}")

print("\n" + "=" * 80)
print("TEST 2: GET /api/health → Health Check")
print("=" * 80)
try:
    response = requests.get(f"{API_BASE}/health", timeout=10)
    print(f"Status Code: {response.status_code}")
    print(f"Response: {response.text}")
    
    if response.status_code == 200:
        data = response.json()
        has_status = data.get('status') == 'ok'
        has_service = data.get('service') == 'SFP API'
        has_time = 'time' in data and data['time']
        has_cors = 'Access-Control-Allow-Origin' in response.headers
        
        if has_status and has_service and has_time and has_cors:
            log_test("GET /api/health", True, "Returns correct structure with CORS headers")
        else:
            log_test("GET /api/health", False, f"Missing fields: status={has_status}, service={has_service}, time={has_time}, cors={has_cors}")
    else:
        log_test("GET /api/health", False, f"Expected 200, got {response.status_code}")
except Exception as e:
    log_test("GET /api/health", False, f"Exception: {str(e)}")

print("\n" + "=" * 80)
print("TEST 3: POST /api/contact → Valid Contact Submission")
print("=" * 80)
try:
    payload = {
        "name": "Max Mustermann",
        "phone": "+49 30 12345678",
        "email": "max.mustermann@example.de",
        "service": "Reinigung",
        "message": "Ich benötige eine professionelle Büroreinigung für unser Unternehmen."
    }
    
    response = requests.post(f"{API_BASE}/contact", json=payload, timeout=10)
    print(f"Status Code: {response.status_code}")
    print(f"Response: {response.text}")
    
    if response.status_code == 200:
        data = response.json()
        has_success = data.get('success') == True
        has_id = 'id' in data and data['id']
        has_cors = 'Access-Control-Allow-Origin' in response.headers
        
        # Verify UUID format (basic check)
        import re
        uuid_pattern = r'^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
        is_uuid = bool(re.match(uuid_pattern, data.get('id', '')))
        
        if has_success and has_id and is_uuid and has_cors:
            created_contact_id = data['id']
            log_test("POST /api/contact with valid data", True, f"Created contact with UUID: {created_contact_id}")
        else:
            log_test("POST /api/contact with valid data", False, f"success={has_success}, has_id={has_id}, is_uuid={is_uuid}, cors={has_cors}")
    else:
        log_test("POST /api/contact with valid data", False, f"Expected 200, got {response.status_code}")
except Exception as e:
    log_test("POST /api/contact with valid data", False, f"Exception: {str(e)}")

print("\n" + "=" * 80)
print("TEST 4: POST /api/contact → Missing Name (Validation)")
print("=" * 80)
try:
    payload = {
        "phone": "+49 30 12345678",
        "email": "test@example.de",
        "service": "Gartenpflege",
        "message": "Test message"
    }
    
    response = requests.post(f"{API_BASE}/contact", json=payload, timeout=10)
    print(f"Status Code: {response.status_code}")
    print(f"Response: {response.text}")
    
    if response.status_code == 400:
        data = response.json()
        has_error = 'error' in data
        # Check for German error message
        error_msg = data.get('error', '')
        is_german = 'Name' in error_msg and ('erforderlich' in error_msg or 'Telefon' in error_msg)
        has_cors = 'Access-Control-Allow-Origin' in response.headers
        
        if has_error and is_german and has_cors:
            log_test("POST /api/contact missing name validation", True, f"Returns 400 with German error: {error_msg}")
        else:
            log_test("POST /api/contact missing name validation", False, f"has_error={has_error}, is_german={is_german}, cors={has_cors}")
    else:
        log_test("POST /api/contact missing name validation", False, f"Expected 400, got {response.status_code}")
except Exception as e:
    log_test("POST /api/contact missing name validation", False, f"Exception: {str(e)}")

print("\n" + "=" * 80)
print("TEST 5: POST /api/contact → Missing Phone (Validation)")
print("=" * 80)
try:
    payload = {
        "name": "Anna Schmidt",
        "email": "anna@example.de",
        "service": "Umzug",
        "message": "Benötige Hilfe beim Umzug"
    }
    
    response = requests.post(f"{API_BASE}/contact", json=payload, timeout=10)
    print(f"Status Code: {response.status_code}")
    print(f"Response: {response.text}")
    
    if response.status_code == 400:
        data = response.json()
        has_error = 'error' in data
        error_msg = data.get('error', '')
        is_german = 'Telefon' in error_msg or 'erforderlich' in error_msg
        has_cors = 'Access-Control-Allow-Origin' in response.headers
        
        if has_error and is_german and has_cors:
            log_test("POST /api/contact missing phone validation", True, f"Returns 400 with German error: {error_msg}")
        else:
            log_test("POST /api/contact missing phone validation", False, f"has_error={has_error}, is_german={is_german}, cors={has_cors}")
    else:
        log_test("POST /api/contact missing phone validation", False, f"Expected 400, got {response.status_code}")
except Exception as e:
    log_test("POST /api/contact missing phone validation", False, f"Exception: {str(e)}")

print("\n" + "=" * 80)
print("TEST 6: GET /api/contacts → List All Contacts")
print("=" * 80)
try:
    response = requests.get(f"{API_BASE}/contacts", timeout=10)
    print(f"Status Code: {response.status_code}")
    print(f"Response (first 500 chars): {response.text[:500]}")
    
    if response.status_code == 200:
        data = response.json()
        has_contacts_key = 'contacts' in data
        is_array = isinstance(data.get('contacts'), list)
        has_cors = 'Access-Control-Allow-Origin' in response.headers
        
        # Check if our created contact is in the list
        found_created = False
        if created_contact_id and is_array:
            for contact in data['contacts']:
                if contact.get('id') == created_contact_id:
                    found_created = True
                    # Verify document structure
                    has_uuid = 'id' in contact
                    has_created_at = 'createdAt' in contact
                    has_status = contact.get('status') == 'new'
                    
                    print(f"\n  Found created contact:")
                    print(f"    ID: {contact.get('id')}")
                    print(f"    Name: {contact.get('name')}")
                    print(f"    Phone: {contact.get('phone')}")
                    print(f"    CreatedAt: {contact.get('createdAt')}")
                    print(f"    Status: {contact.get('status')}")
                    
                    # Verify createdAt is ISO format
                    try:
                        datetime.fromisoformat(contact['createdAt'].replace('Z', '+00:00'))
                        created_at_valid = True
                    except:
                        created_at_valid = False
                    
                    if not (has_uuid and has_created_at and has_status and created_at_valid):
                        print(f"  ⚠️  Document structure issue: uuid={has_uuid}, createdAt={has_created_at}, status={has_status}, createdAt_valid={created_at_valid}")
                    break
        
        if has_contacts_key and is_array and has_cors:
            if created_contact_id:
                if found_created:
                    log_test("GET /api/contacts", True, f"Returns contacts array with {len(data['contacts'])} items, including our created contact")
                else:
                    log_test("GET /api/contacts", False, f"Returns contacts array but created contact not found (ID: {created_contact_id})")
            else:
                log_test("GET /api/contacts", True, f"Returns contacts array with {len(data['contacts'])} items")
        else:
            log_test("GET /api/contacts", False, f"has_contacts={has_contacts_key}, is_array={is_array}, cors={has_cors}")
    else:
        log_test("GET /api/contacts", False, f"Expected 200, got {response.status_code}")
except Exception as e:
    log_test("GET /api/contacts", False, f"Exception: {str(e)}")

print("\n" + "=" * 80)
print("TEST 7: OPTIONS /api/contact → CORS Preflight")
print("=" * 80)
try:
    response = requests.options(f"{API_BASE}/contact", timeout=10)
    print(f"Status Code: {response.status_code}")
    print(f"Headers: {dict(response.headers)}")
    
    if response.status_code == 204:
        has_origin = 'Access-Control-Allow-Origin' in response.headers
        has_methods = 'Access-Control-Allow-Methods' in response.headers
        has_headers = 'Access-Control-Allow-Headers' in response.headers
        
        origin_value = response.headers.get('Access-Control-Allow-Origin')
        
        if has_origin and has_methods and has_headers and origin_value == '*':
            log_test("OPTIONS /api/contact CORS preflight", True, "Returns 204 with all CORS headers")
        else:
            log_test("OPTIONS /api/contact CORS preflight", False, f"origin={has_origin}, methods={has_methods}, headers={has_headers}, origin_value={origin_value}")
    else:
        log_test("OPTIONS /api/contact CORS preflight", False, f"Expected 204, got {response.status_code}")
except Exception as e:
    log_test("OPTIONS /api/contact CORS preflight", False, f"Exception: {str(e)}")

print("\n" + "=" * 80)
print("TEST 8: Verify CORS Headers on All Endpoints")
print("=" * 80)
try:
    endpoints_to_check = [
        ("GET", f"{API_BASE}"),
        ("GET", f"{API_BASE}/health"),
        ("GET", f"{API_BASE}/contacts"),
    ]
    
    all_have_cors = True
    cors_details = []
    
    for method, url in endpoints_to_check:
        if method == "GET":
            resp = requests.get(url, timeout=10)
        
        has_cors = 'Access-Control-Allow-Origin' in resp.headers
        cors_value = resp.headers.get('Access-Control-Allow-Origin', 'MISSING')
        cors_details.append(f"{method} {url.replace(API_BASE, '/api')}: {cors_value}")
        
        if not has_cors or cors_value != '*':
            all_have_cors = False
    
    if all_have_cors:
        log_test("CORS headers on all endpoints", True, "All endpoints return Access-Control-Allow-Origin: *")
    else:
        log_test("CORS headers on all endpoints", False, f"Some endpoints missing CORS: {', '.join(cors_details)}")
except Exception as e:
    log_test("CORS headers on all endpoints", False, f"Exception: {str(e)}")

# Final Summary
print("\n" + "=" * 80)
print("TEST SUMMARY")
print("=" * 80)
print(f"Total Tests: {test_results['passed'] + test_results['failed']}")
print(f"✅ Passed: {test_results['passed']}")
print(f"❌ Failed: {test_results['failed']}")
print("=" * 80)

if test_results['failed'] > 0:
    print("\nFailed Tests:")
    for test in test_results['tests']:
        if not test['passed']:
            print(f"  ❌ {test['name']}")
            if test['details']:
                print(f"     {test['details']}")

print("\n" + "=" * 80)
print("Backend API Testing Complete")
print("=" * 80)

# Exit with appropriate code
exit(0 if test_results['failed'] == 0 else 1)
