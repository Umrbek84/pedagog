import pypdfium2 as pdfium
import os

pdf_dir = r"C:\Users\Monitoring\Desktop\ТОШҚИ МОНИТОРНИНГ\pedagog.umamatov.uz\Vazirlik_Namunaviy_Testlar_2026"
assets_dir = r"C:\Users\Monitoring\Desktop\ТОШҚИ МОНИТОРНИНГ\pedagog.umamatov.uz\assets\questions"
os.makedirs(assets_dir, exist_ok=True)

def crop_diagram(pdf_name, page_idx, box_pt, filename):
    pdf_path = os.path.join(pdf_dir, pdf_name)
    out_path = os.path.join(assets_dir, filename)
    doc = pdfium.PdfDocument(pdf_path)
    page = doc[page_idx]
    img = page.render(scale=3).to_pil()
    w, h = page.get_size()
    sx, sy = img.width / w, img.height / h
    x0, y0, x1, y1 = box_pt
    crop = img.crop((int(x0 * sx), int(y0 * sy), int(x1 * sx), int(y1 * sy)))
    crop.save(out_path)
    print(f"Cropped {filename}: {crop.size}")
    return f"assets/questions/{filename}"

diagrams = [
    # Matematika
    ("01_Matematika (özbek tilida).pdf", 6, (50, 95, 220, 190), "bmba_matem_q24.png"),
    ("01_Matematika (özbek tilida).pdf", 7, (45, 95, 230, 200), "bmba_matem_q25.png"),
    ("01_Matematika (özbek tilida).pdf", 8, (45, 95, 230, 210), "bmba_matem_q27.png"),
    ("01_Matematika (özbek tilida).pdf", 9, (45, 95, 230, 200), "bmba_matem_q28.png"),
    ("01_Matematika (özbek tilida).pdf", 10, (45, 95, 240, 220), "bmba_matem_q30.png"),
    ("01_Matematika (özbek tilida).pdf", 11, (45, 95, 250, 210), "bmba_matem_q31.png"),
    ("01_Matematika (özbek tilida).pdf", 14, (45, 95, 280, 230), "bmba_matem_q39.png"),
    ("01_Matematika (özbek tilida).pdf", 15, (45, 95, 280, 230), "bmba_matem_q40.png"),
    
    # Fizika
    ("07_Fizika (özbek tilida).pdf", 1, (45, 80, 260, 210), "bmba_fiz_q5.png"),
    ("07_Fizika (özbek tilida).pdf", 2, (45, 80, 240, 220), "bmba_fiz_q7.png"),
    ("07_Fizika (özbek tilida).pdf", 4, (45, 80, 240, 210), "bmba_fiz_q11.png"),
    
    # Kimyo
    ("25_Kimyo (özbek tilida).pdf", 5, (45, 75, 230, 150), "bmba_chem_q16.png"),
    ("25_Kimyo (özbek tilida).pdf", 10, (40, 60, 550, 130), "bmba_chem_q33.png"),
    
    # Biologiya
    ("31_Biologiya (özbek tilida).pdf", 3, (320, 550, 535, 645), "bmba_bio_q16.png"),
    ("31_Biologiya (özbek tilida).pdf", 5, (50, 440, 255, 600), "bmba_bio_q24.png"),
    
    # Geografiya
    ("10_Geografiya (özbek tilida).pdf", 1, (50, 440, 295, 610), "bmba_geo_p2.png"),
    ("10_Geografiya (özbek tilida).pdf", 4, (335, 110, 585, 425), "bmba_geo_p5.png"),
    ("10_Geografiya (özbek tilida).pdf", 5, (50, 130, 295, 440), "bmba_geo_p6_1.png"),
    ("10_Geografiya (özbek tilida).pdf", 5, (325, 115, 570, 295), "bmba_geo_p6_2.png"),
]

for pdf_name, p_idx, box, fname in diagrams:
    crop_diagram(pdf_name, p_idx, box, fname)

print("\nAll diagrams successfully cropped and saved into assets/questions/!")
