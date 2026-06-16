from flask import Flask, request, jsonify
from flask_cors import CORS
from werkzeug.utils import secure_filename
import os
import pymysql
import pandas as pd
from datetime import datetime
import base64
import io
from pdfminer3.layout import LAParams
from pdfminer3.pdfpage import PDFPage
from pdfminer3.pdfinterp import PDFResourceManager, PDFPageInterpreter
from pdfminer3.converter import TextConverter
import random
import re
from courses import ds_course, web_course, android_course, ios_course, uiux_course, resume_videos, interview_videos

app = Flask(__name__)
CORS(app)

UPLOAD_FOLDER = './uploaded_resumes'
os.makedirs(UPLOAD_FOLDER, exist_ok=True)
app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER

def get_db_connection():
    return pymysql.connect(host='localhost', user='root', password='Aditya@2003#', db='cv')

def init_db():
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("CREATE DATABASE IF NOT EXISTS CV;")
    cursor.execute("""CREATE TABLE IF NOT EXISTS user_data (
        ID INT NOT NULL AUTO_INCREMENT,
        Name varchar(500) NOT NULL,
        Email_ID VARCHAR(500) NOT NULL,
        resume_score VARCHAR(8) NOT NULL,
        Timestamp VARCHAR(50) NOT NULL,
        Page_no VARCHAR(5) NOT NULL,
        Predicted_Field VARCHAR(100),
        User_level VARCHAR(100),
        Actual_skills TEXT,
        Recommended_skills TEXT,
        Recommended_courses TEXT,
        PRIMARY KEY (ID));""")
    conn.commit()
    conn.close()

init_db()

def pdf_reader(file_path):
    resource_manager = PDFResourceManager()
    fake_file_handle = io.StringIO()
    converter = TextConverter(resource_manager, fake_file_handle, laparams=LAParams())
    page_interpreter = PDFPageInterpreter(resource_manager, converter)
    with open(file_path, 'rb') as fh:
        for page in PDFPage.get_pages(fh, caching=True, check_extractable=True):
            page_interpreter.process_page(page)
        text = fake_file_handle.getvalue()
    converter.close()
    fake_file_handle.close()
    return text

def extract_resume_data(filepath):
    text = pdf_reader(filepath)
    
    # Extract email
    email_pattern = r'[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}'
    emails = re.findall(email_pattern, text)
    email = emails[0] if emails else 'N/A'
    
    # Extract phone
    phone_pattern = r'[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}'
    phones = re.findall(phone_pattern, text)
    phone = phones[0] if phones else 'N/A'
    
    # Extract name (first line usually)
    lines = [line.strip() for line in text.split('\n') if line.strip()]
    name = lines[0] if lines else 'N/A'
    
    # Count pages
    with open(filepath, 'rb') as f:
        pages = list(PDFPage.get_pages(f))
        no_of_pages = len(pages)
    
    # Extract skills
    skill_keywords = ['python', 'java', 'javascript', 'react', 'angular', 'node', 'django', 'flask',
                     'tensorflow', 'keras', 'pytorch', 'machine learning', 'deep learning',
                     'html', 'css', 'sql', 'mongodb', 'aws', 'docker', 'kubernetes',
                     'android', 'flutter', 'kotlin', 'swift', 'ios', 'figma', 'adobe xd',
                     'git', 'c++', 'c#', 'php', 'laravel', 'spring boot', 'tailwind']
    
    text_lower = text.lower()
    skills = [skill for skill in skill_keywords if skill in text_lower]
    
    return {
        'name': name,
        'email': email,
        'mobile_number': phone,
        'no_of_pages': no_of_pages,
        'skills': skills
    }

@app.route('/api/upload-resume', methods=['POST'])
def upload_resume():
    if 'file' not in request.files:
        return jsonify({'error': 'No file uploaded'}), 400
    
    file = request.files['file']
    if file.filename == '':
        return jsonify({'error': 'No file selected'}), 400
    
    filename = secure_filename(file.filename)
    filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
    file.save(filepath)
    
    resume_data = extract_resume_data(filepath)
    resume_text = pdf_reader(filepath).lower()
    
    no_of_pages = resume_data.get('no_of_pages', 1)
    if no_of_pages == 1:
        cand_level = "Beginner"
    elif no_of_pages == 2:
        cand_level = "Intermediate"
    else:
        cand_level = "Advanced"
    
    ds_keyword = ['tensorflow','keras','pytorch','machine learning','deep learning','flask','streamlit','nlp','python']
    web_keyword = ['react', 'django', 'node js', 'php', 'laravel', 'javascript', 'angular', 'flask','java','spring boot','html','css','tailwind']
    android_keyword = ['android','flutter','kotlin','xml','java','react-native','dart']
    ios_keyword = ['ios','swift','cocoa','xcode']
    uiux_keyword = ['ux','figma','adobe xd','ui','prototyping','wireframes','photoshop']
    
    recommended_skills = []
    reco_field = ''
    rec_courses = []
    
    skills = resume_data.get('skills', [])
    for skill in skills:
        if skill.lower() in ds_keyword:
            reco_field = 'Data Science & ML Engineer'
            recommended_skills = ['Data Visualization','Predictive Analysis','ML Algorithms','Keras','Pytorch','Tensorflow','Flask']
            rec_courses = random.sample(ds_course, min(5, len(ds_course)))
            break
        elif skill.lower() in web_keyword:
            reco_field = 'Web Development & Software Engineer'
            recommended_skills = ['React','Django','Node JS','Flask','Javascript','Angular']
            rec_courses = random.sample(web_course, min(5, len(web_course)))
            break
        elif skill.lower() in android_keyword:
            reco_field = 'Android Development'
            recommended_skills = ['Android','Flutter','Kotlin','Java','SQLite']
            rec_courses = random.sample(android_course, min(5, len(android_course)))
            break
        elif skill.lower() in ios_keyword:
            reco_field = 'IOS Development'
            recommended_skills = ['Swift','Cocoa','Xcode','SQLite']
            rec_courses = random.sample(ios_course, min(5, len(ios_course)))
            break
        elif skill.lower() in uiux_keyword:
            reco_field = 'UI-UX Development'
            recommended_skills = ['Figma','Adobe XD','Prototyping','User Research']
            rec_courses = random.sample(uiux_course, min(5, len(uiux_course)))
            break
    
    resume_score = 0
    if any(word in resume_text for word in ['objective', 'summary']):
        resume_score += 10
    if 'education' in resume_text:
        resume_score += 10
    if any(word in resume_text for word in ['internship', 'experience']):
        resume_score += 15
    if 'achievements' in resume_text:
        resume_score += 10
    if 'projects' in resume_text:
        resume_score += 20
    if any(word in resume_text for word in ['certifications', 'certificates']):
        resume_score += 10
    if 'skills' in resume_text:
        resume_score += 10
    
    timestamp = datetime.now().strftime('%Y-%m-%d_%H:%M:%S')
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("""INSERT INTO user_data VALUES (0,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s)""",
                   (resume_data.get('name', 'N/A'), resume_data.get('email', 'N/A'), 
                    str(resume_score), timestamp, str(no_of_pages), reco_field, 
                    cand_level, str(skills), str(recommended_skills), str(rec_courses)))
    conn.commit()
    conn.close()
    
    with open(filepath, 'rb') as f:
        pdf_base64 = base64.b64encode(f.read()).decode('utf-8')
    
    return jsonify({
        'name': resume_data.get('name', 'N/A'),
        'email': resume_data.get('email', 'N/A'),
        'mobile': resume_data.get('mobile_number', 'N/A'),
        'pages': no_of_pages,
        'level': cand_level,
        'skills': skills,
        'recommended_skills': recommended_skills,
        'field': reco_field,
        'courses': rec_courses,
        'score': resume_score,
        'pdf': pdf_base64,
        'resume_video': random.choice(resume_videos),
        'interview_video': random.choice(interview_videos)
    })

@app.route('/api/admin/login', methods=['POST'])
def admin_login():
    data = request.json
    if data.get('username') == 'Aditya' and data.get('password') == 'qwerty123':
        return jsonify({'success': True})
    return jsonify({'success': False}), 401

@app.route('/api/admin/data', methods=['GET'])
def get_admin_data():
    conn = get_db_connection()
    df = pd.read_sql('SELECT * FROM user_data', conn)
    conn.close()
    
    data = df.to_dict('records')
    field_counts = df['Predicted_Field'].value_counts().to_dict()
    level_counts = df['User_level'].value_counts().to_dict()
    
    return jsonify({
        'users': data,
        'analytics': {
            'fields': field_counts,
            'levels': level_counts
        }
    })

@app.route('/api/admin/export', methods=['GET'])
def export_data():
    conn = get_db_connection()
    df = pd.read_sql('SELECT * FROM user_data', conn)
    conn.close()
    
    csv = df.to_csv(index=False)
    return jsonify({'csv': csv})

if __name__ == '__main__':
    app.run(debug=True, port=5000)
