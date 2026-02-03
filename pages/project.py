import streamlit as st

def project():
    st.header("📂 Projects", divider="rainbow")

    # =========================
    # Project 1
    # =========================
    st.subheader("🧪 Generative Adversarial Attacks on Medical Text Classification Models")
    st.write(
        "- **Objective:** Mengevaluasi kerentanan model machine learning dan transformer-based models "
        "pada tugas klasifikasi teks medis.\n"
        "- **Techniques:** Generative Adversarial Attack (TextFooler re-implementation via TextAttack), "
        "adversarial text perturbation, semantic and linguistic constraint validation.\n"
        "- **Modeling:** Classical machine learning models and transformer-based NLP models for medical text classification.\n"
        "- **Achievement:** Berhasil mengungkap kerentanan model NLP medis terhadap perubahan teks kecil "
        "yang tetap mempertahankan makna dan keterbacaan klinis, serta memberikan insight penting terkait "
        "keandalan dan keamanan sistem AI di domain healthcare."
    )
    st.write("🔗 [Documentations](https://gaa-on-med-text-doc.readthedocs.io/en/latest/index.html)")


    # =========================
    # Project 2
    # =========================
    st.subheader("📊 Sentiment Analysis on Tokopedia Mobile Apps")
    st.write(
        "- **Objective:** Menganalisis sentimen pengguna terhadap aplikasi Tokopedia berdasarkan ulasan di Google Play.\n"
        "- **Techniques:** Text preprocessing, feature extraction using TF-IDF, FastText, and GloVe embeddings.\n"
        "- **Modeling:** Support Vector Machine (SVM), Random Forest, and GRU-based deep learning model.\n"
        "- **Achievement:** Berhasil membangun dan membandingkan beberapa model klasifikasi sentimen untuk menangkap pola sentimen pengguna secara efektif."
    )
    st.write("🔗 [Jupyter Notebook / Colab](https://drive.google.com/drive/folders/17a1R3NZeBc3aYN0vJSDB9Zlp-4Z8oRBy?usp=sharing)")


    # =========================
    # Project 3
    # =========================
    st.subheader("📈 Clustering and Classification on Fashion Retail Sales")
    st.write(
        "- **Objective:** Mengidentifikasi pola pembelian pelanggan pada data penjualan fashion retail.\n"
        "- **Techniques:** Data preprocessing, PCA, clustering (unsupervised learning), supervised classification.\n"
        "- **Achievement:** Berhasil mengelompokkan pelanggan berdasarkan karakteristik pembelian dan membangun model prediksi kategori pelanggan."
    )
    st.write("🔗 [Jupyter Notebook / Colab](https://drive.google.com/drive/folders/15U54ZY3geHv3jqVnBrX-fhzHl36d0Kxd?usp=sharing)")

    # =========================
    # Project 4
    # =========================
    st.subheader("🧵 NUSA BATIK – Batik Pattern Classification Website")
    st.write(
        "- **Objective:** Membangun website edukatif untuk mendeteksi dan mengenalkan pola batik Indonesia.\n"
        "- **Techniques:** Convolutional Neural Network (CNN), image classification, HTML, Bootstrap, JavaScript.\n"
        "- **Achievement:** Menghasilkan sistem klasifikasi pola batik berbasis web yang dapat digunakan secara interaktif oleh pengguna."
    )
    st.write("🔗 [GitHub](https://github.com/shohibbb/Nusa-Batik)")

    # =========================
    # Project 5
    # =========================
    st.subheader("📊 Regression Analysis on Netflix Movies & TV Shows Ratings")
    st.write(
        "- **Objective:** Mengetahui faktor-faktor yang memengaruhi rating film dan TV shows di Netflix.\n"
        "- **Techniques:** Exploratory Data Analysis (EDA), regression modeling, statistical analysis.\n"
        "- **Achievement:** Mengidentifikasi variabel signifikan yang berkontribusi terhadap rating konten Netflix."
    )
    if st.button("🖼️ View Research Poster"):
        st.switch_page("pages/poster.py")


    # =========================
    # Project 6
    # =========================
    st.subheader("📚 MyComic – Flutter Mobile Application")
    st.write(
        "- **Objective:** Mengembangkan aplikasi mobile untuk membaca komik secara digital.\n"
        "- **Techniques:** Flutter, GetX architecture, Firebase, Appwrite.\n"
        "- **Achievement:** Berhasil membangun aplikasi mobile dengan sistem autentikasi dan manajemen data terintegrasi."
    )
    st.write("🔗 [GitHub](https://github.com/shohibbb/Mobile)")
