import os, sys, re, json, random
import pdfplumber

pdf_dir = r"C:\Users\Monitoring\Desktop\ТОШҚИ МОНИТОРНИНГ\pedagog.umamatov.uz\Vazirlik_Namunaviy_Testlar_2026"
assets_dir = r"C:\Users\Monitoring\Desktop\ТОШҚИ МОНИТОРНИНГ\pedagog.umamatov.uz\assets\questions"
db_path = r"C:\Users\Monitoring\Desktop\ТОШҚИ МОНИТОРНИНГ\pedagog.umamatov.uz\questions_db.js"

image_map = {
    ("Matematika", 24): "assets/questions/bmba_matem_q24.png",
    ("Matematika", 25): "assets/questions/bmba_matem_q25.png",
    ("Matematika", 27): "assets/questions/bmba_matem_q27.png",
    ("Matematika", 28): "assets/questions/bmba_matem_q28.png",
    ("Matematika", 30): "assets/questions/bmba_matem_q30.png",
    ("Matematika", 31): "assets/questions/bmba_matem_q31.png",
    ("Matematika", 39): "assets/questions/bmba_matem_q39.png",
    ("Matematika", 40): "assets/questions/bmba_matem_q40.png",
    
    ("Fizika", 5): "assets/questions/bmba_fiz_q5.png",
    ("Fizika", 7): "assets/questions/bmba_fiz_q7.png",
    ("Fizika", 11): "assets/questions/bmba_fiz_q11.png",
    
    ("Kimyo", 16): "assets/questions/bmba_chem_q16.png",
    ("Kimyo", 33): "assets/questions/bmba_chem_q33.png",
    ("Kimyo", 34): "assets/questions/bmba_chem_q33.png",
    ("Kimyo", 35): "assets/questions/bmba_chem_q33.png",
    
    ("Biologiya", 16): "assets/questions/bmba_bio_q16.png",
    ("Biologiya", 24): "assets/questions/bmba_bio_q24.png",
    
    ("Geografiya", 4): "assets/questions/bmba_geo_p2.png",
    ("Geografiya", 17): "assets/questions/bmba_geo_p5.png",
    ("Geografiya", 21): "assets/questions/bmba_geo_p6_1.png",
    ("Geografiya", 23): "assets/questions/bmba_geo_p6_2.png",
}

sub_codes = {
    "Matematika": "mat",
    "Ona tili": "ona",
    "Fizika": "fiz",
    "Geografiya": "geo",
    "Tarix": "tar",
    "Huquq": "huq",
    "Kimyo": "kim",
    "Biologiya": "bio",
    "Jismoniy tarbiya": "jism",
    "Musiqa": "mus",
    "Boshlang'ich ta'lim": "bosh"
}

def extract_pdf_lines(pdf_path, is_2col=False):
    lines = []
    with pdfplumber.open(pdf_path) as pdf:
        for page in pdf.pages:
            if not is_2col:
                text = page.extract_text() or ""
                lines.extend(text.split("\n"))
            else:
                mid_x = page.width / 2
                words = page.extract_words()
                col1 = [w for w in words if w['x0'] < mid_x and 35 < w['top'] < page.height - 35]
                col2 = [w for w in words if w['x0'] >= mid_x and 35 < w['top'] < page.height - 35]
                
                def assemble(w_list):
                    col_lines = []
                    cur = []
                    last_top = None
                    for w in sorted(w_list, key=lambda x: (x['top'], x['x0'])):
                        if last_top is None or abs(w['top'] - last_top) < 4:
                            cur.append(w['text'])
                            last_top = w['top']
                        else:
                            col_lines.append(" ".join(cur))
                            cur = [w['text']]
                            last_top = w['top']
                    if cur:
                        col_lines.append(" ".join(cur))
                    return col_lines
                lines.extend(assemble(col1))
                lines.extend(assemble(col2))
    return lines

def parse_pdf_file(fname, subject_name, is_2col, max_q=40):
    pdf_path = os.path.join(pdf_dir, fname)
    if not os.path.exists(pdf_path):
        return []
    lines = extract_pdf_lines(pdf_path, is_2col)
    
    cleaned_lines = []
    for l in lines:
        s = l.strip()
        if re.search(r"BMBA|T-\d+|Namunaviy|varaqasiga|Diqqat", s):
            continue
        if s in ["A", "B", "C", "D", "M"]:
            continue
        cleaned_lines.append(s)
        
    q_map = {}
    current_num = None
    cur_block = []
    q_re = re.compile(r"^([1-9][0-9]?)\.\s*(?:\[\d+\])?\s*(.*)$")
    
    for l in cleaned_lines:
        m = q_re.match(l)
        if m:
            num = int(m.group(1))
            if num <= max_q:
                if current_num is not None:
                    q_map[current_num] = cur_block
                current_num = num
                cur_block = [m.group(2)]
                continue
        if current_num is not None:
            cur_block.append(l)
    if current_num is not None:
        q_map[current_num] = cur_block
        
    parsed_questions = []
    for num, q_lines in sorted(q_map.items()):
        block = " ".join([x for x in q_lines if x])
        parts = re.split(r"(?:^|\s+)([A-D])\)\s*", block)
        stem = parts[0].strip()
        stem = re.sub(r"\s+", " ", stem)
        
        options = {}
        idx = 1
        while idx < len(parts) - 1:
            letter = parts[idx].strip()
            val = parts[idx+1].strip()
            val = re.sub(r"\s+", " ", val)
            options[letter] = val
            idx += 2
            
        if len(options) >= 3 and len(stem) > 8:
            parsed_questions.append({
                "num": num,
                "stem": stem,
                "options": options
            })
    return parsed_questions

def randomize_and_format(q_raw, subject, session_num):
    orig_a = q_raw["options"].get("A", "")
    orig_b = q_raw["options"].get("B", "")
    orig_c = q_raw["options"].get("C", "")
    orig_d = q_raw["options"].get("D", "")
    
    if not orig_d and orig_a:
        orig_d = "Barcha javoblar to'g'ri"
        
    target_answer = random.choice(["A", "B", "C", "D"])
    
    opts_dist = {}
    distractors = [orig_b, orig_c, orig_d]
    random.shuffle(distractors)
    
    other_letters = [x for x in ["A", "B", "C", "D"] if x != target_answer]
    opts_dist[target_answer] = orig_a
    for l, val in zip(other_letters, distractors):
        opts_dist[l] = val
        
    img_path = image_map.get((subject, q_raw["num"]), None)
    
    code = sub_codes.get(subject, "fan")
    return {
        "id": f"bmba-{code}-{q_raw['num']}-s{session_num}",
        "subject": subject,
        "grade_span": "5-11" if subject != "Boshlang'ich ta'lim" else "1-4",
        "topic": f"Vazirlik BMBA Attestatsiya 2026. {subject} bo'yicha namunaviy test",
        "question": q_raw["stem"],
        "image": img_path,
        "options": opts_dist,
        "answer": target_answer,
        "explanation": f"BMBA (Davlat test markazi) rasmiy attestatsiya savoli №{q_raw['num']}.",
        "session": session_num,
        "difficulty": "hard"
    }

# Load existing DB
with open(db_path, "r", encoding="utf-8") as f:
    text = f.read()

idx = text.find("[")
idx_end = text.rfind("]")
existing_db = json.loads(text[idx:idx_end+1])
print(f"Original DB question count: {len(existing_db)}")

# Parse all subjects
subject_sources = [
    ("01_Matematika (özbek tilida).pdf", "Matematika", False, 40),
    ("04_Ona tili va adabiyot.pdf", "Ona tili", True, 40),
    ("07_Fizika (özbek tilida).pdf", "Fizika", False, 40),
    ("10_Geografiya (özbek tilida).pdf", "Geografiya", True, 40),
    ("13_Tarix (özbek tilida).pdf", "Tarix", True, 40),
    ("16_Huquqshunoslik (özbek tilida).pdf", "Huquq", False, 40),
    ("25_Kimyo (özbek tilida).pdf", "Kimyo", False, 35),
    ("31_Biologiya (özbek tilida).pdf", "Biologiya", True, 35),
    ("19_Jismoniy madaniyat (özbek tilida).pdf", "Jismoniy tarbiya", True, 60),
    ("22_Musiqa madaniyati (özbek tilida).pdf", "Musiqa", True, 60),
]

parsed_by_subject = {}
for fname, sname, is_2col, max_q in subject_sources:
    qs = parse_pdf_file(fname, sname, is_2col, max_q)
    parsed_by_subject[sname] = qs
    print(f"Parsed {sname}: {len(qs)} questions")

new_bmba_questions = []
random.seed(42)

for sname, q_list in parsed_by_subject.items():
    if not q_list:
        continue
    n = len(q_list)
    part_size = max(1, n // 3)
    p5 = q_list[:part_size]
    p6 = q_list[part_size:part_size*2]
    p7 = q_list[part_size*2:]
    
    for q in p5:
        new_bmba_questions.append(randomize_and_format(q, sname, 5))
    for q in p6:
        new_bmba_questions.append(randomize_and_format(q, sname, 6))
    for q in p7:
        new_bmba_questions.append(randomize_and_format(q, sname, 7))

# Build Boshlang'ich ta'lim from Matematika and Ona tili
mat_qs = parsed_by_subject.get("Matematika", [])
ona_qs = parsed_by_subject.get("Ona tili", [])

bosh_list = []
for q in mat_qs[:18]:
    bosh_list.append((q, "Matematika"))
for q in ona_qs[:18]:
    bosh_list.append((q, "Ona tili"))

n_bosh = len(bosh_list)
b_part = max(1, n_bosh // 3)
b5 = bosh_list[:b_part]
b6 = bosh_list[b_part:b_part*2]
b7 = bosh_list[b_part*2:]

for q, orig_sub in b5:
    formatted = randomize_and_format(q, "Boshlang'ich ta'lim", 5)
    formatted["topic"] = f"Boshlang'ich ta'lim ({orig_sub} qismi). BMBA Attestatsiya"
    new_bmba_questions.append(formatted)

for q, orig_sub in b6:
    formatted = randomize_and_format(q, "Boshlang'ich ta'lim", 6)
    formatted["topic"] = f"Boshlang'ich ta'lim ({orig_sub} qismi). BMBA Attestatsiya"
    new_bmba_questions.append(formatted)

for q, orig_sub in b7:
    formatted = randomize_and_format(q, "Boshlang'ich ta'lim", 7)
    formatted["topic"] = f"Boshlang'ich ta'lim ({orig_sub} qismi). BMBA Attestatsiya"
    new_bmba_questions.append(formatted)

print(f"Total new authentic BMBA questions generated: {len(new_bmba_questions)}")

# Filter existing DB:
filtered_existing = []
for q in existing_db:
    ses = q.get("session")
    if ses == 4:
        filtered_existing.append(q)
    elif ses in [5, 6]:
        sub = q.get("subject")
        if sub in ["English", "Informatika", "Rus tili", "Tasviriy san'at", "Texnologiya", "Nemis tili", "Fransuz tili", "Tarbiya", "Iqtisodiy bilim asoslari", "Tadbirkorlik asoslari"]:
            filtered_existing.append(q)
        else:
            # For BMBA subjects, retain a moderate balance of verified questions
            if random.random() < 0.4:
                filtered_existing.append(q)

final_db = filtered_existing + new_bmba_questions
print(f"Final DB question count: {len(final_db)}")

sessions_count = {}
for q in final_db:
    s = q.get("session")
    sessions_count[s] = sessions_count.get(s, 0) + 1
print("Sessions count in final DB:", sessions_count)

with open(db_path, "w", encoding="utf-8") as f:
    f.write("// pedagog.umamatov.uz - Rasmiy Savollar Bazasi (BMBA 2026/2027 Attestatsiya qo'shildi)\n")
    f.write("window.QUESTIONS_DB = " + json.dumps(final_db, ensure_ascii=False, indent=2) + ";\n")

print("Successfully written updated questions_db.js!")
