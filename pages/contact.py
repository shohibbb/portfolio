import streamlit as st

def contact():
    st.header("📞 Contact Me", divider='rainbow')
    

    # Font Awesome Icons
    linkedin_logo = '''
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
    <i class="fa-brands fa-linkedin" style="font-size: 32px; color: #0A66C2;"></i>
    '''
    github_logo = '''
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
    <i class="fa-brands fa-github" style="font-size: 32px; color: white;"></i>
    '''
    email_logo = '''
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
    <i class="fa-solid fa-envelope" style="font-size: 32px; color: #D44638;"></i>
    '''

    # Contact Information
    linkedin_link = "https://www.linkedin.com/in/akmal-shahib-maulana/"
    github_link = "https://github.com/shohibbb"
    email = "akmalshahibmaulana@gmail.com"

    # Contact Cards
    def contact_card(icon, label, link=None):
        col1, col2 = st.columns([0.1, 3])
        with col1:
            st.write(icon, unsafe_allow_html=True)
        with col2:
            if link:
                st.markdown(f"##### [{label}]({link})")
            else:
                st.markdown(f"##### {label}")

    with st.container():
        contact_card(email_logo, email)
        contact_card(linkedin_logo, "LinkedIn Profile", linkedin_link)
        contact_card(github_logo, "GitHub Profile", github_link)

