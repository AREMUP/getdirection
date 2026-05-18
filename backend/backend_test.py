#!/usr/bin/env python3
"""
Backend API Test Suite for Get Direction Global Portal
Tests all endpoints using the public URL from frontend/.env
"""
import requests
import sys
from datetime import datetime

# Public endpoint from frontend/.env
BASE_URL = "https://direction-portal.preview.emergentagent.com/api"

class APITester:
    def __init__(self):
        self.base_url = BASE_URL
        self.tests_run = 0
        self.tests_passed = 0
        self.tests_failed = 0
        self.failures = []

    def log(self, message, level="INFO"):
        """Log test messages"""
        timestamp = datetime.now().strftime("%H:%M:%S")
        print(f"[{timestamp}] {level}: {message}")

    def run_test(self, name, method, endpoint, expected_status, data=None, params=None, validate_fn=None):
        """Run a single API test with optional validation function"""
        url = f"{self.base_url}/{endpoint}"
        headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        self.log(f"Testing: {name}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, params=params, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)
            else:
                raise ValueError(f"Unsupported method: {method}")

            # Check status code
            if response.status_code != expected_status:
                self.tests_failed += 1
                error_msg = f"❌ FAILED: {name} - Expected {expected_status}, got {response.status_code}"
                self.log(error_msg, "ERROR")
                self.failures.append({
                    "test": name,
                    "endpoint": endpoint,
                    "expected": expected_status,
                    "actual": response.status_code,
                    "response": response.text[:200]
                })
                return False, None

            # Parse response
            try:
                response_data = response.json()
            except:
                response_data = response.text

            # Run custom validation if provided
            if validate_fn:
                validation_result = validate_fn(response_data)
                if not validation_result["success"]:
                    self.tests_failed += 1
                    error_msg = f"❌ FAILED: {name} - Validation failed: {validation_result['error']}"
                    self.log(error_msg, "ERROR")
                    self.failures.append({
                        "test": name,
                        "endpoint": endpoint,
                        "validation_error": validation_result['error']
                    })
                    return False, response_data

            self.tests_passed += 1
            self.log(f"✅ PASSED: {name}", "SUCCESS")
            return True, response_data

        except requests.exceptions.Timeout:
            self.tests_failed += 1
            error_msg = f"❌ FAILED: {name} - Request timeout"
            self.log(error_msg, "ERROR")
            self.failures.append({"test": name, "endpoint": endpoint, "error": "Timeout"})
            return False, None
        except Exception as e:
            self.tests_failed += 1
            error_msg = f"❌ FAILED: {name} - Exception: {str(e)}"
            self.log(error_msg, "ERROR")
            self.failures.append({"test": name, "endpoint": endpoint, "error": str(e)})
            return False, None

    def test_health(self):
        """Test health endpoint"""
        def validate(data):
            if data.get("status") == "healthy" and data.get("db") == "connected":
                return {"success": True}
            return {"success": False, "error": f"Invalid health response: {data}"}
        
        return self.run_test(
            "Health Check",
            "GET",
            "health",
            200,
            validate_fn=validate
        )

    def test_universities_all(self):
        """Test getting all universities"""
        def validate(data):
            if not isinstance(data, list):
                return {"success": False, "error": "Response is not a list"}
            if len(data) < 12:
                return {"success": False, "error": f"Expected at least 12 universities, got {len(data)}"}
            return {"success": True}
        
        return self.run_test(
            "Get All Universities",
            "GET",
            "universities",
            200,
            validate_fn=validate
        )

    def test_universities_filter_mbbs(self):
        """Test filtering universities by course_type=mbbs"""
        def validate(data):
            if not isinstance(data, list):
                return {"success": False, "error": "Response is not a list"}
            if len(data) == 0:
                return {"success": False, "error": "No MBBS universities found"}
            # Check that all returned universities have 'mbbs' in course_types
            for uni in data:
                if 'mbbs' not in uni.get('course_types', []):
                    return {"success": False, "error": f"University {uni.get('name')} does not have mbbs in course_types"}
            return {"success": True}
        
        return self.run_test(
            "Filter Universities by MBBS",
            "GET",
            "universities",
            200,
            params={"course_type": "mbbs"},
            validate_fn=validate
        )

    def test_universities_filter_budget(self):
        """Test filtering universities by budget=affordable"""
        def validate(data):
            if not isinstance(data, list):
                return {"success": False, "error": "Response is not a list"}
            if len(data) == 0:
                return {"success": False, "error": "No affordable universities found"}
            # Check that all returned universities have budget='affordable'
            for uni in data:
                if uni.get('budget') != 'affordable':
                    return {"success": False, "error": f"University {uni.get('name')} budget is {uni.get('budget')}, not affordable"}
            return {"success": True}
        
        return self.run_test(
            "Filter Universities by Budget (affordable)",
            "GET",
            "universities",
            200,
            params={"budget": "affordable"},
            validate_fn=validate
        )

    def test_universities_filter_destination(self):
        """Test filtering universities by destination=azerbaijan"""
        def validate(data):
            if not isinstance(data, list):
                return {"success": False, "error": "Response is not a list"}
            if len(data) == 0:
                return {"success": False, "error": "No Azerbaijan universities found"}
            # Check that all returned universities have destination='azerbaijan'
            for uni in data:
                if uni.get('destination') != 'azerbaijan':
                    return {"success": False, "error": f"University {uni.get('name')} destination is {uni.get('destination')}, not azerbaijan"}
            return {"success": True}
        
        return self.run_test(
            "Filter Universities by Destination (azerbaijan)",
            "GET",
            "universities",
            200,
            params={"destination": "azerbaijan"},
            validate_fn=validate
        )

    def test_universities_filter_combined(self):
        """Test filtering universities with all three filters"""
        def validate(data):
            if not isinstance(data, list):
                return {"success": False, "error": "Response is not a list"}
            # Combined filters should narrow results
            for uni in data:
                if 'mbbs' not in uni.get('course_types', []):
                    return {"success": False, "error": f"University {uni.get('name')} does not have mbbs"}
                if uni.get('budget') != 'affordable':
                    return {"success": False, "error": f"University {uni.get('name')} budget is not affordable"}
                if uni.get('destination') != 'azerbaijan':
                    return {"success": False, "error": f"University {uni.get('name')} destination is not azerbaijan"}
            return {"success": True}
        
        return self.run_test(
            "Filter Universities with Combined Filters",
            "GET",
            "universities",
            200,
            params={"course_type": "mbbs", "budget": "affordable", "destination": "azerbaijan"},
            validate_fn=validate
        )

    def test_destinations(self):
        """Test getting all destinations"""
        def validate(data):
            if not isinstance(data, list):
                return {"success": False, "error": "Response is not a list"}
            if len(data) < 11:
                return {"success": False, "error": f"Expected at least 11 destinations, got {len(data)}"}
            # Check for specific countries
            countries = [d.get('country', '').lower() for d in data]
            required = ['usa', 'uk', 'canada', 'australia', 'ireland', 'germany', 'italy', 'france', 'uae', 'new zealand', 'azerbaijan']
            for req in required:
                if not any(req in c for c in countries):
                    return {"success": False, "error": f"Missing required destination: {req}"}
            return {"success": True}
        
        return self.run_test(
            "Get All Destinations",
            "GET",
            "destinations",
            200,
            validate_fn=validate
        )

    def test_reviews(self):
        """Test getting all reviews"""
        def validate(data):
            if not isinstance(data, list):
                return {"success": False, "error": "Response is not a list"}
            if len(data) < 5:
                return {"success": False, "error": f"Expected at least 5 reviews, got {len(data)}"}
            return {"success": True}
        
        return self.run_test(
            "Get All Reviews",
            "GET",
            "reviews",
            200,
            validate_fn=validate
        )

    def test_visa_checklists(self):
        """Test getting all visa checklists"""
        def validate(data):
            if not isinstance(data, list):
                return {"success": False, "error": "Response is not a list"}
            if len(data) == 0:
                return {"success": False, "error": "No visa checklists found"}
            return {"success": True}
        
        return self.run_test(
            "Get All Visa Checklists",
            "GET",
            "visa-checklists",
            200,
            validate_fn=validate
        )

    def test_visa_checklist_azerbaijan(self):
        """Test getting Azerbaijan visa checklist"""
        def validate(data):
            if not isinstance(data, dict):
                return {"success": False, "error": "Response is not a dict"}
            if data.get('country_code') != 'az':
                return {"success": False, "error": f"Expected country_code 'az', got {data.get('country_code')}"}
            categories = data.get('categories', [])
            if not categories:
                return {"success": False, "error": "No categories found"}
            # Check for required categories
            category_names = [c.get('name', '').lower() for c in categories]
            required = ['identity', 'academics', 'finance', 'language']
            for req in required:
                if not any(req in name for name in category_names):
                    return {"success": False, "error": f"Missing required category: {req}"}
            return {"success": True}
        
        return self.run_test(
            "Get Azerbaijan Visa Checklist",
            "GET",
            "visa-checklist/az",
            200,
            validate_fn=validate
        )

    def test_create_lead_valid(self):
        """Test creating a valid lead"""
        timestamp = datetime.now().strftime("%H%M%S")
        lead_data = {
            "name": f"Test User {timestamp}",
            "phone": "+919876543210",
            "intake": "January 2026",
            "source": "footer"
        }
        
        def validate(data):
            if not isinstance(data, dict):
                return {"success": False, "error": "Response is not a dict"}
            if not data.get('id'):
                return {"success": False, "error": "No id in response"}
            if not data.get('created_at'):
                return {"success": False, "error": "No created_at in response"}
            if data.get('name') != lead_data['name']:
                return {"success": False, "error": f"Name mismatch: expected {lead_data['name']}, got {data.get('name')}"}
            return {"success": True}
        
        return self.run_test(
            "Create Valid Lead",
            "POST",
            "leads",
            200,
            data=lead_data,
            validate_fn=validate
        )

    def test_create_lead_invalid(self):
        """Test creating a lead with empty name (should fail validation)"""
        lead_data = {
            "name": "",
            "phone": "+919876543210"
        }
        
        # Expecting 422 validation error
        return self.run_test(
            "Create Lead with Empty Name (validation error)",
            "POST",
            "leads",
            422,
            data=lead_data
        )

    def test_create_consult_request(self):
        """Test creating a consult request"""
        timestamp = datetime.now().strftime("%H%M%S")
        consult_data = {
            "name": f"Consult User {timestamp}",
            "phone": "+919876543210",
            "course_interest": "MBBS",
            "destination_interest": "Azerbaijan",
            "message": "I want to study MBBS in Azerbaijan"
        }
        
        def validate(data):
            if not isinstance(data, dict):
                return {"success": False, "error": "Response is not a dict"}
            if not data.get('id'):
                return {"success": False, "error": "No id in response"}
            if not data.get('created_at'):
                return {"success": False, "error": "No created_at in response"}
            if data.get('name') != consult_data['name']:
                return {"success": False, "error": f"Name mismatch"}
            return {"success": True}
        
        return self.run_test(
            "Create Consult Request",
            "POST",
            "consult-requests",
            200,
            data=consult_data,
            validate_fn=validate
        )

    def test_admin_leads(self):
        """Test getting admin leads (combined leads + consult requests)"""
        def validate(data):
            if not isinstance(data, dict):
                return {"success": False, "error": "Response is not a dict"}
            if 'items' not in data:
                return {"success": False, "error": "No 'items' field in response"}
            if not isinstance(data['items'], list):
                return {"success": False, "error": "'items' is not a list"}
            # Check that items have 'type' field
            for item in data['items']:
                if 'type' not in item:
                    return {"success": False, "error": "Item missing 'type' field"}
                if item['type'] not in ['callback', 'consult']:
                    return {"success": False, "error": f"Invalid type: {item['type']}"}
            return {"success": True}
        
        return self.run_test(
            "Get Admin Leads (combined)",
            "GET",
            "admin/leads",
            200,
            validate_fn=validate
        )

    def run_all_tests(self):
        """Run all backend tests"""
        self.log("=" * 80)
        self.log("Starting Backend API Test Suite")
        self.log(f"Base URL: {self.base_url}")
        self.log("=" * 80)
        
        # Health check
        self.test_health()
        
        # Universities
        self.test_universities_all()
        self.test_universities_filter_mbbs()
        self.test_universities_filter_budget()
        self.test_universities_filter_destination()
        self.test_universities_filter_combined()
        
        # Destinations
        self.test_destinations()
        
        # Reviews
        self.test_reviews()
        
        # Visa checklists
        self.test_visa_checklists()
        self.test_visa_checklist_azerbaijan()
        
        # Lead capture
        self.test_create_lead_valid()
        self.test_create_lead_invalid()
        self.test_create_consult_request()
        
        # Admin
        self.test_admin_leads()
        
        # Summary
        self.log("=" * 80)
        self.log("Test Summary")
        self.log("=" * 80)
        self.log(f"Total Tests: {self.tests_run}")
        self.log(f"Passed: {self.tests_passed}")
        self.log(f"Failed: {self.tests_failed}")
        self.log(f"Success Rate: {(self.tests_passed/self.tests_run*100):.1f}%")
        
        if self.failures:
            self.log("=" * 80)
            self.log("Failed Tests Details:")
            self.log("=" * 80)
            for failure in self.failures:
                self.log(f"Test: {failure['test']}", "ERROR")
                self.log(f"  Endpoint: {failure.get('endpoint', 'N/A')}", "ERROR")
                if 'expected' in failure:
                    self.log(f"  Expected: {failure['expected']}, Actual: {failure['actual']}", "ERROR")
                if 'validation_error' in failure:
                    self.log(f"  Validation Error: {failure['validation_error']}", "ERROR")
                if 'error' in failure:
                    self.log(f"  Error: {failure['error']}", "ERROR")
                if 'response' in failure:
                    self.log(f"  Response: {failure['response']}", "ERROR")
        
        return 0 if self.tests_failed == 0 else 1


def main():
    tester = APITester()
    exit_code = tester.run_all_tests()
    sys.exit(exit_code)


if __name__ == "__main__":
    main()
