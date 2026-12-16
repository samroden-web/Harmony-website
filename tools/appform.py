"""Harmony application for employment: fillable PDF in Harmony branding.

Content from Nusrat and Lyndsay's version (Dec 2026), which reworked
Lyndsay's Word template. Changes made here:
- Harmony branding (purple, yellow, logo, Nunito).
- Disqualification declaration cites the Disqualification from Caring for
  Children (England) Regulations 2002 (as amended), which apply to children's
  homes; the Childcare (Disqualification) Regulations 2018 apply to childcare
  and schools, not children's homes.
- Attendance (days of absence) removed: EHRC guidance treats absence history
  as a health question, which section 60 of the Equality Act 2010 bars before
  a job offer. It belongs in the post-offer health questionnaire.
- Return address filled in (enquiries@harmonycrh.co.uk).
Field names are kept from the team's version.
"""
import sys
from reportlab.lib.pagesizes import A4
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor, white
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import Paragraph
from reportlab.lib.styles import ParagraphStyle

F = '/home/claude/work/fonts/'
pdfmetrics.registerFont(TTFont('N', F + 'Nunito-Regular.ttf'))
pdfmetrics.registerFont(TTFont('NB', F + 'Nunito-Bold.ttf'))
pdfmetrics.registerFont(TTFont('NX', F + 'Nunito-ExtraBold.ttf'))
pdfmetrics.registerFontFamily('N', normal='N', bold='NB', italic='N', boldItalic='NB')

PURPLE = HexColor('#5A4A79'); INK = HexColor('#2E2440'); YELLOW = HexColor('#ECBE0E')
YSOFT = HexColor('#FCF3CF'); TINT = HexColor('#F2EFF7'); LINE = HexColor('#D9D2E6'); MUTED = HexColor('#5B5466')

W, H = A4
M = 36
CW = W - 2 * M
OUT = sys.argv[1]
c = canvas.Canvas(OUT, pagesize=A4)
c.setTitle('Harmony Childcare Residential Homes: Application for Employment')
c.setAuthor('Harmony Childcare Residential Homes Ltd')
c.setSubject('Application for employment')
form = c.acroForm
page = [1]
y = [0]

body = ParagraphStyle('b', fontName='N', fontSize=8.6, leading=12, textColor=INK)
small = ParagraphStyle('s', parent=body, fontSize=7.8, leading=10.5, textColor=MUTED)
boldp = ParagraphStyle('bb', parent=body, fontName='NB')


def footer():
    c.setFont('N', 7); c.setFillColor(MUTED)
    c.drawString(M, 22, 'Harmony Childcare Residential Homes Ltd · Application for employment · Confidential when completed')
    c.drawRightString(W - M, 22, f'Page {page[0]}')


def header_small():
    c.setFillColor(PURPLE); c.rect(0, H - 30, W, 30, stroke=0, fill=1)
    c.setFillColor(YELLOW); c.rect(0, H - 33, W, 3, stroke=0, fill=1)
    c.drawImage('/home/claude/work/logo-white.png', M, H - 25, height=20, width=20 * 2.83, mask='auto', preserveAspectRatio=True, anchor='w')
    c.setFillColor(white); c.setFont('NB', 8.5)
    c.drawRightString(W - M, H - 19, 'APPLICATION FOR EMPLOYMENT')
    y[0] = H - 52


def new_page():
    footer(); c.showPage(); page[0] += 1; header_small()


def need(h):
    if y[0] - h < 40: new_page()


def para(text, style=body, width=CW, x=M, gap=6):
    p = Paragraph(text, style)
    w, h = p.wrap(width, 1000)
    need(h + gap)
    p.drawOn(c, x, y[0] - h)
    y[0] -= h + gap


def note(text, style=small, fill=YSOFT, bar=YELLOW):
    p = Paragraph(text, style)
    w, h = p.wrap(CW - 20, 1000)
    need(h + 16)
    c.setFillColor(fill); c.roundRect(M, y[0] - h - 12, CW, h + 12, 5, stroke=0, fill=1)
    c.setFillColor(bar); c.rect(M, y[0] - h - 12, 3, h + 12, stroke=0, fill=1)
    p.drawOn(c, M + 12, y[0] - h - 6)
    y[0] -= h + 20


def section(n, title):
    need(60)
    y[0] -= 4
    c.setFillColor(PURPLE); c.roundRect(M, y[0] - 22, CW, 22, 6, stroke=0, fill=1)
    c.setFillColor(YELLOW); c.circle(M + 14, y[0] - 11, 8.5, stroke=0, fill=1)
    c.setFillColor(INK); c.setFont('NX', 9); c.drawCentredString(M + 14, y[0] - 14.2, str(n))
    c.setFillColor(white); c.setFont('NX', 10); c.drawString(M + 30, y[0] - 14.8, title.upper())
    y[0] -= 32


def label(x, yy, text):
    c.setFillColor(MUTED); c.setFont('NB', 6.6); c.drawString(x, yy, text.upper())


def tfield(name, x, yy, w, h, multiline=False, tip=''):
    form.textfield(name=name, tooltip=tip or name, x=x, y=yy, width=w, height=h, fontName='Helvetica', fontSize=9 if not multiline else 9,
                   borderColor=LINE, fillColor=TINT, textColor=INK, borderWidth=0.8, forceBorder=True,
                   fieldFlags='multiline' if multiline else '')


def row(fields, h=17):
    """fields: list of (label, name, fraction)"""
    need(h + 16)
    x = M; gap = 8
    tot = CW - gap * (len(fields) - 1)
    for lab, name, frac in fields:
        w = tot * frac
        if lab: label(x, y[0] - 8, lab)
        if name: tfield(name, x, y[0] - 11 - h, w, h, tip=lab)
        x += w + gap
    y[0] -= h + 18


def area(lab, name, h):
    need(h + 18)
    if lab: label(M, y[0] - 8, lab)
    tfield(name, M, y[0] - 11 - h, CW, h, multiline=True, tip=lab)
    y[0] -= h + 18


def yesno(question, name, opts=('Yes', 'No'), qw=None):
    p = Paragraph(question, body)
    qw = qw or CW - 40 - 50 * len(opts)
    w, h = p.wrap(qw, 1000)
    need(max(h, 14) + 10)
    p.drawOn(c, M, y[0] - h)
    x = W - M - 50 * len(opts)
    for o in opts:
        form.radio(name=name, tooltip=f'{question} {o}', value=o.replace(' ', '_'), selected=False, x=x, y=y[0] - 12, size=11,
                   buttonStyle='circle', borderColor=PURPLE, fillColor=white, textColor=PURPLE, borderWidth=1, forceBorder=True)
        c.setFillColor(INK); c.setFont('N', 8.5); c.drawString(x + 14, y[0] - 9.5, o)
        x += 50
    y[0] -= max(h, 14) + 10


def choices(name, opts, cols=4, radio=True, colw=None):
    colw = colw or CW / cols
    rows = (len(opts) + cols - 1) // cols
    need(rows * 17 + 6)
    for i, o in enumerate(opts):
        cx = M + (i % cols) * colw; cy = y[0] - (i // cols) * 17 - 12
        if radio:
            form.radio(name=name, tooltip=o, value=o.replace(' ', '_').replace('/', '_'), selected=False, x=cx, y=cy, size=10,
                       buttonStyle='circle', borderColor=PURPLE, fillColor=white, textColor=PURPLE, borderWidth=1, forceBorder=True)
        else:
            form.checkbox(name=f'{name}_{i}', tooltip=o, x=cx, y=cy, size=10, buttonStyle='check', borderColor=PURPLE, fillColor=white,
                          textColor=PURPLE, borderWidth=1, forceBorder=True)
        c.setFillColor(INK); c.setFont('N', 8.3); c.drawString(cx + 14, cy + 2, o)
    y[0] -= rows * 17 + 8


def check(name, text):
    p = Paragraph(text, body)
    w, h = p.wrap(CW - 22, 1000)
    need(h + 10)
    form.checkbox(name=name, tooltip=text[:60], x=M, y=y[0] - 12, size=11, buttonStyle='check', borderColor=PURPLE, fillColor=white,
                  textColor=PURPLE, borderWidth=1, forceBorder=True)
    p.drawOn(c, M + 18, y[0] - h)
    y[0] -= max(h, 14) + 8


def signature(prefix):
    row([('Signature (type your full name if completing electronically) *', f'{prefix}_signature', 0.7), ('Date *', f'{prefix}_date', 0.3)])
    row([('Print name *', f'{prefix}_print_name', 1)])
    check(f'{prefix}_electronic_consent', 'I completed this form electronically and my typed name above stands as my signature.')


# ---------- Page 1 header ----------
c.setFillColor(PURPLE); c.rect(0, H - 120, W, 120, stroke=0, fill=1)
c.setFillColor(YELLOW); c.rect(0, H - 124, W, 4, stroke=0, fill=1)
c.setFillColor(HexColor('#6B5B8C')); c.circle(W - 40, H - 20, 70, stroke=0, fill=1)
c.drawImage('/home/claude/work/logo-white.png', M, H - 70, height=44, width=44 * 2.83, mask='auto', preserveAspectRatio=True, anchor='w')
c.setFillColor(white); c.setFont('NX', 22); c.drawString(M, H - 98, 'Application for employment')
c.setFont('N', 9.5); c.setFillColor(HexColor('#E4DEF0')); c.drawString(M, H - 112, 'Residential childcare · Safer recruitment')
y[0] = H - 140

para('<b>Harmony Childcare Residential Homes Ltd is committed to safeguarding and promoting the welfare of all children and young '
     'people, and expects all staff to share this commitment.</b> Every appointment is subject to safer recruitment checks, '
     'including an enhanced DBS check with a check of the Children’s Barred List.', boldp if False else body, gap=8)
note('<b>Before you start.</b> Please complete every section, typing directly into the shaded fields or printing clearly in black ink. '
     'Fields marked * are required. Please attach your CV, but note that a CV does not replace this form. If you need more space, '
     'continue on a separate A4 sheet and quote the section number. If you need this form in another format, or any adjustments to '
     'take part in the recruitment process, please let us know.')

n = 0
def S(t):
    global n
    n += 1; section(n, t)

S('Job details')
row([('Position applied for *', 'job_position', 0.62), ('Job reference number', 'job_reference', 0.38)])
row([('Name of home', 'job_home_name', 0.38), ('Location of home', 'job_home_location', 0.38), ('Closing date', 'job_closing_date', 0.24)])
label(M, y[0] - 8, 'Preferred working arrangement'); y[0] -= 12
choices('job_working_arrangement', ['Full-time', 'Part-time', 'Waking nights', 'Sleep-ins', 'Bank / relief', 'Flexible'], cols=6)

S('Personal details')
para('In line with Schedule 2 of the Children’s Homes (England) Regulations 2015, you will be asked to provide proof of identity, '
     'including a recent photograph (for example a passport or photocard driving licence), and evidence of your right to work in '
     'the UK. These will be checked at interview.', small)
row([('Title', 'p_title', 0.14), ('Forename(s) *', 'p_forenames', 0.43), ('Surname *', 'p_surname', 0.43)])
row([('Preferred name', 'p_preferred_name', 0.36), ('Any previous surnames', 'p_previous_surnames', 0.4), ('Date of birth *', 'p_dob', 0.24)])
row([('Address *', 'p_address', 1)])
row([('Town / city', 'p_town', 0.7), ('Postcode *', 'p_postcode', 0.3)])
row([('Email address *', 'p_email', 0.44), ('Mobile number *', 'p_mobile', 0.28), ('Daytime number', 'p_daytime', 0.28)])
row([('National Insurance number', 'p_ni_number', 0.4), ('', None, 0.6)])
yesno('Do you have the right to work in the UK? *', 'p_right_to_work')

S('Current or most recent employment')
row([('Name of employer *', 'cur_employer', 0.55), ('Job title *', 'cur_job_title', 0.45)])
row([('Employer address', 'cur_address', 0.75), ('Postcode', 'cur_postcode', 0.25)])
row([('Start date', 'cur_start', 0.3), ('Salary / pay rate', 'cur_salary', 0.35), ('Notice required', 'cur_notice', 0.35)])
row([('Reason for leaving (or wishing to leave)', 'cur_reason', 1)])
yesno('Does this role involve working with children or vulnerable adults?', 'cur_children_vulnerable')

S('Previous employment history')
para('List your employment from leaving full-time education to the present, most recent first. Include permanent and temporary '
     'work, service with HM Forces, voluntary work and work experience. We will independently verify, so far as is reasonably '
     'practicable, the reason for leaving any position that involved working with children or vulnerable adults.', small)
for i in range(1, 9):
    need(100)
    c.setFillColor(PURPLE); c.setFont('NX', 7.5); c.drawString(M, y[0] - 6, f'EMPLOYER {i}'); y[0] -= 10
    row([('Name of employer', f'prev{i}_employer', 0.38), ('Job title', f'prev{i}_job_title', 0.3), ('Date from', f'prev{i}_from', 0.16), ('Date to', f'prev{i}_to', 0.16)])
    row([('Reason for leaving', f'prev{i}_reason', 1)])
    yesno('Was this role working with children or vulnerable adults?', f'prev{i}_children_vulnerable')
    y[0] -= 2
para('Continue on a separate A4 sheet if necessary, using the same headings.', small)

S('Gaps in employment')
para('Please account for any gaps in employment or education since leaving school (for example travel, caring responsibilities, '
     'study, unemployment or ill health).', small)
need(5 * 34 + 10)
for i in range(1, 6):
    row([('From' if i == 1 else '', f'gap_{i}_from', 0.15), ('To' if i == 1 else '', f'gap_{i}_to', 0.15), ('Reason for gap / what you were doing' if i == 1 else '', f'gap_{i}_reason', 0.7)], h=16)

S('Education and qualifications')
para('From age 11 onwards. Please bring original certificates for all qualifications listed to interview, as these will be checked.', small)
need(6 * 34 + 10)
for i in range(1, 7):
    row([('School / college / university' if i == 1 else '', f'edu_{i}_school', 0.3), ('From' if i == 1 else '', f'edu_{i}_from', 0.1),
         ('To' if i == 1 else '', f'edu_{i}_to', 0.1), ('F/T or P/T' if i == 1 else '', f'edu_{i}_ftpt', 0.1),
         ('Subjects, qualifications and grades' if i == 1 else '', f'edu_{i}_subjects', 0.4)], h=16)

S('Training and professional development')
para('Include relevant courses such as the Level 3 or Level 5 Diploma in Residential Childcare, safeguarding, physical '
     'intervention, first aid and medication training.', small)
need(7 * 34 + 10)
for i in range(1, 8):
    row([('Course title' if i == 1 else '', f'trn_{i}_course', 0.4), ('Organisation / provider' if i == 1 else '', f'trn_{i}_org', 0.36),
         ('From' if i == 1 else '', f'trn_{i}_from', 0.12), ('To' if i == 1 else '', f'trn_{i}_to', 0.12)], h=16)

S('Membership of professional bodies')
para('Please say whether membership was gained by examination.', small)
for i in range(1, 4):
    row([('Professional body' if i == 1 else '', f'mem_{i}_body', 0.42), ('Level of membership' if i == 1 else '', f'mem_{i}_level', 0.28),
         ('By exam? (Y/N)' if i == 1 else '', f'mem_{i}_exam', 0.12), ('Dates' if i == 1 else '', f'mem_{i}_dates', 0.18)], h=16)

S('References')
para('Please give at least two referees. One must be your current or most recent employer. If you have not been employed before, '
     'please give academic and character referees. You must also give referee details for every position in which you worked '
     'with children or vulnerable adults. Referees must not be relatives or people writing only as friends. A job offer will not be '
     'made without at least two satisfactory references. We may seek references at any point in the recruitment process, '
     'including before interview, and from any previous employer listed on this form.', small)
for i in range(1, 5):
    need(130)
    c.setFillColor(PURPLE); c.setFont('NX', 7.5)
    c.drawString(M, y[0] - 6, 'REFEREE 1 (CURRENT OR MOST RECENT EMPLOYER)' if i == 1 else f'REFEREE {i}'); y[0] -= 10
    req = ' *' if i <= 2 else ''
    row([('Full name' + req, f'ref{i}_name', 0.36), ('Position / job title', f'ref{i}_position', 0.34), ('Relationship to you', f'ref{i}_relationship', 0.3)])
    row([('Organisation', f'ref{i}_organisation', 0.4), ('Address', f'ref{i}_address', 0.6)])
    row([('Phone number', f'ref{i}_phone', 0.4), ('Email address', f'ref{i}_email', 0.6)])
    yesno('May we contact this referee before interview?', f'ref{i}_contact_before_interview')
    y[0] -= 2

S('Driving')
yesno('Do you hold a current full UK driving licence?', 'drv_licence')
yesno('Do you have any current endorsements? If yes, please give details below.', 'drv_endorsements')
row([('Endorsement details', 'drv_endorsement_details', 1)])

new_page()
S('Supporting statement')
para('Why are you applying for this job? Please describe how your skills, knowledge and experience meet the requirements of the job '
     'description and person specification. These may come from current or previous employment, education, training, family '
     'life, voluntary work or leisure interests. Tell us what draws you to working with children and young people in residential care.', small)
area('Your statement *', 'statement', 520)
para('You may continue on a separate A4 sheet if necessary.', small)

new_page()
S('Warnings, disciplinary and safeguarding matters')
yesno('Have you ever been dismissed, or resigned in the face of dismissal or a warning?', 'disc_dismissed')
yesno('Have you ever been the subject of any allegation, substantiated or unsubstantiated, relating to the safety or welfare of '
      'children, young people or vulnerable adults?', 'disc_allegations')
note('If you answer Yes to either question, give details on a separate sheet, place it in a sealed envelope marked CONFIDENTIAL and attach it to this form.')
check('disc_details_attached', 'I have attached details as requested')

S('Reasonable adjustments')
para('Under the Equality Act 2010 we will make reasonable adjustments to help you take part in the recruitment process. If you are '
     'offered the post, you will be asked to complete a confidential health questionnaire before your appointment is confirmed.', small)
yesno('Do you need any adjustments or support to attend or take part in the interview?', 'adj_needed')
area('If yes, please tell us what would help', 'adj_details', 34)

S('Rehabilitation of Offenders Act 1974')
para('This post is exempt from the Rehabilitation of Offenders Act 1974 under the Exceptions Order 1975 (as amended in England and '
     'Wales). You must therefore declare all unspent convictions, cautions, reprimands and final warnings, and any spent ones that '
     'are not protected (that is, not filtered from a DBS certificate). You do not need to declare protected convictions or '
     'cautions. Guidance on filtering is available from the DBS (gov.uk) and Nacro. Binding-over orders should also be declared. '
     'All appointments are subject to an enhanced DBS check, including a check of the Children’s Barred List.', small)
para('Having a criminal record will not necessarily bar you from employment. Each case is considered on its merits, taking account '
     'of the nature of the offence and its relevance to the post.', small)
yesno('Do you have any convictions, cautions, reprimands, final warnings or bind-overs that are not protected as described above?', 'roa_convictions')
yesno('Are there any alleged offences or prosecutions pending against you?', 'roa_pending')
note('If you answer Yes to either question, give details on a separate sheet, place it in a sealed envelope marked STRICTLY '
     'CONFIDENTIAL and attach it to this form. Failure to disclose relevant information may disqualify your application or result '
     'in dismissal without notice.')

S('Declaration of interests')
yesno('Are you related to, or in a close personal relationship with, anyone employed by or connected with Harmony Childcare '
      'Residential Homes Ltd?', 'int_relationship')
row([('If yes, give their name, home or department, job title and your relationship', 'int_details', 1)])

new_page()
S('Disqualification declaration')
para('The Disqualification from Caring for Children (England) Regulations 2002 (as amended) apply to everyone working in a '
     'registered children’s home in England. A person may be disqualified from caring for children in circumstances including where:', small)
for b in ['a child of theirs has at any time been the subject of a care order or similar order, or an order has been made removing a '
          'child from their care or preventing a child from living with them;',
          'they have been convicted of, or cautioned for, a relevant offence against a child or an offence involving injury or threat '
          'of injury to another person;',
          'they have been concerned with a children’s home that has been removed from the register, or their application to register '
          'a children’s home has been refused;',
          'they have been prohibited from privately fostering, refused registration as a childminder or provider of day care, or had '
          'such registration cancelled; or',
          'they are barred from regulated activity relating to children.']:
    para('•  ' + b, small, x=M + 8, width=CW - 8, gap=3)
y[0] -= 4
check('disq_declaration', '<b>I have read and understood the above and declare that I am not disqualified from caring for children, '
      'and that I will tell my manager immediately if my circumstances change.</b>')
signature('disq')

S('Applicant declaration')
para('I declare that the information I have given on this application form, the disqualification declaration and the equal '
     'opportunities monitoring form is true and complete. I understand that any false or misleading information, or leaving out '
     'relevant information (including about canvassing or criminal records), may disqualify my application or, if I am appointed, '
     'may lead to the termination of my employment.', small)
signature('decl')

S('Data protection (UK GDPR and Data Protection Act 2018)')
para('Harmony Childcare Residential Homes Ltd will use the information you provide only for recruitment and selection and, if you '
     'are appointed, for purposes relating to your employment. Your details are held securely, electronically and on paper. We will '
     'not share them with third parties unless the law requires it, for safer recruitment checks (such as the DBS and your '
     'referees), or for the prevention and detection of fraud. Details of unsuccessful applicants are kept for six months and then '
     'securely destroyed.', small)
note('<b>Please return your completed form, with your CV, to enquiries@harmonycrh.co.uk</b> or to Harmony Childcare Residential '
     'Homes Ltd, Oakridge Business Centre, Weston Road, Stafford ST16 3RS. If you have not heard from us within six weeks of the '
     'closing date (or of sending your application, where there is no closing date), please assume that on this occasion you have '
     'not been shortlisted. Thank you for your interest in working with us.', small, fill=TINT, bar=PURPLE)

new_page()
S('Equal opportunities monitoring (confidential)')
note('This page is detached from your application before shortlisting and is not seen by the selection panel. Everyone is unique, '
     'and we value differences in age, sex, ethnic origin, religion, sexual orientation, disability and more, recognising that '
     'diversity creates a strong, flexible and creative workforce. Selection is based only on a person’s ability to do the job. We '
     'monitor recruitment to check that all groups are treated fairly. Answering is voluntary.')
row([('Job applied for', 'eo_job', 0.4), ('Job reference', 'eo_reference', 0.25), ('Location', 'eo_location', 0.35)])
row([('How did you hear about this vacancy?', 'eo_source', 0.7), ('Gender', 'eo_gender', 0.3)])
label(M, y[0] - 8, 'Age group'); y[0] -= 12
choices('eo_age', ['18-24', '25-34', '35-44', '45-54', '55-64', '65+', 'Prefer not to say'], cols=7)
label(M, y[0] - 8, 'Ethnic origin (the origin of your family rather than your nationality)'); y[0] -= 12
eth = ['White British', 'White Irish', 'Gypsy or Irish Traveller', 'Roma', 'Any other White background',
       'White and Black Caribbean', 'White and Black African', 'White and Asian', 'Any other Mixed background',
       'Indian', 'Pakistani', 'Bangladeshi', 'Chinese', 'Any other Asian background',
       'Caribbean', 'African', 'Any other Black background', 'Arab', 'Any other ethnic group', 'Prefer not to say']
choices('eo_ethnicity', eth, cols=3)
row([('If other, please describe', 'eo_ethnicity_other', 1)])
label(M, y[0] - 8, 'Disability'); y[0] -= 12
para('The Equality Act 2010 defines a person as disabled if they have a physical or mental impairment that has a substantial and '
     'long-term adverse effect on their ability to carry out normal day-to-day activities.', small)
yesno('Do you consider yourself to have a disability?', 'eo_disability', opts=('Yes', 'No', 'Prefer not to say'))
label(M, y[0] - 8, 'Religion or belief'); y[0] -= 12
choices('eo_religion', ['No religion', 'Buddhist', 'Christian', 'Hindu', 'Jewish', 'Muslim', 'Sikh', 'Any other religion', 'Prefer not to say'], cols=5)
label(M, y[0] - 8, 'Sexual orientation'); y[0] -= 12
choices('eo_orientation', ['Heterosexual / straight', 'Gay man', 'Gay woman / lesbian', 'Bisexual', 'Other', 'Prefer not to say'], cols=4)
y[0] -= 6
need(70)
c.setFillColor(TINT); c.roundRect(M, y[0] - 58, CW, 58, 6, stroke=0, fill=1)
c.setFillColor(PURPLE); c.setFont('NX', 8); c.drawString(M + 10, y[0] - 14, 'FOR OFFICE USE ONLY')
y[0] -= 18
x0 = M
label(M + 10, y[0] - 8, 'Form complete')
for j, o in enumerate(['Yes', 'No']):
    form.radio(name='office_complete', tooltip=o, value=o, selected=False, x=M + 10 + j * 44, y=y[0] - 28, size=10, buttonStyle='circle',
               borderColor=PURPLE, fillColor=white, textColor=PURPLE, borderWidth=1, forceBorder=True)
    c.setFillColor(INK); c.setFont('N', 8.3); c.drawString(M + 24 + j * 44, y[0] - 25.5, o)
for lab, nm, xx, ww in [('Home manager name', 'office_manager_name', 110, 160), ('Signature', 'office_manager_signature', 280, 130), ('Date', 'office_date', 420, CW - 430)]:
    label(M + xx, y[0] - 8, lab); tfield(nm, M + xx, y[0] - 32, ww, 18, tip=lab)
footer()
c.save()
print('pages', page[0])
