# Alumni Service API - Postman Testing Documentation

## Base URL
```
http://localhost:8080
```

## Authentication
Most endpoints require JWT authentication. Use the `Authorization` header with Bearer token format:
```
Authorization: Bearer <access_token>
```

**Note:** The following endpoints are public (no authentication required):
- `/api/auth/register`
- `/api/auth/login`
- `/api/auth/refresh`
- `/actuator/**`

---

## 1. Authentication Endpoints

### 1.1 Register User
**POST** `/api/auth/register`

**Description:** Register a new user account

**Headers:**
```
Content-Type: application/json
```

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Validation:**
- `email`: Required, must be valid email format
- `password`: Required, minimum 8 characters, maximum 100 characters

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Registered",
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "tokenType": "Bearer"
  },
  "error": null
}
```

---

### 1.2 Login
**POST** `/api/auth/login`

**Description:** Authenticate user and get access tokens

**Headers:**
```
Content-Type: application/json
```

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Validation:**
- `email`: Required, must be valid email format
- `password`: Required

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Authenticated",
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "tokenType": "Bearer"
  },
  "error": null
}
```

**Token Expiration:**
- Access Token: 15 minutes (900000 ms)
- Refresh Token: 7 days (604800000 ms)

---

### 1.3 Refresh Token
**POST** `/api/auth/refresh`

**Description:** Get new access token using refresh token

**Headers:**
```
Content-Type: application/json
```

**Request Body:**
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Validation:**
- `refreshToken`: Required

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Token refreshed",
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "tokenType": "Bearer"
  },
  "error": null
}
```

---

## 2. Job Endpoints

**Base Path:** `/api/jobs`

**All endpoints require authentication**

### 2.1 Create Job
**POST** `/api/jobs`

**Headers:**
```
Content-Type: application/json
Authorization: Bearer <access_token>
```

**Request Body:**
```json
{
  "title": "Software Engineer",
  "company": "Tech Corp",
  "location": "New York, NY",
  "type": "FULL_TIME",
  "remote": false,
  "salaryMin": 80000,
  "salaryMax": 120000,
  "currency": "USD",
  "description": "We are looking for an experienced software engineer...",
  "status": "ACTIVE"
}
```

**Required Fields:**
- `title`: Required
- `company`: Required

**Optional Fields:**
- `location`
- `type`
- `remote` (Boolean)
- `salaryMin` (Integer)
- `salaryMax` (Integer)
- `currency`
- `description`
- `status`

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Job created",
  "data": {
    "id": 1,
    "title": "Software Engineer",
    "company": "Tech Corp",
    "location": "New York, NY",
    "type": "FULL_TIME",
    "remote": false,
    "salaryMin": 80000,
    "salaryMax": 120000,
    "currency": "USD",
    "description": "We are looking for an experienced software engineer...",
    "status": "ACTIVE",
    "createdAt": "2024-01-15T10:30:00Z"
  },
  "error": null
}
```

---

### 2.2 Update Job
**PUT** `/api/jobs/{id}`

**Headers:**
```
Content-Type: application/json
Authorization: Bearer <access_token>
```

**Path Parameters:**
- `id` (Long): Job ID

**Request Body:** (Same as Create Job)

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Job updated",
  "data": {
    "id": 1,
    "title": "Senior Software Engineer",
    "company": "Tech Corp",
    ...
  },
  "error": null
}
```

---

### 2.3 List All Jobs
**GET** `/api/jobs`

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Jobs retrieved",
  "data": [
    {
      "id": 1,
      "title": "Software Engineer",
      "company": "Tech Corp",
      ...
    },
    {
      "id": 2,
      "title": "Data Scientist",
      "company": "Data Inc",
      ...
    }
  ],
  "error": null
}
```

---

### 2.4 Get Job by ID
**GET** `/api/jobs/{id}`

**Headers:**
```
Authorization: Bearer <access_token>
```

**Path Parameters:**
- `id` (Long): Job ID

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Job found",
  "data": {
    "id": 1,
    "title": "Software Engineer",
    "company": "Tech Corp",
    ...
  },
  "error": null
}
```

---

### 2.5 Apply for Job
**POST** `/api/jobs/{id}/apply`

**Headers:**
```
Content-Type: application/json
Authorization: Bearer <access_token>
```

**Path Parameters:**
- `id` (Long): Job ID

**Request Body:**
```json
{
  "authUserId": 1,
  "resumeUrl": "https://example.com/resume.pdf",
  "coverLetter": "I am interested in this position..."
}
```

**Required Fields:**
- `authUserId` (Long): Required

**Optional Fields:**
- `resumeUrl`
- `coverLetter`

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Application submitted",
  "data": {
    "id": 1,
    "authUserId": 1,
    "resumeUrl": "https://example.com/resume.pdf",
    "coverLetter": "I am interested in this position...",
    "status": "PENDING",
    "createdAt": "2024-01-15T10:30:00Z"
  },
  "error": null
}
```

---

## 3. Event Endpoints

**Base Path:** `/api/events`

**All endpoints require authentication**

### 3.1 List Upcoming Events
**GET** `/api/events`

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Events",
  "data": [
    {
      "id": 1,
      "title": "Alumni Networking Event",
      "description": "Join us for networking...",
      "category": "NETWORKING",
      "startAt": "2024-02-15T18:00:00",
      "endAt": "2024-02-15T21:00:00",
      "location": "Convention Center",
      "city": "New York",
      "country": "USA",
      "virtualLink": null,
      "capacity": 100,
      "isPublic": true,
      "isVirtual": false,
      "rsvpCount": 45
    }
  ],
  "error": null
}
```

---

### 3.2 Get Event by ID
**GET** `/api/events/{id}`

**Headers:**
```
Authorization: Bearer <access_token>
```

**Path Parameters:**
- `id` (Long): Event ID

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Event",
  "data": {
    "id": 1,
    "title": "Alumni Networking Event",
    ...
  },
  "error": null
}
```

---

### 3.3 Create Event
**POST** `/api/events`

**Headers:**
```
Content-Type: application/json
Authorization: Bearer <access_token>
```

**Request Body:**
```json
{
  "title": "Alumni Networking Event",
  "description": "Join us for an evening of networking and connections",
  "category": "NETWORKING",
  "startAt": "2024-02-15T18:00:00",
  "endAt": "2024-02-15T21:00:00",
  "location": "Convention Center",
  "city": "New York",
  "country": "USA",
  "virtualLink": null,
  "capacity": 100,
  "isPublic": true,
  "isVirtual": false
}
```

**Required Fields:**
- `title`: Required
- `startAt`: Required, must be future date/time (ISO 8601 format: `YYYY-MM-DDTHH:mm:ss`)
- `endAt`: Required, must be future date/time (ISO 8601 format: `YYYY-MM-DDTHH:mm:ss`)

**Optional Fields:**
- `description`
- `category`
- `location`
- `city`
- `country`
- `virtualLink`
- `capacity` (Integer)
- `isPublic` (Boolean, default: true)
- `isVirtual` (Boolean, default: false)

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Created",
  "data": {
    "id": 1,
    "title": "Alumni Networking Event",
    ...
  },
  "error": null
}
```

---

### 3.4 Update Event
**PUT** `/api/events/{id}`

**Headers:**
```
Content-Type: application/json
Authorization: Bearer <access_token>
```

**Path Parameters:**
- `id` (Long): Event ID

**Request Body:** (Same as Create Event)

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Updated",
  "data": {
    "id": 1,
    "title": "Updated Event Title",
    ...
  },
  "error": null
}
```

---

### 3.5 RSVP to Event
**POST** `/api/events/{id}/rsvps`

**Headers:**
```
Content-Type: application/json
Authorization: Bearer <access_token>
```

**Path Parameters:**
- `id` (Long): Event ID

**Request Body:**
```json
{
  "authUserId": 1,
  "status": "GOING"
}
```

**Required Fields:**
- `authUserId` (Long): Required

**Optional Fields:**
- `status` (String, default: "GOING")

**Possible Status Values:**
- `GOING`
- `NOT_GOING`
- `MAYBE`

**Response (200 OK):**
```json
{
  "success": true,
  "message": "RSVP saved",
  "data": {
    "id": 1,
    "authUserId": 1,
    "status": "GOING"
  },
  "error": null
}
```

---

## 4. Profile Endpoints

**Base Path:** `/api/profiles`

**All endpoints require authentication**

### 4.1 Create or Update Profile
**POST** `/api/profiles`

**Headers:**
```
Content-Type: application/json
Authorization: Bearer <access_token>
```

**Request Body:**
```json
{
  "authUserId": 1,
  "firstName": "John",
  "lastName": "Doe",
  "headline": "Software Engineer at Tech Corp",
  "bio": "Experienced software engineer with 5+ years...",
  "city": "New York",
  "country": "USA",
  "graduationYear": 2018,
  "educations": [
    {
      "id": null,
      "school": "University of Technology",
      "degree": "Bachelor of Science",
      "fieldOfStudy": "Computer Science",
      "startYear": 2014,
      "endYear": 2018,
      "activities": "Student Council, Coding Club"
    }
  ],
  "experiences": [
    {
      "id": null,
      "company": "Tech Corp",
      "title": "Software Engineer",
      "startDate": "2018-06-01",
      "endDate": null,
      "description": "Developed web applications..."
    }
  ],
  "skills": [
    {
      "id": null,
      "name": "Java",
      "level": "EXPERT"
    },
    {
      "id": null,
      "name": "Spring Boot",
      "level": "ADVANCED"
    }
  ],
  "socialLinks": [
    {
      "id": null,
      "type": "LINKEDIN",
      "url": "https://linkedin.com/in/johndoe"
    },
    {
      "id": null,
      "type": "GITHUB",
      "url": "https://github.com/johndoe"
    }
  ]
}
```

**Required Fields:**
- `authUserId` (Long): Required
- `firstName`: Required
- `lastName`: Required

**Optional Fields:**
- `headline`
- `bio`
- `city`
- `country`
- `graduationYear` (Integer)
- `educations` (Array of EducationRequest)
- `experiences` (Array of ExperienceRequest)
- `skills` (Array of SkillRequest)
- `socialLinks` (Array of SocialLinkRequest)

**EducationRequest Fields:**
- `id` (Long, optional - for updates)
- `school`
- `degree`
- `fieldOfStudy`
- `startYear` (Integer)
- `endYear` (Integer)
- `activities`

**ExperienceRequest Fields:**
- `id` (Long, optional - for updates)
- `company`
- `title`
- `startDate` (LocalDate format: `YYYY-MM-DD`)
- `endDate` (LocalDate format: `YYYY-MM-DD`, null for current)
- `description`

**SkillRequest Fields:**
- `id` (Long, optional - for updates)
- `name`
- `level` (e.g., "BEGINNER", "INTERMEDIATE", "ADVANCED", "EXPERT")

**SocialLinkRequest Fields:**
- `id` (Long, optional - for updates)
- `type` (e.g., "LINKEDIN", "GITHUB", "TWITTER", "FACEBOOK")
- `url`

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Profile saved",
  "data": {
    "id": 1,
    "authUserId": 1,
    "firstName": "John",
    "lastName": "Doe",
    "headline": "Software Engineer at Tech Corp",
    "bio": "Experienced software engineer with 5+ years...",
    "city": "New York",
    "country": "USA",
    "graduationYear": 2018,
    "status": "ACTIVE",
    "createdAt": "2024-01-15T10:30:00Z",
    "educations": [...],
    "experiences": [...],
    "skills": [...],
    "socialLinks": [...]
  },
  "error": null
}
```

---

### 4.2 Get Profile by Auth User ID
**GET** `/api/profiles/{authUserId}`

**Headers:**
```
Authorization: Bearer <access_token>
```

**Path Parameters:**
- `authUserId` (Long): Authentication User ID

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Profile found",
  "data": {
    "id": 1,
    "authUserId": 1,
    "firstName": "John",
    "lastName": "Doe",
    ...
  },
  "error": null
}
```

---

## 5. User Profile Endpoints

**Base Path:** `/api/users`

**All endpoints require authentication**

### 5.1 Create or Update User Profile
**POST** `/api/users`

**Headers:**
```
Content-Type: application/json
Authorization: Bearer <access_token>
```

**Request Body:**
```json
{
  "authUserId": 1,
  "firstName": "John",
  "lastName": "Doe",
  "email": "john.doe@example.com",
  "phone": "+1234567890",
  "graduationYear": 2018,
  "role": "ALUMNI"
}
```

**Required Fields:**
- `authUserId` (Long): Required
- `firstName`: Required
- `lastName`: Required
- `email`: Required, must be valid email format

**Optional Fields:**
- `phone`
- `graduationYear` (Integer)
- `role`

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Profile saved",
  "data": {
    "id": 1,
    "authUserId": 1,
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@example.com",
    "phone": "+1234567890",
    "graduationYear": 2018,
    "role": "ALUMNI",
    "status": "ACTIVE",
    "createdAt": "2024-01-15T10:30:00Z"
  },
  "error": null
}
```

---

### 5.2 Get User Profile by Auth User ID
**GET** `/api/users/{authUserId}`

**Headers:**
```
Authorization: Bearer <access_token>
```

**Path Parameters:**
- `authUserId` (Long): Authentication User ID

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Profile found",
  "data": {
    "id": 1,
    "authUserId": 1,
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@example.com",
    ...
  },
  "error": null
}
```

---

## Common Response Format

All endpoints return responses in the following format:

**Success Response:**
```json
{
  "success": true,
  "message": "Operation message",
  "data": { ... },
  "error": null
}
```

**Error Response:**
```json
{
  "success": false,
  "message": null,
  "data": null,
  "error": "Error message"
}
```

---

## Account Status Enum Values

The `status` field in responses can have the following values:
- `PENDING_VERIFICATION`
- `ACTIVE`
- `INACTIVE`
- `SUSPENDED`
- `DELETED`

---

## Postman Collection Setup

### Environment Variables

Create a Postman environment with the following variables:

```
base_url: http://localhost:8080
access_token: (will be set after login)
refresh_token: (will be set after login)
```

### Setting Up Authorization

1. **After Login/Register:**
   - Extract `accessToken` from the response
   - Set it as an environment variable: `access_token`
   - Use it in the Authorization header: `Bearer {{access_token}}`

2. **For All Authenticated Requests:**
   - Add header: `Authorization: Bearer {{access_token}}`
   - Or use Postman's Authorization tab:
     - Type: Bearer Token
     - Token: `{{access_token}}`

### Testing Flow

1. **Register a new user** → Save `accessToken` and `refreshToken`
2. **Login** (if already registered) → Save `accessToken` and `refreshToken`
3. **Use the access token** for all authenticated requests
4. **Refresh token** when access token expires (after 15 minutes)

### Example Postman Pre-request Script (for Login)

```javascript
// After login, automatically save tokens
if (pm.response.code === 200) {
    var jsonData = pm.response.json();
    if (jsonData.data && jsonData.data.accessToken) {
        pm.environment.set("access_token", jsonData.data.accessToken);
        pm.environment.set("refresh_token", jsonData.data.refreshToken);
    }
}
```

---

## Notes

1. **Server Port:** The application runs on port `8080` by default
2. **Database:** MySQL database on `localhost:3308` with database name `alumni_db`
3. **Token Expiration:** 
   - Access tokens expire after 15 minutes
   - Refresh tokens expire after 7 days
4. **Date Formats:**
   - LocalDateTime: `YYYY-MM-DDTHH:mm:ss` (e.g., `2024-02-15T18:00:00`)
   - LocalDate: `YYYY-MM-DD` (e.g., `2024-02-15`)
   - Instant: ISO 8601 format with Z (e.g., `2024-01-15T10:30:00Z`)
5. **Validation:** All endpoints use Jakarta validation annotations, so ensure required fields are provided and meet validation criteria
6. **CORS:** CORS is enabled in the security configuration

---

## Error Handling

If you encounter errors:

1. **401 Unauthorized:** Token expired or invalid - use refresh token endpoint
2. **400 Bad Request:** Validation error - check request body format and required fields
3. **404 Not Found:** Resource not found - check if ID exists
4. **500 Internal Server Error:** Server error - check server logs

---

## Quick Test Checklist

- [ ] Register a new user
- [ ] Login with registered credentials
- [ ] Create a job posting
- [ ] List all jobs
- [ ] Get a specific job
- [ ] Apply for a job
- [ ] Create an event
- [ ] List upcoming events
- [ ] RSVP to an event
- [ ] Create/update user profile
- [ ] Create/update profile with education, experience, skills
- [ ] Refresh access token
- [ ] Test with expired token (should get 401)

