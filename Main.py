import streamlit as st
from pages.experience import experience
from pages.portfolio import portfolio
from pages.contact import contact

st.set_page_config(page_title="Portofolio", page_icon="📂", layout="wide", initial_sidebar_state="collapsed")

# Load custom CSS
def load_css(file_name):
    with open(file_name) as f:
        st.markdown(f"<style>{f.read()}</style>", unsafe_allow_html=True)

# Panggil fungsi untuk memuat CSS
load_css("src/styles.css")

def home():
    st.header("About Me", divider='rainbow')
    
    col1, col2, col3 = st.columns([2, 0.3, 1])
    with col1:
        st.markdown("""
            <h1 style="text-align: center; color: #ff6347; font-size: 36px;">
        👋 Hi there, my name is <span style="font-weight: bold;">Akmal Shahib Maulana!</span>
            </h1>
        """, unsafe_allow_html=True)

        st.write("""
        I am an aspiring Data Science and Artificial Intelligence (AI) enthusiast with a strong passion for leveraging data to solve real-world problems. While I am still in the early stages of my career and actively seeking opportunities to gain more professional experience, I have been consistently building my skills through hands-on projects and self-directed learning. My journey so far has equipped me with a solid foundation in data analysis, machine learning, and AI, and I am eager to contribute to innovative projects in these fields.

        I have worked on several data science and AI projects that showcase my technical abilities and problem-solving skills. These include tabular data analysis, sentiment analysis, image classification, audio classification, and advanced techniques like Generative Adversarial Networks (GANs) for image data. My academic journey culminated in a capstone project on Generative Adversarial Attacks (GAA) for text data, which not only deepened my understanding of AI but also honed my ability to tackle complex challenges. These projects reflect my commitment to continuous learning and my ability to apply theoretical knowledge to practical scenarios.

        My career interests lie firmly in the fields of data science and AI, where I aim to contribute to cutting-edge solutions that drive innovation and decision-making. I am particularly passionate about exploring the potential of AI in transforming industries and improving lives. My goal is to work in a dynamic and collaborative environment where I can further develop my skills, learn from experienced professionals, and make meaningful contributions to impactful projects. I am excited about the opportunities ahead and look forward to connecting with like-minded professionals in the industry.
        """)

    with col3:
        st.image("images/Profile.jpg", width=290)

    # Skills categorized
    st.subheader("My Skills", divider="violet")
    data_scientist = ["Machine Learning", "Deep Learning", "Artificial Intelligence"]
    data_analyst = ["Data Analysis", "Data Visualization", "MySQL"]
    ml_engineer = ["Python", "React.JS", "Solution Implementation"]

    col1, col2, col3 = st.columns(3)

    with col1:
        st.subheader("🔬 Data Scientist")
        for skill in data_scientist:
            st.markdown(f'<span class="skill-badge">{skill}</span>', unsafe_allow_html=True)

    with col2:
        st.subheader("📊 Data Analyst")
        for skill in data_analyst:
            st.markdown(f'<span class="skill-badge analyst">{skill}</span>', unsafe_allow_html=True)

    with col3:
        st.subheader("🤖 ML Engineer")
        for skill in ml_engineer:
            st.markdown(f'<span class="skill-badge engineer">{skill}</span>', unsafe_allow_html=True)

# Sidebar Navigation
st.sidebar.title("Navigation")
page = st.sidebar.radio("Go to:", ["Home", "Experience", "Portfolio", "Contact"])

# Centering buttons using a container
st.markdown('<div class="button-container">', unsafe_allow_html=True)

col1, col2, col3, col4 = st.columns(4)

with col1:
    if st.button("🏠 Home", key="home", help="Go to Home"):
        st.session_state["page"] = "Home"
with col2:
    if st.button("📜 Experience", key="experience", help="Go to Experience"):
        st.session_state["page"] = "Experience"
with col3:
    if st.button("📁 Portfolio", key="portfolio", help="Go to Portfolio"):
        st.session_state["page"] = "Portfolio"
with col4:
    if st.button("📞 Contact", key="contact", help="Go to Contact"):
        st.session_state["page"] = "Contact"

st.markdown('</div>', unsafe_allow_html=True)  # Closing the div container

# Ensure consistency between sidebar and button clicks
if "page" in st.session_state:
    page = st.session_state["page"]

# Page Content
if page == "Home":
    home()
elif page == "Experience":
    experience()
elif page == "Portfolio":
    portfolio()
elif page == "Contact":
    contact()
