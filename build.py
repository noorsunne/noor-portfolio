"""Writes index.html from the scenes below. Run: python3 build.py"""
def stage(pose, line, back, front="", sky=("#f3dfe0","#fbf3ec"), key=""):
    return f'''<div class="stage" data-pose="{pose}" data-line="{line}">
<p class="bubble" aria-live="polite"></p>
<svg viewBox="0 0 400 440" role="img" aria-label="Illustrated Noor: {key}">
<defs><linearGradient id="sky-{abs(hash(key))}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{sky[0]}"/><stop offset="1" stop-color="{sky[1]}"/></linearGradient></defs>
<rect width="400" height="440" fill="url(#sky-{abs(hash(key))})"/>{back}
<ellipse cx="200" cy="401" rx="62" ry="7" fill="#231a1c" opacity=".12"/>
<g class="mover"><g class="actor" transform="translate(100 52)"></g></g>{front}</svg></div>'''

floor = lambda c: f'<rect y="398" width="400" height="42" fill="{c}"/>'
R = lambda x,y,w,h,c,r=0: f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{c}"/>'
C = lambda x,y,r,c: f'<circle cx="{x}" cy="{y}" r="{r}" fill="{c}"/>'
P = lambda d,c: f'<path d="{d}" fill="{c}"/>'
S = lambda d,c,w=3: f'<path d="{d}" stroke="{c}" stroke-width="{w}" fill="none" stroke-linecap="round"/>'

# hero: pearl curtains and roses, taken from the reference photo
hero = "".join(P(f"M{x} 0h46q-12 200 4 398h-52q14-200 2-398z", "#e4dfda" if i%2 else "#d6d0cc") for i,x in enumerate(range(0,400,44)))
hero += P("M0 0h400v34q-50 46-100 4q-50 44-100 0q-50 44-100 0q-50 42-100-4z","#b3202e") + floor("#7d5a58")
hero += "".join(C(x,y,11,"#b3202e")+S(f"M{x-5} {y}a5 5 0 1 1 6 5","#ee8a86",2) for x,y in [(36,372),(58,386),(340,380),(366,366),(318,392)])

desk_back = R(44,92,108,118,"#fff8ee",6)+S("M98 92v118M44 151h108","#d8c3ae",5)+C(124,122,15,"#f6d58a")+R(268,150,92,8,"#a9775c")+"".join(R(276+i*14,112+(i%3)*8,11,38-(i%3)*8,c) for i,c in enumerate(["#b3202e","#6d8f84","#d9a44a","#6b5b8c","#c56b73"]))+floor("#c9a48a")+R(150,200,100,150,"#7a5361",24)
desk = R(46,290,308,16,"#a9775c",5)+R(62,306,16,92,"#8c604a")+R(322,306,16,92,"#8c604a")+R(78,306,244,56,"#96684f")+R(160,240,80,50,"#bdb8c6",6)+C(200,265,6,"#fff")+R(292,264,22,26,"#fdf8f0",4)+S("M314 270q12 6 0 13","#fdf8f0")+P("M78 290l6-26h20l6 26z","#c56b73")+S("M94 264q-14-24-22-18M94 264q2-34 16-34M94 264q16-20 28-14","#6d8f84",6)

uni = C(330,72,30,"#fbe3a6")+R(40,190,320,208,"#d9a78f")+P("M28 192L200 108l172 84z","#b87766")+C(200,160,17,"#fdf8f0")+S("M200 150v10l8 5","#7d5a58")+"".join(R(x,222,34,58,"#fdf1e2",17)+R(x,306,34,48,"#fdf1e2",4) for x in (62,116,250,304))+R(170,300,60,98,"#8c5a50",30)+floor("#a8bf9f")+C(24,360,36,"#7fa585")+C(380,356,42,"#7fa585")

lab = "".join(S(f"M{x} 0v398","#3d3d63",1) for x in range(40,400,52))+"".join(S(f"M0 {y}h400","#3d3d63",1) for y in range(44,398,52))
def screen(x,y,w,h,inner): return R(x,y,w,h,"#2c2c4c",10)+f'<g class="float">{inner}</g>'
lab += screen(30,110,100,76,S("M44 166l18-18 16 10 18-28 20 14","#8fe0cf"))+screen(274,140,96,86,"".join(C(x,y,6,"#f2a7b5") for x,y in [(292,162),(292,204),(322,183),(352,162),(352,204)])+S("M292 162l30 21 30-21M292 204l30-21 30 21","#f2a7b5",1.5))+screen(42,230,76,58,"".join(S(f"M54 {y}h{w}","#c9bdf2") for y,w in [(244,42),(257,52),(270,30)]))+floor("#2c2c4c")

research = R(0,300,400,98,"#c8dcd8")+R(32,120,112,96,"#243238",10)+P("M88 134L48 204q40 14 80 0z","#51666d")+f'<ellipse class="float" cx="92" cy="178" rx="15" ry="11" fill="#aebfc2"/>'+R(270,130,100,130,"#fff",8)+"".join(S(f"M284 {y}h{w}","#7fa8a0") for y,w in [(152,70),(170,52),(188,64),(206,40),(224,58)])+R(36,288,84,10,"#7d9b96")+P("M62 288l10-30v-18h12v18l10 30z","#f2a7b5")+floor("#9db9b4")

work = "".join(f'<g class="float">{R(x,y,86,60,"#fffaf4",8)}{R(x,y,86,13,c,6)}{S(f"M{x+12} {y+28}h52M{x+12} {y+42}h34","#c4b8c6")}</g>' for x,y,c in [(28,100,"#b3202e"),(288,128,"#6b5b8c"),(30,226,"#6d8f84"),(292,250,"#d9a44a")])+floor("#b9a8c4")

certs = "".join(R(x,y,82,62,"#a9775c",4)+R(x+6,y+6,70,50,"#fffaf0")+S(f"M{x+18} {y+20}h46M{x+24} {y+31}h34","#bcae9c",2)+C(x+41,y+45,6,"#b3202e") for x,y in [(30,104),(288,104),(30,200),(288,200)])+floor("#a8785f")
confetti = '<g class="confetti">'+"".join(R(40+(i*67)%320,20+(i*41)%110,7,12,["#b3202e","#d9a44a","#6d8f84","#6b5b8c"][i%4],2) for i in range(18))+'</g>'

garden = C(318,86,34,"#fbe3a6")+P("M0 300q100-70 200-14t200-30v142H0z","#a9c7a4")+P("M0 346q130-50 250-6t150-10v68H0z","#8fb392")+R(52,250,12,110,"#8c604a")+C(58,226,42,"#6f9c80")+C(84,250,28,"#7fab8c")+"".join(C(x,y,5,c) for x,y,c in [(300,372,"#b3202e"),(328,386,"#fdf8f0"),(352,368,"#e8635a"),(90,384,"#fdf8f0"),(120,372,"#e8635a")])+floor("#7da283")

dusk = C(200,210,86,"#f7b99a")+"".join(R(x,y,w,398-y,"#6f5778") for x,y,w in [(0,286,60),(52,318,52),(298,300,48),(340,262,60)])+"".join(R(x,y,8,10,"#fbe3a6") for x,y in [(14,306),(34,330),(356,284),(376,314),(310,322)])+floor("#4e3d59")+S("M0 420h400","#8c749a",4)

def section(i,name,art,body,cls=""):
    return f'<section id="{i}" data-name="{name}" class="{cls}"><div class="wrap"><div class="text">{body}</div><div class="aside">{art}</div></div></section>'

main = "".join([
 section("home","Home", stage("wave","Welcome to my world!",hero,key="waving hello"), '''<h1>Hi! I'm Noor Fatima.</h1>
<p class="role">AI/ML Engineer | Software Engineering Graduate | AI Research Enthusiast</p>
<p>I'm passionate about Artificial Intelligence, Machine Learning, and developing intelligent solutions that address real-world problems.</p>
<p class="actions"><a class="btn" href="#about">Explore my journey</a><button class="btn ghost" type="button" data-cv>Download CV</button></p><p class="actions" data-social></p>'''),
 section("about","About", stage("type","Pull up a chair. This is my story.",desk_back,desk,("#f6e3d3","#fdf6ee"),"typing at her desk"), '<h2>My story</h2><div id="about-text"></div>'),
 section("education","Education", stage("read","This is where I studied.",uni,sky=("#bcd9ee","#eef6f6"),key="reading on campus"), '<h2>My academic journey</h2><ol class="timeline" id="edu-list"></ol><div id="achievements"></div>'),
 section("skills","Skills", stage("idle","Pick a card to hear more.",lab,sky=("#232340","#41416a"),key="in a technology lab"), '<h2>My toolbox</h2><div id="skill-list"></div>'),
 section("experience","Experience", stage("type","Welcome to the research lab.",research,R(112,290,176,14,"#5d7f7a",5)+R(124,304,152,94,"#7d9b96")+R(160,240,80,50,"#e4e8ec",6)+C(200,265,6,"#5d7f7a"),("#dcebe8","#f4f9f6"),"working in a research lab"), '<h2>Experience and research</h2><ol class="timeline" id="exp-list"></ol>'),
 section("projects","Projects", stage("idle","Here is what I have been building.",work,sky=("#ddd3ee","#f6eff7"),key="presenting projects"), '<h2>Things I\'ve built</h2><div id="project-list"></div>'),
 section("certifications","Certifications", stage("celebrate","Each of these took real work!",certs,confetti,("#f8e6c4","#fdf6e8"),"celebrating certificates"), '<h2>Certifications and achievements</h2><div id="cert-list"></div>'),
 section("beyond","Beyond technology", stage("read","I care about more than code.",garden,sky=("#c9e4e6","#f4f6e6"),key="reading in a garden"), '<h2>Beyond technology</h2><ul id="beyond-list"></ul>'),
 section("contact","Contact", stage("bye","Goodbye, and see you soon!",dusk,sky=("#7d6a9c","#f3c4ac"),key="waving goodbye"), '''<h2>Thank you for exploring my journey!</h2><p>Let's connect and build something meaningful together.</p>
<p id="email"></p><p class="actions" data-social></p>
<form id="contact-form" novalidate>
<label for="name">Your name</label><input id="name" name="name" autocomplete="name" aria-describedby="err-name"><p class="err" id="err-name"></p>
<label for="mail">Your email</label><input id="mail" name="email" type="email" autocomplete="email" aria-describedby="err-email"><p class="err" id="err-email"></p>
<label for="message">Message</label><textarea id="message" name="message" rows="5" aria-describedby="err-message"></textarea><p class="err" id="err-message"></p>
<p class="actions"><button class="btn" type="submit">Send message</button><button class="btn ghost" type="button" data-cv>Download CV</button></p>
<p id="form-status" role="status"></p></form>'''),
])

nav = "".join(f'<a href="#{i}">{n}</a>' for i,n in [("home","Home"),("about","About"),("education","Education"),("skills","Skills"),("experience","Experience"),("projects","Projects"),("certifications","Certifications"),("contact","Contact")])
body = f'''<header><nav aria-label="Main"><a class="brand" href="#home">Noor Fatima</a>
<button id="menu-toggle" type="button" aria-expanded="false" aria-controls="menu">Menu</button><div id="menu">{nav}</div></nav></header>
<main>{main}</main>
<div id="journey"><p id="where"></p><div id="path"><div id="stops"></div><div id="walker"></div></div></div>
<dialog id="lightbox" aria-label="Certificate"><button class="close btn ghost" type="button">Close</button><div id="lb-body"></div></dialog>
<div id="toast" role="status" hidden></div>'''
fonts = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;700&family=Young+Serif&display=swap">'

open("index.html","w").write(f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Noor Fatima Portfolio</title><meta name="description" content="Noor Fatima: AI/ML, software engineering and research.">
{fonts}<link rel="stylesheet" href="css/styles.css"></head><body>
{body}
<script src="js/content.js"></script><script src="js/character.js"></script><script src="js/app.js"></script></body></html>''')

# single-file preview
r = lambda p: open(p).read()
open("../preview.html","w").write(f'<title>Noor Fatima Portfolio</title>\n<meta name="claude:viewport-fit-sides" content="cover">\n{fonts}\n<style>{r("css/styles.css")}</style>\n{body}\n' + "".join(f"<script>{r('js/'+n)}</script>\n" for n in ["content.js","character.js","app.js"]))
