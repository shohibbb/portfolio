import streamlit as st

def experience():
    st.header("🎓 Experience", divider='rainbow')

    # Custom CSS for styling
    st.markdown("""
    <style>
        .exp-title {
            font-size: 22px;
            font-weight: bold;
            color: #87CEEB; /* Sky Blue */
        }
        .exp-duration {
            font-size: 18px;
            font-style: italic;
            color: #D3D3D3; /* Light Gray */
        }
        .exp-details {
            font-size: 16px;
            color: #E0FFFF; /* Light Cyan */
        }
        .volunteer-title {
            font-size: 20px;
            font-weight: bold;
            color: #4A90E2; /* Blue */
        }
        .volunteer-duration {
            font-size: 16px;
            font-style: italic;
            color: #6c757d; /* Gray */
        }
        .volunteer-detail {
            font-size: 16px;
            color: #E0FFFF; /* Light Cyan */
        }
    </style>
    """, unsafe_allow_html=True)

    # Course Experience
    st.subheader("📚 Course Experience")
    course_data = [
        {
        "title": "Dicoding X Id Camp - Machine Learning Path",
        "duration": "Jan 2025 - Present",
        "details": [
            "Completed foundational courses in Artificial Intelligence (AI), Machine Learning, Data Visualization, and Python programming.",
            "Applied PCA for feature selection in clustering, achieving a silhouette score of 0.88.",
            "Built classification models (XGBoost and Logistic Regression) with 1.0 accuracy and F1-score, validating the clustering results.",
            "Enhanced practical skills in data preprocessing, feature selection, clustering, and classification."
        ]
        },
        {
            "title": "MSIB Batch 6 - Data Science",
            "duration": "Feb 2024 - Jul 2024",
            "details": [
                "Hands-on experience in data science, NLP (LSTM, Bi-LSTM), and computer vision (CNN).",
                "Deployed AI models using HTML, CSS, JavaScript, React JS, and Streamlit.",
                "Performed data analysis using Python, SQL, and R Studio; built dashboards with Google Looker.",
                "Led the frontend of the NUSABATIK website using HTML, Bootstrap, and JavaScript.",
                "Delivered two webinars on Data Visualization and Regression Analysis."
            ]
        },
        {
            "title": "Dicoding X Id Camp - Data Science Path (Beginner Course)",
            "duration": "Sep 2023 - Nov 2023",
            "details": [
                "Built a strong foundation in data science and analytics.",
                "Mastered Python, SQL, and data visualization techniques.",
                "Gained hands-on experience with libraries like Pandas, NumPy, and Matplotlib.",
                "Explored basic machine learning algorithms and predictive modeling."
            ]
        },
    ]

    for course in course_data:
        with st.container():
            st.markdown(f'<div class="exp-title">{course["title"]}</div>', unsafe_allow_html=True)
            st.markdown(f'<div class="exp-duration">{course["duration"]}</div>', unsafe_allow_html=True)
            for detail in course["details"]:
                st.markdown(f'<div class="exp-details">🔹 {detail}</div>', unsafe_allow_html=True)
            st.markdown('</div>', unsafe_allow_html=True)

    # Education Section
    st.subheader("🏫 Education")

    education_data = {
        "institution": "University of Muhammadiyah Malang (B.Sc. in Computer Science)",
        "duration": "Sep 2020 - Jul 2024",
        "gpa": "GPA: 3.61/4.00",
        "highlights": ["Capstone Project on Generative Adversarial Attacks", "Specialized in AI & Machine Learning"]
    }

    with st.container():
        st.markdown(f'<div class="exp-title">{education_data["institution"]}</div>', unsafe_allow_html=True)
        st.markdown(f'<div class="exp-duration">📅 {education_data["duration"]}</div>', unsafe_allow_html=True)
        st.markdown(f'<div class="exp-details">🎓 {education_data["gpa"]}</div>', unsafe_allow_html=True)
        for highlight in education_data["highlights"]:
            st.markdown(f'<div class="exp-details">🔹 {highlight}</div>', unsafe_allow_html=True)
        st.markdown('</div>', unsafe_allow_html=True)

    # Volunteer
    st.subheader("🤝 Volunteers")

    volunteer_data = [
        {
            "title": "Liasion Officer of Pengenalan Studi Mahasiswa Baru(PESMABA) Faculty of Engineering, UMM",
            "duration": "Feb 2024 - Jul 2024",
            "details": [
                "Developed the frontend of the NUSABATIK website using HTML, Bootstrap, and JavaScript, ensuring a responsive and user-friendly experience.",
                "Collaborated with designers, backend developers, and stakeholders to integrate design and functionality seamlessly.",
                "Ensured pixel-perfect implementation and optimized website performance."
            ]
        },
    ]

    for volunteer in volunteer_data:
        col1, col2 = st.columns([6, 2])

        with col1:
            st.markdown(f'<div class="volunteer-title">{volunteer["title"]}</div>', unsafe_allow_html=True)
            st.markdown(f'<div class="volunteer-duration">{volunteer["duration"]}</div>', unsafe_allow_html=True)
            for detail in volunteer["details"]:
                st.markdown(f'<div class="volunteer-detail">🔹 {detail}</div>', unsafe_allow_html=True)
        
        with col2:
            st.image("images\Documentation_of_LO_and_Participant.jpg")
            st.image("images/Documentation of LO and Participant.jpg")

    st.markdown("Check out more details on [my LinkedIn profile](https://www.linkedin.com/in/akmal-shahib-maulana/)")
