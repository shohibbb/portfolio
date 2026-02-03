import streamlit as st
import streamlit.components.v1 as components

st.header("🖼️ Netflix Rating Regression – Research Poster", divider="rainbow")

st.markdown(
    """
    This poster presents a regression-based data analysis project
    that investigates key factors influencing movie and TV show ratings
    on Netflix.
    """
)

# Embed PDF (Google Drive)
components.iframe(
    "https://drive.google.com/file/d/1e1JwdKT5rbnaXMUZIA18f5VCooPl05bx/preview",
    width=900,
    height=600
)


