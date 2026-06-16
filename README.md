# Resume Intelligence 📋

An intelligent resume analysis and optimization platform that helps job seekers align their resumes with job requirements, improve their resume score, and get personalized career recommendations.

---

## 🎯 Project Overview

Resume Intelligence is a full-stack web application designed to analyze resumes, provide comprehensive feedback, and recommend targeted improvements. The platform offers section-wise analysis, ATS (Applicant Tracking System) compatibility optimization, and personalized learning resources to help job seekers secure better opportunities.

---

## 📌 Problem Statement

**Challenge:**
- Many job seekers fail to align their resumes with specific job descriptions
- Poor resume formatting reduces visibility to ATS systems
- Lack of skill alignment with job requirements leads to rejection
- Job seekers often don't know how to improve their profiles effectively

**Impact:**
- High rejection rates despite qualifications
- Missed opportunities due to poor resume optimization
- Lack of structured career development guidance

---

## 💡 Proposed Solution

Resume Intelligence provides a comprehensive solution:

1. **Resume Analysis** - Section-wise feedback on all resume components
2. **ATS Optimization** - Ensures resume compatibility with automated screening systems
3. **Skill Assessment** - Identifies missing and actual skills based on resume content
4. **Personalized Recommendations** - Suggests targeted courses and learning materials
5. **Video Resources** - Interview preparation and resume building tutorials
6. **Resume Scoring** - Quantified metric (0-100) for resume quality assessment
7. **Career Path Guidance** - Field prediction based on resume analysis
8. **Progress Tracking** - Historical data of all resume submissions and improvements

---

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    CLIENT LAYER (Frontend)               │
│  ┌──────────────────────────────────────────────────┐    │
│  │  React 18 Application                             │    │
│  │  ├─ User Dashboard (Resume Upload & Analysis)    │    │
│  │  ├─ Admin Panel (Analytics & Insights)           │    │
│  │  ├─ Results Page (Feedback & Recommendations)   │    │
│  │  └─ Routing (React Router v6)                    │    │
│  └──────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────┘
                          ↕ (Axios HTTP Requests)
┌─────────────────────────────────────────────────────────┐
│                   API LAYER (Backend)                    │
│  ┌──────────────────────────────────────────────────┐    │
│  │  Flask REST API                                   │    │
│  │  ├─ PDF Resume Parser (PDFMiner3)               │    │
│  │  ├─ Resume Analysis Engine                      │    │
│  │  ├─ Skill Extraction & Matching                 │    │
│  │  ├─ Course Recommendation Engine                │    │
│  │  ├─ ATS Compatibility Checker                   │    │
│  │  └─ Data Management APIs                        │    │
│  └──────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────┘
                          ↕ (PyMySQL)
┌─────────────────────────────────────────────────────────┐
│                  DATABASE LAYER                          │
│  ┌──────────────────────────────────────────────────┐    │
│  │  MySQL Database                                   │    │
│  │  ├─ User Data (Names, Email, Scores)           │    │
│  │  ├─ Resume Analysis Results                     │    │
│  │  ├─ Skill Recommendations                       │    │
│  │  └─ Course & Video Recommendations              │    │
│  └──────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────┘
```

---

## 📁 Folder Structure

```
Resume_Intelligence_React_Flask/
│
├── README.md                          # Project documentation
├── requirements.txt                   # Backend dependencies
├── environment.yml                    # Conda environment setup
│
├── backend/                           # Flask backend
│   ├── app.py                         # Main Flask application & API endpoints
│   ├── courses.py                     # Course recommendations database
│   ├── requirements.txt               # Python dependencies
│   ├── environment.yml                # Conda environment file
│   └── uploaded_resumes/              # Directory for uploaded resume files
│
├── frontend/                          # React frontend
│   ├── package.json                   # NPM dependencies & scripts
│   ├── tailwind.config.js             # Tailwind CSS configuration
│   ├── postcss.config.js              # PostCSS configuration
│   ├── public/
│   │   └── index.html                 # HTML entry point
│   ├── src/
│   │   ├── App.js                     # Main React component
│   │   ├── index.js                   # React DOM rendering
│   │   ├── index.css                  # Global styles
│   │   └── components/
│   │       ├── UserPage.js            # User dashboard component
│   │       └── AdminPage.js           # Admin analytics component
│   └── img/                           # Image assets
│
├── setup.bat                          # Windows setup script
├── setup_conda.bat                    # Conda environment setup
├── run_backend.bat                    # Backend server launcher
├── run_backend_conda.bat              # Backend with Conda
└── run_frontend.bat                   # Frontend server launcher
```

---

## 🔧 Prerequisites

### System Requirements
- **OS:** Windows 10/11, macOS, or Linux
- **RAM:** Minimum 4GB (8GB recommended)
- **Storage:** 2GB free space

### Software Requirements

#### Backend
- **Python:** 3.8 or higher
- **MySQL Server:** 5.7 or higher
- **Package Manager:** pip or Conda

#### Frontend
- **Node.js:** 14.0 or higher
- **npm:** 6.0 or higher (comes with Node.js)

### Required Packages

**Backend Dependencies:**
```
Flask              - Web framework
Flask-CORS         - Cross-Origin Resource Sharing
PDFMiner3          - PDF text extraction
Pandas             - Data manipulation
PyMySQL            - MySQL database connector
Werkzeug           - WSGI utilities
```

**Frontend Dependencies:**
```
React              - UI library (v18.2.0)
React Router DOM   - Client-side routing (v6.20.0)
Axios              - HTTP client
Recharts           - Chart library
Tailwind CSS       - Utility-first CSS framework
PostCSS            - CSS transformer
```

---

## 📥 Installation Instructions




### Step 1: Backend Setup

#### Option A: Using pip (Windows)
```bash
# Navigate to backend directory
cd backend

# Create a virtual environment
python -m venv venv

# Activate virtual environment
venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt
```

#### Option B: Using Conda (Windows)
```bash
cd backend
conda env create -f environment.yml
conda activate resume_intelligence_env
```

#### Option C: Using the provided batch script
```bash
# From project root
setup_conda.bat
```

### Step 2: Database Setup

1. **Start MySQL Server**
   - Windows: Start MySQL from Services or use `mysql.exe` directly

2. **Update Database Credentials**
   - Edit `backend/app.py`
   - Update the connection details in `get_db_connection()` function:
   ```python
   return pymysql.connect(
       host='localhost',
       user='your_username',      # Your MySQL username
       password='your_password',  # Your MySQL password
       db='cv'                    # Database name
   )
   ```

3. **Create Database**
   - The application will auto-create the database and tables on first run

### Step 3: Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install Node dependencies
npm install

# Tailwind CSS setup (already configured)
npm install -D tailwindcss postcss autoprefixer
```

### Step 4: Environment Configuration

**Backend Environment Variables (if needed):**
```
FLASK_ENV=development
FLASK_DEBUG=True
```

**Frontend Environment Variables:**
```
REACT_APP_API_URL=http://localhost:5000
```

---

## 🚀 Instructions to Run

### Starting the Application

#### Option 1: Manual Execution

**Terminal 1 - Start Backend:**
```bash
cd backend

# If using venv
venv\Scripts\activate
python app.py

# Or with Conda
conda activate resume_intelligence_env
python app.py

# Expected output: Running on http://127.0.0.1:5000
```

**Terminal 2 - Start Frontend:**
```bash
cd frontend

npm start

# Application opens at http://localhost:3000
```

#### Option 2: Using Batch Scripts (Windows)

```bash
# Terminal 1
run_backend_conda.bat

# Terminal 2
run_frontend.bat
```

### Accessing the Application

1. **User Dashboard:** `http://localhost:3000/user`
   - Upload resume (PDF format)
   - View analysis results
   - Get recommendations

2. **Admin Panel:** `http://localhost:3000/admin`
   - View analytics and insights
   - Monitor user submissions

---

## 🛠️ Techniques & Technologies Used

### **Backend Architecture & Design Patterns**

1. **REST API Architecture**
   - RESTful endpoints for CRUD operations
   - Proper HTTP status codes
   - JSON request/response format

2. **Flask Framework Features**
   - Route decorators for endpoint mapping
   - Middleware for request/response handling
   - Error handling and validation

3. **CORS (Cross-Origin Resource Sharing)**
   - Enables frontend-backend communication
   - Secure cross-domain requests

### **Document Processing**

1. **PDFMiner3 Technology**
   - Advanced PDF text extraction
   - Preserves document structure
   - Handles complex PDF layouts
   - LAParams for layout analysis

2. **Text Parsing & Extraction**
   - Regular expressions (regex) for pattern matching
   - String manipulation for data cleaning
   - Keyword extraction from resume text

### **Data Processing & Analysis**

1. **Pandas**
   - Data manipulation and transformation
   - DataFrame operations for analysis
   - CSV/Excel operations

2. **Resume Scoring Algorithm**
   - Keyword matching system
   - Section completeness scoring
   - ATS keyword compatibility
   - Custom scoring formula

3. **Skill Extraction**
   - Natural Language Processing (NLP) concepts
   - Skill database matching
   - Technical skill detection
   - Soft skill identification

### **Database Technology**

1. **MySQL Database**
   - Relational data storage
   - ACID compliance
   - Data persistence

2. **PyMySQL Connector**
   - Python-MySQL bridge
   - Connection pooling (potential)
   - Safe query execution

3. **Database Schema**
   - Normalized table structure
   - Primary key constraints
   - Foreign key relationships
   - Data integrity validation

### **Frontend Architecture & Technologies**

1. **React 18 Features**
   - Functional components with Hooks
   - State management (useState)
   - Side effects (useEffect)
   - Component lifecycle management
   - Virtual DOM for performance

2. **React Router v6**
   - Client-side routing
   - Dynamic route matching
   - Nested routes
   - Route protection patterns

3. **HTTP Communication**
   - Axios library for API calls
   - Request/response interceptors
   - Error handling
   - Asynchronous operations (async/await)

4. **UI/UX Technologies**

   **Tailwind CSS**
   - Utility-first CSS framework
   - Responsive design (mobile-first)
   - Custom component styling
   - Dark mode support
   - Grid & Flexbox layouts

   **Recharts**
   - Data visualization
   - Interactive charts
   - Real-time updates
   - Multiple chart types (bar, line, pie)

### **Advanced Techniques**

1. **Resume Analysis Engine**
   - Multi-section analysis
   - Skill matching algorithms
   - ATS keyword detection
   - Score calculation

2. **Recommendation System**
   - Course recommendation engine
   - Video suggestion algorithm
   - Personalization based on skills
   - Career path prediction

3. **File Handling**
   - Secure file upload (Werkzeug)
   - File validation
   - Unique filename generation
   - Temporary file management

4. **Performance Optimization**
   - Lazy loading components
   - API response optimization
   - Database query optimization
   - Caching strategies (potential)

### **Security Practices**

1. **Input Validation**
   - File type verification (PDF only)
   - Sanitization of user inputs
   - SQL injection prevention

2. **CORS Security**
   - Whitelisted origins
   - Credential handling
   - Method restrictions

3. **Secure File Handling**
   - Werkzeug secure_filename
   - Upload directory isolation
   - File extension validation

### **Software Engineering Principles**

1. **Separation of Concerns**
   - Frontend and backend separation
   - Modular component structure
   - Service layer abstraction

2. **Code Organization**
   - Logical file structure
   - Reusable functions
   - Configuration externalization

3. **API Design**
   - Consistent endpoint naming
   - Proper error responses
   - Request validation

---

## 📊 Key Features

✅ **Resume Upload & Analysis** - Upload PDFs and get instant analysis
✅ **Resume Scoring System** - Get a 0-100 score on resume quality
✅ **Section-wise Feedback** - Detailed feedback on each resume section
✅ **Skill Recommendation** - Identify missing skills and improvements
✅ **Course Recommendations** - Personalized learning paths (Data Science, Web Development, iOS, Android, UI/UX)
✅ **Video Resources** - Resume building and interview preparation videos
✅ **ATS Optimization** - Ensure resume passes automated screening
✅ **Career Field Prediction** - AI-powered job field detection
✅ **User Progress Tracking** - Store and track resume improvement history
✅ **Admin Dashboard** - Analytics and insights for administrators

---

## 🔄 Data Flow

```
1. User Upload
   ↓
2. PDF Parsing (PDFMiner3)
   ↓
3. Text Extraction & Cleaning
   ↓
4. Resume Analysis
   ├─ Score Calculation
   ├─ Skill Extraction
   ├─ Field Prediction
   ├─ ATS Compatibility Check
   └─ Section Analysis
   ↓
5. Recommendation Generation
   ├─ Skill Recommendations
   ├─ Course Matching
   └─ Video Suggestions
   ↓
6. Database Storage (MySQL)
   ↓
7. Results Display (React Frontend)
```

---

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| **MySQL Connection Error** | Ensure MySQL is running, check credentials in `app.py` |
| **PDF Upload Fails** | Verify file is PDF format, check upload folder permissions |
| **Frontend can't reach Backend** | Ensure Flask is running on port 5000, check CORS configuration |
| **Port Already in Use** | Change port in Flask (`app.run(port=5001)`) or React (`PORT=3001`) |
| **Module Not Found** | Run `pip install -r requirements.txt` in backend |
| **npm dependencies error** | Delete `node_modules`, run `npm install` again |

---

## 📈 Future Enhancements

- [ ] Machine Learning model for better skill matching
- [ ] LinkedIn profile integration
- [ ] Job description matching algorithm
- [ ] Real-time ATS score feedback
- [ ] Multi-language support
- [ ] Mobile application (React Native)
- [ ] Advanced analytics dashboard
- [ ] AI-powered resume suggestions (GPT integration)
- [ ] Cover letter generation
- [ ] Interview question generator

---

## 👥 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

## 📝 License

This project is open source and available under the MIT License.

---

## 📧 Contact & Support

For issues, questions, or suggestions, please reach out or create an issue in the project repository.

---

## 📚 Additional Resources

- [React Documentation](https://react.dev)
- [Flask Documentation](https://flask.palletsprojects.com)
- [MySQL Documentation](https://dev.mysql.com/doc)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [PDFMiner3 Guide](https://pypi.org/project/pdfminer3k/)

---

**Happy Resume Building! 🎉**

*Resume Intelligence - Empowering Job Seekers with Data-Driven Insights*

1. Start backend server first (port 5000)
2. Start frontend server (port 3000)
3. Open browser at http://localhost:3000
4. Upload resume as User or login as Admin


"# Resume-Intelligence" 
