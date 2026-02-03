import streamlit as st

def render_footer():
    st.markdown("---")
    st.subheader("📞 Contact Me")

    linkedin_logo = '''
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
    <i class="fa-brands fa-linkedin" style="font-size: 28px; color: #0A66C2;"></i>
    '''
    github_logo = '''
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
    <i class="fa-brands fa-github" style="font-size: 28px; color: white;"></i>
    '''
    email_logo = '''
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
    <i class="fa-solid fa-envelope" style="font-size: 28px; color: #D44638;"></i>
    '''

    linkedin_link = "https://www.linkedin.com/in/akmal-shahib-maulana/"
    github_link = "https://github.com/shohibbb"
    email = "akmalshahibmaulana@gmail.com"

    col1, col2, col3 = st.columns(3)

    st.markdown(
        "<div style='opacity:0.6; font-size:14px; text-align:center;'>"
        "© 2026 Akmal Shahib Maulana | Data & AI Portfolio"
        "</div>",
        unsafe_allow_html=True
    )
    
    with col1:
        st.markdown(email_logo, unsafe_allow_html=True)
        st.markdown(email)

    with col2:
        st.markdown(linkedin_logo, unsafe_allow_html=True)
        st.markdown(f"[LinkedIn]({linkedin_link})")

    with col3:
        st.markdown(github_logo, unsafe_allow_html=True)
        st.markdown(f"[GitHub]({github_link})")
