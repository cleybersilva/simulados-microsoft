"""Monta AI-200-em-10-dias.html: CSS e motor JS do simulado GH-300 + conteúdo AI-200 (body.html, data.js)."""
import pathlib, re, sys

root = pathlib.Path(__file__).resolve().parent
ex = (root.parent / "exemplo.html").read_text(encoding="utf-8").splitlines()
js = ex[ex.index("<script>") + 1:]          # linhas do script do exemplo (1-based = js.txt - 1)
L = lambda a, b: "\n".join(js[a - 2:b - 1])  # intervalo inclusivo na numeração de js.txt

def sub(text, old, new, count=1):
    assert text.count(old) >= count, f"trecho não encontrado: {old!r}"
    return text.replace(old, new)

head = "\n".join(ex[:ex.index('<div class="shell">')])
head = sub(head, "<title>GH-300 em 7 dias</title>", "<title>AI-200 em 10 dias · Simulado e plano de estudo · Microsoft Certification Learning Hub</title>"
           '\n<meta name="description" content="Simulado gratuito para o exame AI-200 (Azure AI Cloud Developer Associate): plano de 10 dias, '
           '128 questões comentadas em modo treino e prova, 14 laboratórios e pegadinhas. Material independente, em português.">'
           '\n<link rel="canonical" href="https://cleybersilva.github.io/simulados-microsoft/ai-200/">'
           '\n<meta property="og:title" content="Simulado AI-200 · Microsoft Certification Learning Hub">'
           '\n<meta property="og:description" content="Plano de 10 dias, 128 questões, 14 labs. Gratuito e em português.">'
           '\n<meta property="og:image" content="https://cleybersilva.github.io/simulados-microsoft/icons/og.png">'
           '\n<meta property="og:url" content="https://cleybersilva.github.io/simulados-microsoft/ai-200/">'
           '\n<meta name="twitter:card" content="summary_large_image">')
# fontes sem bloquear a renderização (LCP no celular): carrega como print e troca para all quando chegar
FONTS = ("https://fonts.googleapis.com/css2?family=Sora:wght@500;600;700"
         "&family=Source+Sans+3:wght@400;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap")
head = re.sub(r'<link rel="stylesheet" href="https://fonts\.googleapis\.com/css2\?[^"]*">',
              f'<link rel="stylesheet" href="{FONTS}" media="print" onload="this.media=\'all\'">'
              f'<noscript><link rel="stylesheet" href="{FONTS}"></noscript>', head, count=1)
assert "Sora" in head
# preferências do hub (tema e acessibilidade), manifest e ícone: caminhos relativos à pasta do simulado
head = sub(head, "<html><head>", '<html lang="pt-BR"><head>')
head = sub(head, "<meta charset=utf8>", '<meta charset=utf8>\n<script src="../assets/prefs.js"></script>\n'
           '<link rel="manifest" href="../manifest.webmanifest"><link rel="icon" href="../icons/icon.svg" type="image/svg+xml">')
cut = head.rindex("</style>")  # tema próprio depois do CSS base: mesmas regras, vence pela ordem
head = (head[:cut] + (root / "theme.css").read_text(encoding="utf-8") + "\n"
        + (root / "a11y.css").read_text(encoding="utf-8") + "\n" + head[cut:])

engine_hdr = '''(function(){
"use strict";
var KEY="ai200-estudo-v1";
var S={tasks:{},studied:{},wrong:[],history:[],best:{},bm:{},mod:{},labs:{},updatedAt:0};
function applyState(p){S.tasks=p.tasks||{};S.studied=p.studied||{};S.wrong=Array.isArray(p.wrong)?p.wrong:[];S.history=Array.isArray(p.history)?p.history:[];S.best=p.best||{};S.bm=p.bm||{};S.mod=p.mod||{};S.labs=p.labs||{};S.updatedAt=p.updatedAt||0;}
try{var raw=localStorage.getItem(KEY);if(raw){var p=JSON.parse(raw);if(p&&typeof p==="object")applyState(p);}}catch(e){}
function save(){S.updatedAt=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}scheduleRemote();}
''' + L(13, 15)

plan = L(67, 113)
plan = sub(plan, '"de 7 · "', '"de 10 · "')
plan = sub(plan, '"todos os 7 dias concluídos"', '"todos os 10 dias concluídos"')

quiz = L(218, 219) + "\n" + L(238, 240) + "\n" + L(244, 244) + "\n" + L(246, 364)
assert "WEIGHT=" not in quiz
# tempo extra e simulado sem cronômetro, vindos da Central de acessibilidade do hub
quiz = sub(quiz, "if(Z.exam){Z.endAt=Date.now()+Math.round(list.length*100/60)*60000;}",
           'if(Z.exam&&!(window.MSLH&&MSLH.get("noTimer"))){Z.endAt=Date.now()+Math.round(list.length*100/60*(window.MSLH?MSLH.get("examTime"):1))*60000;}')

marc = L(382, 409)
marc = sub(marc, "ML+m[1]+'/\"", "ML+m[1]+'\"")
marc = sub(marc, "<th>Parte</th><th>Módulo oficial</th>", "<th>Dom.</th><th>Página oficial</th>")

labs = L(476, 508)
labs = sub(labs, "ML+MSMOD[k][1]+'/\"", "ML+MSMOD[k][1]+'\"")
labs = sub(labs, "/Business|Pro ou|Pro para|Depende/", "/hora/")

sync = sub(L(510, 536), 'doc("gh300")', 'doc("ai200")')

routes = L(538, 557)
routes = re.sub(r'var VIEWS=\[[^\]]*\],cur=null;', 'var cur=null;', routes)
assert "var cur=null;" in routes and "})();" in routes
routes = sub(routes, 'Math.round(n*100/60)+" min"',
             '(window.MSLH&&MSLH.get("noTimer")?"sem cronômetro":Math.round(n*100/60*(window.MSLH?MSLH.get("examTime"):1))+" min")')
routes = sub(routes, "})();", 'if("serviceWorker" in navigator&&location.protocol==="https:"){'
             'navigator.serviceWorker.register("../sw.js",{scope:"../"}).catch(function(){});}\n'
             # blocos de código que rolam na horizontal precisam receber foco pelo teclado (WCAG 2.1.1)
             'function focusPre(){document.querySelectorAll("pre:not([tabindex])").forEach(function(p){p.tabIndex=0;});}\n'
             'focusPre();window.addEventListener("hashchange",function(){setTimeout(focusPre,0);});\n})();')

data = (root / "data.js").read_text(encoding="utf-8")
body = (root / "body.html").read_text(encoding="utf-8")
script = "\n".join([engine_hdr, data, plan, quiz, marc, labs, sync, routes])
# o modelo vem no esqueleto de artifact (head mínimo + conteúdo no body); no site, título, metas e CSS ficam no head
head = sub(head, "</style></head><body>", "</style>")
out = head + "\n</head>\n<body>\n" + body + "\n<script>\n" + script + "\n</script>\n</body>\n</html>\n"
dest = root.parent / "AI-200-em-10-dias.html"
dest.write_text(out, encoding="utf-8")
print(dest, len(out), "bytes")
