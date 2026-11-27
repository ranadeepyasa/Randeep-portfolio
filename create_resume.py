from reportlab.lib.pagesizes import letter
from reportlab.pdfgen import canvas
import os

os.makedirs('public', exist_ok=True)
pdf_path = 'public/Ranadeep_Reddy_Yasa_Resume.pdf'
c = canvas.Canvas(pdf_path, pagesize=letter)
w, h = letter

# Header
c.setFont('Helvetica-Bold', 22)
c.drawString(50, h - 50, 'RANADEEP REDDY YASA')

c.setFont('Helvetica', 10)
c.drawString(50, h - 68, 'Hyderabad, India | +91 90146 85763 | ranadeepreddyyasa@gmail.com')
c.drawString(50, h - 82, 'github.com/ranadeepyasa | linkedin.com/in/ranadeep-reddy-yasa-0775432ba')

c.setStrokeColorRGB(0.7, 0.7, 0.7)
c.line(50, h - 92, w - 50, h - 92)

# Summary
y = h - 110
c.setFont('Helvetica-Bold', 12)
c.drawString(50, y, 'SUMMARY')
c.setFont('Helvetica', 9)
y -= 16
summary_text = [
    'B.Tech student specializing in Artificial Intelligence & Machine Learning, with hands-on experience in Python, machine',
    'learning, data analysis, and frontend development. Interested in building full-stack applications, working with Large',
    'Language Models (LLMs), and turning data into actionable insights. Seeking opportunities in Full Stack Development,',
    'AI/ML, LLMs, and Data Analytics.'
]
for line in summary_text:
    c.drawString(50, y, line)
    y -= 13

# Education
y -= 10
c.setFont('Helvetica-Bold', 12)
c.drawString(50, y, 'EDUCATION')
y -= 16
c.setFont('Helvetica-Bold', 10)
c.drawString(50, y, 'Bachelor of Technology (B.Tech) — Artificial Intelligence & Machine Learning')
c.setFont('Helvetica', 9)
y -= 14
c.drawString(50, y, 'Woxsen University | 2024 – 2028')

# Technical Skills
y -= 20
c.setFont('Helvetica-Bold', 12)
c.drawString(50, y, 'TECHNICAL SKILLS')
y -= 16
skills = [
    ('Programming:', 'Python, Java, C'),
    ('AI & Machine Learning:', 'Machine Learning Fundamentals, Supervised & Unsupervised Learning, Feature Engineering, Model Training'),
    ('Data Science & Libraries:', 'NumPy, Pandas, Matplotlib, Scikit-learn'),
    ('Frontend Development:', 'HTML, CSS, JavaScript, Web Design, UI Development'),
    ('Databases:', 'MySQL'),
    ('Core:', 'Data Structures & Algorithms, DAA, DBMS, Data Analysis & Visualization, Statistics & Probability, OOP')
]
for k, v in skills:
    c.setFont('Helvetica-Bold', 9)
    c.drawString(50, y, k)
    c.setFont('Helvetica', 9)
    c.drawString(180, y, v)
    y -= 14

# Projects
y -= 10
c.setFont('Helvetica-Bold', 12)
c.drawString(50, y, 'ACADEMIC PROJECTS')
y -= 16
projects = [
    ('Route Planning System Using Graph Algorithms', "Developed route planning system using Dijkstra's Algorithm and BFS."),
    ('Student Performance Tracker', 'Built application for tracking academic performance with structured data handling.'),
    ('Heart Disease Risk Prediction System', 'Developed ML prediction system using preprocessing, model training, and evaluation.'),
    ('Personalized Music Recommendation System', 'Built music recommendation system using ML and data analysis techniques.'),
    ('Online Examination System', 'Developed online examination platform with question management, testing, and result processing.')
]
for title, desc in projects:
    c.setFont('Helvetica-Bold', 9)
    c.drawString(50, y, f'• {title}:')
    c.setFont('Helvetica', 9)
    c.drawString(260, y, desc)
    y -= 14

# Experience
y -= 10
c.setFont('Helvetica-Bold', 12)
c.drawString(50, y, 'EXPERIENCE')
y -= 16
c.setFont('Helvetica-Bold', 9)
c.drawString(50, y, '• Machine Learning Intern — Learn Depth Academy | Completed')
c.setFont('Helvetica', 9)
y -= 13
c.drawString(60, y, 'Completed Machine Learning internship, gaining practical exposure to ML concepts and applied problem-solving.')
y -= 15
c.setFont('Helvetica-Bold', 9)
c.drawString(50, y, "• Frontend Developer — C Bhanu's Interiors | Completed Website (cbhanusinteriors.in)")
c.setFont('Helvetica', 9)
y -= 13
c.drawString(60, y, 'Designed and developed modern, responsive website with structured sections, styling, layouts, and interactive UI.')

# Certifications
y -= 15
c.setFont('Helvetica-Bold', 12)
c.drawString(50, y, 'CERTIFICATIONS')
y -= 16
c.setFont('Helvetica', 9)
c.drawString(50, y, '• Microsoft GitHub Foundations   • Data Structures Using Python   • Java Programming: Solving Problems')
y -= 13
c.drawString(50, y, '• Object-Oriented Design')

c.save()
print('PDF created successfully at:', pdf_path)
