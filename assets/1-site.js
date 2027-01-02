/* Basem Madian Books — public site. Content lives in data.json (edited from admin.html). */
(function(){
"use strict";
var app=document.getElementById("app");
var S=null;

var T={
 en:{books:"Books",how:"How it works",about:"About",kicker:"Author · Pharmacist · Al-Azhar graduate",browse:"Browse the books",amzAuthor:"My books on Amazon",authorAmazon:"Books on Amazon",payhipBrowse:"Browse on Payhip",payhipNote:"Payhip checkout may be unavailable.",gumroadBrowse:"Browse on Gumroad",buyPayhip:"Get it on Payhip",buyGumroad:"Get it on Gumroad",authorJump:"About the author",
  howTitle:"How the audio works",s1:"Find the QR code",s1p:"Books with audio have a QR code printed inside.",s2:"Scan it with your phone",s2p:"The camera opens that book's page here. No app to install.",s3:"Listen and repeat",s3p:"Slow the audio down to 0.75× while you learn, then speed it back up.",
  shelf:"The books",all:"All",tracks:function(n){return n+(n===1?" audio track":" audio tracks")},noAudio:"Audio coming soon",
  buy:"Get it on Amazon",kindle:"Kindle edition",paperback:"Paperback edition",sample:"Read a free sample",back:"All books",listen:"Audio",playAll:"Play all",speed:"Speed",aboutTitle:"About the author",contactTitle:"Get in touch",contactP:"Questions about a book, the audio, or bulk orders? Email me:",copy:"Copy email",copied:"Copied",scanHint:"Scan · Listen",notFound:"This book isn't here any more.",onYT:"Open on YouTube",phr:"Open the phrases with audio",phrPill:"Audio for every phrase",phrNote:"Every Egyptian phrase in the book, chapter by chapter, at normal speed and slowly.",bookN:"Book",loadErr:"The page couldn't load. Check your connection and refresh.",loading:"Loading the audio…",retry:"Try again",egyptK:"STRAIGHT FROM EGYPT",egyptT:"The Egypt learners hear about",creditNote:"Photos from Wikimedia Commons, free to reuse with credit.",
  findK:"BOOK AUDIO",findT:"Find your book",searchPh:"Search by title or topic",audioOnly:"Audio available",resetS:"Reset search",quickL:"Quick links",
  found:function(n){return n+(n===1?" book found":" books found")},noMatch:"No matches. Try a title word like Parle or a topic like slang.",
  watchK:"ORIGINAL MINI LESSON · BEGINNER",watchT:"Watch & Try",episode:"Ordering coffee in Egyptian Arabic",playDlg:"Play dialogue",
  mediaNote:"Illustrated mini lesson with AI voices and on-screen captions.",
  quizQ:"What did she ask for?",ch1:"Coffee without sugar",ch2:"Coffee with milk",
  quizRight:"Correct! قهوة سادة is coffee without sugar.",quizWrong:"Not quite. Listen again and try the other answer.",
  readDlg:"Read the dialogue",vidErr:"The video couldn't play here. Try the transcript below.",
  inK:"INTERIOR SAMPLE · REAL PAGE",inT:"Look inside Arabic Vocabulary Builder",
  inNote:"Page 61, Work, Study & Technology: every entry gives the meaning, transliteration, Arabic with vowel marks, the plural and a bilingual example sentence.",
  viewLarger:"View larger",closeLarge:"Close large view",panHint:"Scroll sideways to inspect the callouts.",
  inCredit:"Annotated Look Inside visual made from the author's actual page 61.",inOpen:"Open this book's audio page"},
 ar:{books:"الكتب",how:"إزاي تسمع",about:"عني",kicker:"مؤلف · صيدلي · خريج الأزهر",browse:"تصفّح الكتب",amzAuthor:"كتبي على أمازون",authorAmazon:"الكتب على أمازون",payhipBrowse:"تصفّح على Payhip",payhipNote:"قد لا يكون الدفع عبر Payhip متاحًا حاليًا.",gumroadBrowse:"تصفّح على Gumroad",buyPayhip:"اشتريه من Payhip",buyGumroad:"اشتريه من Gumroad",authorJump:"عن المؤلف",
  howTitle:"إزاي تشغّل الصوتيات",s1:"دوّر على كود QR",s1p:"الكتب اللي ليها صوتيات فيها كود QR مطبوع جوّه.",s2:"امسحه بكاميرا الموبايل",s2p:"هيفتح صفحة الكتاب هنا على طول، من غير ما تنزّل أي تطبيق.",s3:"اسمع وكرّر",s3p:"بطّئ الصوت لـ 0.75× وانت بتتعلم، وبعدين رجّعه لسرعته.",
  shelf:"الكتب",all:"الكل",tracks:function(n){return n+" مقطع صوتي"},noAudio:"الصوتيات قريبًا",
  buy:"اشتريه من أمازون",kindle:"نسخة كيندل",paperback:"نسخة ورقية",sample:"اقرأ عينة مجانية",back:"كل الكتب",listen:"الصوتيات",playAll:"تشغيل الكل",speed:"السرعة",aboutTitle:"عن المؤلف",contactTitle:"تواصل معايا",contactP:"عندك سؤال عن كتاب أو الصوتيات أو طلب كميات؟ ابعتلي على الإيميل:",copy:"انسخ الإيميل",copied:"اتنسخ",scanHint:"امسح · اسمع",notFound:"الكتاب ده مش موجود دلوقتي.",onYT:"افتح على YouTube",phr:"افتح العبارات بالصوت",phrPill:"صوت لكل عبارة",phrNote:"كل عبارة مصرية في الكتاب، فصل بفصل، بالسرعة العادية وببطء.",bookN:"كتاب",loadErr:"الصفحة ما حمّلتش. اتأكد من النت وحدّث الصفحة.",loading:"بيحمّل الصوتيات…",retry:"حاول تاني",egyptK:"من قلب مصر",egyptT:"مصر اللي بنسمع عنها في الدروس",creditNote:"الصور من ويكيميديا كومنز، متاحة لإعادة الاستخدام مع ذكر المصدر.",
  findK:"صوتيات الكتب",findT:"دوّر على كتابك",searchPh:"دوّر بالعنوان أو الموضوع",audioOnly:"اللي ليه صوتيات",resetS:"امسح البحث",quickL:"روابط سريعة",
  found:function(n){return n+" كتاب"},noMatch:"مفيش نتايج. جرّب كلمة من العنوان زي Parle أو موضوع زي slang.",
  watchK:"درس قصير من عملنا · مبتدئ",watchT:"اتفرّج وجرّب",episode:"بتطلب قهوة بالمصري",playDlg:"شغّل الحوار",
  mediaNote:"درس مصوّر بأصوات ذكاء اصطناعي مع النص والترجمة على الشاشة.",
  quizQ:"هي طلبت إيه؟",ch1:"قهوة سادة",ch2:"قهوة بلبن",
  quizRight:"صح! قهوة سادة يعني قهوة من غير سكر.",quizWrong:"لأ، اسمع تاني وجرّب الإجابة التانية.",
  readDlg:"اقرأ الحوار",vidErr:"الفيديو مااشتغلش هنا. جرّب النص تحت.",
  inK:"عينة من جوّه الكتاب · صفحة حقيقية",inT:"شوف جوّه Arabic Vocabulary Builder",
  inNote:"صفحة ٦١، Work, Study & Technology: كل كلمة فيها المعنى والنطق بالحروف اللاتينية والعربي بالتشكيل والجمع وجملة مترجمة.",
  viewLarger:"كبّر الصورة",closeLarge:"اقفل العرض الكبير",panHint:"حرّك الصورة يمين وشمال عشان تشوف التفاصيل.",
  inCredit:"صفحة Look Inside موضّحة معمولة من صفحة ٦١ الحقيقية بتاعة المؤلف.",inOpen:"افتح صفحة صوتيات الكتاب ده"}
};

/* German interface, used only on the German Pocket book page */
var DE={books:"Bücher",how:"So funktioniert\u2019s",about:"Über mich",aboutTitle:"Über den Autor",contactTitle:"Kontakt",contactP:"Fragen zu einem Buch, zum Audio oder zu Mengenbestellungen? Schreiben Sie mir:",copy:"E-Mail kopieren",copied:"Kopiert",back:"Alle Bücher",listen:"Audio",playAll:"Alle abspielen",speed:"Tempo",buy:"Bei Amazon kaufen",kindle:"Kindle-Ausgabe",paperback:"Taschenbuch",sample:"Leseprobe ansehen",phr:"Sätze mit Audio öffnen",bookN:"Buch",onYT:"Auf YouTube öffnen",noAudio:"Audio folgt in Kürze",notFound:"Dieses Buch ist nicht mehr verfügbar.",loading:"Audio wird geladen…",retry:"Erneut versuchen",series:"Ägyptisch-Arabisch Sprachführer",aPlayer:"Audioplayer",aPlay:"Abspielen oder pausieren",aPrev:"Zurück",aNext:"Weiter",aSeek:"Position",
 tracks:function(n){return n+(n===1?" Audiospur":" Audiospuren")},
 bio:"Ich bin Basem Elguoshy Madian, approbierter Apotheker und Absolvent der Al-Azhar-Universität. Ich schreibe praktische Bücher für Lernende des Arabischen und des ägyptischen Arabisch, Ratgeber für Pilger auf Hadsch und Umra sowie Arbeits- und Rätselbücher.\n\nDas Audio auf dieser Seite wurde extra für die Bücher aufgenommen, damit Sie jedes Wort so hören, wie es wirklich gesprochen wird."};
function isDE(){try{var b=S&&findBook(currentBook());return !!(b&&b.id==="pocket-aegyptisch-arabisch")}catch(e){return false}}
var lang;
try{lang=localStorage.getItem("bm-lang")}catch(e){}
if(lang!=="ar"&&lang!=="en")lang=((navigator.language||"").slice(0,2)==="ar")?"ar":"en";
function t(k){if(isDE()&&DE[k]!==undefined)return DE[k];return T[lang][k]}
function applyLang(){var d=isDE();document.documentElement.lang=d?"de":lang;document.documentElement.dir=(!d&&lang==="ar")?"rtl":"ltr"}
applyLang();

function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function el(html){var d=document.createElement("div");d.innerHTML=html.trim();return d.firstChild}
function fmt(sec){if(!isFinite(sec))return"0:00";sec=Math.floor(sec);return Math.floor(sec/60)+":"+String(sec%60).padStart(2,"0")}
function findBook(id){for(var i=0;i<S.books.length;i++)if(S.books[i].id===id)return S.books[i];return null}
function toast(msg){var x=el('<div class="toast" role="status">'+esc(msg)+'</div>');document.body.appendChild(x);setTimeout(function(){x.remove()},2600)}
function desc(b){if(isDE())return b.desc_en||"";return(lang==="ar"?(b.desc_ar||b.desc_en):(b.desc_en||b.desc_ar))||""}
function seriesList(){var m=[];S.books.forEach(function(b){if(b.hidden)return;if(b.series&&m.indexOf(b.series)<0)m.push(b.series)});return m}
function coverHTML(b){
  var c=esc(b.color||"#1F3A93");
  if(b.cover)return'<div class="cover" style="--c:'+c+'"><img src="'+esc(b.cover)+'" alt="'+esc(b.title)+'" loading="lazy" style="object-fit:'+(b.coverFit||"cover")+'"></div>';
  return'<div class="cover" style="--c:'+c+'" role="img" aria-label="'+esc(b.title)+'"><div class="gen"><div class="s">'+esc(b.series||"")+'</div>'+(b.num?'<div class="n">Book '+esc(b.num)+'</div>':'')+((b.tracks||[]).some(playable)?'<div class="ring"></div>':'')+'<div class="t">'+esc(b.title)+'</div><div class="a">'+esc(S.site.name)+'</div></div></div>';
}
var WAVE=[8,14,22,30,18,36,44,28,16,24,40,48,34,20,12,26,38,46,30,18,10,22,34,26,14,8];
function waveHTML(){return'<div class="wave" aria-hidden="true">'+WAVE.map(function(h,i){return'<i style="height:'+h+'px;animation-delay:'+(i*0.06).toFixed(2)+'s"></i>'}).join("")+'</div>'}

function ytList(u){if(!u)return"";var m=/[?&]list=([A-Za-z0-9_-]+)/.exec(u);return m?m[1]:""}
function currentBook(){
  var q=new URLSearchParams(location.search).get("b");
  if(q)return q;
  var h=location.hash.replace(/^#/,"");
  return h.indexOf("book-")===0?h.slice(5):null;
}
var filter="";
/* homepage state + helpers (approved warmer design) */
var hq="",haOnly=false,qChoice=null,inOpen=false,vErr=false;
function bmNorm(s){return String(s==null?"":s).normalize("NFD").replace(/\p{M}/gu,"").toLowerCase()}
var LM=[["assets/lm-pyramids.webp","The Pyramids of Giza","Ricardo Liberato · CC BY-SA 2.0"],["assets/lm-sphinx.webp","The Great Sphinx, Giza","Petar Milošević · CC BY-SA 4.0"],["assets/lm-karnak.webp","Karnak Temple, Luxor","Ovedc · CC BY-SA 4.0"],["assets/lm-nile.webp","Felucca on the Nile, Aswan","Vyacheslav Argenberg · CC BY 4.0"],["assets/lm-cairo-dusk.webp","Cairo Tower at dusk","MENA Water Review · CC BY 4.0"]];
var CLIPS=[["Server","أهلاً، تشربي إيه؟","Hi! What would you like to drink?"],["Customer","قهوة سادة، لو سمحت.","Coffee without sugar, please."],["Server","تحبّي حاجة تانية؟","Would you like anything else?"],["Customer","لأ، شكراً.","No, thanks."]];
function bmThumb(b,big){
  if(b.cover)return'<img class="'+(big?'bm-cover bm-cover-big':'bm-cover')+'" src="'+esc(b.cover)+'" alt="Cover of '+esc(b.title)+'" loading="lazy">';
  var init=b.title.split(/\s+/).filter(function(w){return /[A-Za-z]/.test(w[0])}).slice(0,2).map(function(w){return w[0].toUpperCase()}).join("");
  return'<span class="'+(big?'bm-tile bm-cover-big':'bm-tile')+'" aria-hidden="true">'+init+'</span>';
}
function bmAudioLine(b){var n=(b.tracks||[]).filter(playable).length;return n?esc(t("tracks")(n)):(b.phrases?esc(t("phrPill")):esc(t("noAudio")))}
function bmRow(b){return'<a class="bm-book" href="?b='+encodeURIComponent(b.id)+'">'+bmThumb(b)+'<span class="bm-book-copy"><strong>'+esc(b.title)+'</strong><small>'+bmAudioLine(b)+'</small></span><span class="bm-book-arrow" aria-hidden="true">›</span></a>'}
function bmSearching(){return bmNorm(hq).trim()!==""||haOnly}
function bmResults(){
  var toks=bmNorm(hq).split(/\s+/).filter(Boolean);
  return S.books.filter(function(b){return!b.hidden&&(!haOnly||(b.tracks||[]).some(playable)||b.phrases)&&toks.every(function(x){return bmNorm(b.title+" "+(b.series||"")+" "+b.id).indexOf(x)>=0})});
}
function findHTML(){
  var s='<section class="bm-find" aria-labelledby="findTitle"><div class="bm-eyebrow">'+t("findK")+'</div><h2 id="findTitle">'+t("findT")+'</h2>';
  s+='<label class="bm-sr" for="bmQuery">'+esc(t("searchPh"))+'</label><div class="bm-inputbar"><span aria-hidden="true">⌕</span><input id="bmQuery" type="search" value="'+esc(hq)+'" placeholder="'+esc(t("searchPh"))+'" autocomplete="off"></div>';
  s+='<div class="bm-filterbar"><button type="button" class="bm-chip" id="bmAudioOnly" aria-pressed="'+(haOnly?"true":"false")+'">'+t("audioOnly")+'</button><button type="button" class="bm-chip" id="bmReset"'+(bmSearching()?"":" hidden")+'>'+t("resetS")+'</button></div>';
  s+='<div class="bm-result-title" id="bmCount" role="status"></div><div id="bmResults"></div></section>';
  return s;
}
function bmPaintResults(){
  var c=document.getElementById("bmCount"),r=document.getElementById("bmResults");if(!c||!r)return;
  if(!bmSearching()){
    c.textContent=t("quickL");
    var ids=["egyptian-arabic-unlocked","egyptian-conversation-workbook","parle-egyptien"];
    var feat=ids.map(function(i){return findBook(i)}).filter(Boolean);
    if(feat.length<3)feat=S.books.filter(function(b){return!b.hidden&&(b.tracks||[]).some(playable)}).slice(0,3);
    r.innerHTML='<div class="bm-quicklinks">'+feat.map(function(b){return'<a class="bm-featured" href="?b='+encodeURIComponent(b.id)+'">'+bmThumb(b,true)+'<span class="bm-featured-copy"><strong>'+esc(b.title)+'</strong><small>'+bmAudioLine(b)+'</small></span></a>'}).join("")+'</div>';
    return;
  }
  var res=bmResults();
  c.textContent=t("found")(res.length);
  r.innerHTML=res.length?'<div class="bm-results">'+res.map(bmRow).join("")+'</div>':'<p class="bm-nomatch">'+esc(t("noMatch"))+'</p>';
}
function watchHTML(){
  var s='<section class="bm-watch" aria-labelledby="watchTitle"><div class="bm-eyebrow">'+t("watchK")+'</div><h2 id="watchTitle">'+t("watchT")+'</h2>';
  s+='<div class="bm-episode">'+esc(t("episode"))+' <bdi lang="ar" dir="rtl">في القهوة</bdi></div>';
  s+='<div class="bm-media" id="bmMedia"><button class="bm-watch-trigger" id="bmPlay" type="button" aria-label="'+esc(t("playDlg"))+'"><img src="assets/cafe.jpg" alt="" loading="lazy"><span class="bm-play"><span aria-hidden="true">▶</span> '+t("playDlg")+'</span></button></div>';
  if(vErr)s+='<p class="bm-feedback">'+esc(t("vidErr"))+'</p>';
  s+='<p class="bm-media-note">'+esc(t("mediaNote"))+'</p>';
  s+='<div class="bm-quiz" role="group" aria-label="'+esc(t("quizQ"))+'"><strong>'+esc(t("quizQ"))+'</strong><div class="bm-choices"><button type="button" class="bm-chip bm-choice" data-ok="1" aria-pressed="'+(qChoice===true?"true":"false")+'">'+t("ch1")+'</button><button type="button" class="bm-chip bm-choice" data-ok="0" aria-pressed="'+(qChoice===false?"true":"false")+'">'+t("ch2")+'</button></div><div class="bm-feedback" id="bmQuizFb" aria-live="polite">'+(qChoice===true?esc(t("quizRight")):qChoice===false?esc(t("quizWrong")):"")+'</div></div>';
  s+='<details class="bm-transcript"><summary>'+t("readDlg")+'</summary><dl>'+CLIPS.map(function(c){return'<dt>'+esc(c[0])+'</dt><dd><bdi lang="ar" dir="rtl">'+esc(c[1])+'</bdi><br>'+esc(c[2])+'</dd>'}).join("")+'</dl></details>';
  return s;
}
function insideHTML(){
  var s='<section class="bm-inside" aria-labelledby="inTitle"><div class="bm-eyebrow">'+t("inK")+'</div><h2 id="inTitle">'+t("inT")+'</h2>';
  s+='<p class="bm-inside-note">'+esc(t("inNote"))+'</p>';
  s+='<div id="bmInsideBox"></div>';
  s+='<div class="bm-inside-note">'+esc(t("inCredit"))+' <a href="?b=arabic-vocabulary-builder">'+esc(t("inOpen"))+'</a>.</div></section>';
  return s;
}
function bmPaintInside(){
  var box=document.getElementById("bmInsideBox");if(!box)return;
  if(!inOpen)box.innerHTML='<button type="button" class="bm-inside-open" id="bmInOpen" aria-expanded="false" aria-label="'+esc(t("viewLarger"))+'"><img src="assets/avb-look-inside.webp" alt="Annotated interior sample of Arabic Vocabulary Builder, page 61" loading="lazy"><span class="bm-zoom"><span aria-hidden="true">⤢</span> '+t("viewLarger")+'</span></button>';
  else box.innerHTML='<div class="bm-inside-stage"><div class="bm-inside-scroll"><img src="assets/avb-look-inside.webp" alt="Annotated interior sample of Arabic Vocabulary Builder, page 61, enlarged"></div><div class="bm-inside-bar"><span class="bm-inside-hint">'+esc(t("panHint"))+'</span><button type="button" class="bm-chip" id="bmInClose" aria-expanded="true">'+t("closeLarge")+'</button></div></div>';
  var o=document.getElementById("bmInOpen");if(o)o.onclick=function(){inOpen=true;bmPaintInside()};
  var c=document.getElementById("bmInClose");if(c)c.onclick=function(){inOpen=false;bmPaintInside()};
}

function render(){
  if(!S){app.innerHTML='<div class="wrap" style="padding:60px 0;text-align:center;color:var(--muted)">'+esc(t("loading"))+'</div>';return}
  var id=currentBook();applyLang();
  var html=headerHTML()+'<main>'+(id?bookHTML(id):homeHTML())+'</main>'+aboutHTML(id)+'<footer><div class="wrap">© '+new Date().getFullYear()+' '+esc(S.site.name)+'</div></footer>';
  app.innerHTML=html;
  wire(id);
  document.title=id&&findBook(id)?findBook(id).title+" · "+S.site.name:"Basem Madian Books";
  var h=location.hash.replace(/^#/,"");
  if(!id&&h&&document.getElementById(h))document.getElementById(h).scrollIntoView();
}
function headerHTML(){
  return'<header class="top"><div class="wrap"><a class="brand" href="./"><span class="mark"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"><path d="M4 10v4M8 6v12M12 3v18M16 7v10M20 10v4"/></svg></span>'+esc(S.site.name)+'</a><nav><a class="hide-sm" href="./#books">'+t("books")+'</a><a class="hide-sm" href="./#how">'+t("how")+'</a><a class="hide-sm" href="#about">'+t("about")+'</a>'+(isDE()?'':'<button class="lang" id="langBtn" type="button">'+(lang==="ar"?"English":"عربي")+'</button>')+'</nav></div></header>';
}
function homeHTML(){
  var feat=S.books[0];
  var s='<div class="bm-home">';
  s+='<section class="hero"><div class="wrap"><div><div class="label">'+t("kicker")+'</div><h1>'+esc(lang==="ar"?S.site.tagline_ar:S.site.tagline_en)+'</h1><p class="sub">'+esc(lang==="ar"?S.site.intro_ar:S.site.intro_en)+'</p><div class="ctas"><a class="btn btn-primary" href="#books">'+t("browse")+'</a>'+(S.site.amazonAuthor?'<a class="btn btn-ghost" href="'+esc(S.site.amazonAuthor)+'" target="_blank" rel="noopener">'+t("amzAuthor")+' ↗</a>':'')+'<a class="bm-author-jump" href="#about">'+t("authorJump")+'</a></div></div>';
  if(feat)s+='<div class="stage">'+coverHTML(feat)+'<div class="qr-tag"><span class="qrmini"></span><span>'+t("scanHint")+'</span></div>'+waveHTML()+'</div>';
  s+='</div></section>';
  s+='<section class="bm-egypt" aria-labelledby="egyptTitle"><div class="wrap"><div class="bm-eyebrow">'+t("egyptK")+'</div><h2 id="egyptTitle">'+t("egyptT")+'</h2><div class="bm-strip">'+LM.map(function(l){return'<figure class="bm-shot"><img src="'+l[0]+'" alt="'+esc(l[1])+'" loading="lazy"><figcaption><strong>'+esc(l[1])+'</strong><small>'+esc(l[2])+'</small></figcaption></figure>'}).join("")+'</div><div class="bm-credit-note">'+esc(t("creditNote"))+'</div></div></section>';
  s+='<div class="wrap bm-top">'+findHTML()+watchHTML()+'</div>';
  s+='<div class="wrap">'+insideHTML()+'</div>';
  s+='<section class="how" id="how"><div class="wrap"><h2 style="font-size:clamp(22px,3vw,30px)">'+t("howTitle")+'</h2><div class="steps"><div class="step"><b>1</b><h3>'+t("s1")+'</h3><p>'+t("s1p")+'</p></div><div class="step"><b>2</b><h3>'+t("s2")+'</h3><p>'+t("s2p")+'</p></div><div class="step"><b>3</b><h3>'+t("s3")+'</h3><p>'+t("s3p")+'</p></div></div></div></section>';
  var ser=seriesList();
  s+='<section class="shelf" id="books"><div class="wrap"><div class="shelf-head"><h2>'+t("shelf")+'</h2></div>';
  if(ser.length>1)s+='<div class="chips"><button class="chip" data-f="" aria-pressed="'+(filter===""?"true":"false")+'">'+t("all")+'</button>'+ser.map(function(x){return'<button class="chip" data-f="'+esc(x)+'" aria-pressed="'+(filter===x?"true":"false")+'">'+esc(x)+'</button>'}).join("")+'</div>';
  s+='<div class="grid">'+S.books.filter(function(b){return!b.hidden&&(!filter||b.series===filter)}).map(function(b){
    var n=(b.tracks||[]).filter(playable).length;
    return'<a class="card" href="?b='+encodeURIComponent(b.id)+'">'+coverHTML(b)+'<h3>'+esc(b.title)+'</h3><div class="meta">'+(n?'<span class="pill">♪ '+esc(t("tracks")(n))+'</span>':b.phrases?'<span class="pill">♪ '+t("phrPill")+'</span>':'<span class="pill none">'+t("noAudio")+'</span>')+'</div></a>'}).join("")+'</div></div></section>';
  s+='</div>';
  return s;
}
function bookHTML(id){
  var b=findBook(id);
  var back='<a class="back" href="./#books">'+((lang==="ar"&&!isDE())?"→":"←")+' '+t("back")+'</a>';
  if(!b)return'<section class="book"><div class="wrap">'+back+'<p>'+t("notFound")+'</p></div></section>';
  var tr=b.tracks||[];
  var s='<section class="book"><div class="wrap">'+back+'<div class="book-grid"><div>'+coverHTML(b)+'</div><div><div class="label">'+esc(isDE()?t("series"):(b.series||""))+(b.num?' · '+t("bookN")+' '+esc(b.num):'')+'</div><h1>'+esc(b.title)+'</h1>'+(b.subtitle?'<p class="subt">'+esc(b.subtitle)+'</p>':'')+'<p class="desc">'+esc(desc(b))+'</p><div class="actions">'+(b.kindle?'<a class="btn btn-gold" href="'+esc(b.kindle)+'" target="_blank" rel="noopener">'+t("kindle")+' ↗</a>':'')+(b.paperback?'<a class="btn btn-gold" href="'+esc(b.paperback)+'" target="_blank" rel="noopener">'+t("paperback")+' ↗</a>':'')+(b.amazon?'<a class="btn btn-gold" href="'+esc(b.amazon)+'" target="_blank" rel="noopener">'+t("buy")+' ↗</a>':'')+(b.payhip?'<a class="btn btn-ghost" href="'+esc(b.payhip)+'" target="_blank" rel="noopener">'+t("buyPayhip")+' ↗</a>':'')+(b.gumroad?'<a class="btn btn-ghost" href="'+esc(b.gumroad)+'" target="_blank" rel="noopener">'+t("buyGumroad")+' ↗</a>':'')+(b.sample&&b.sample.file?'<a class="btn btn-ghost" href="'+esc(b.sample.file)+'" target="_blank" rel="noopener">'+t("sample")+'</a>':'')+'</div>';
  if(b.phrases)s+='<div class="actions"><a class="btn btn-primary" href="phrases/?b='+encodeURIComponent(b.phrases)+'">♪ '+t("phr")+' →</a></div>';
  if(b.audioPage&&/^[a-z0-9-]+\/$/.test(b.audioPage))s+='<div class="actions"><a class="btn btn-primary" href="'+esc(b.audioPage)+'">♪ '+t("phr")+' →</a></div>';
  var list=ytList(b.youtube);
  if(list)s+='<div class="ytbox"><iframe src="https://www.youtube-nocookie.com/embed/videoseries?list='+encodeURIComponent(list)+'" title="'+esc(b.title)+'" allow="accelerometer; encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe></div>';
  var hasFiles=tr.some(function(x){return x.file});
  var pl=!(b.phrases&&!tr.length&&!list);
  if(pl){
  s+='<div class="playlist"><header><h2>'+t("listen")+'</h2>'+(hasFiles?'<button class="btn btn-primary btn-sm" id="playAll" type="button">▶ '+t("playAll")+'</button>':'')+(b.youtube?'<a class="btn btn-ghost btn-sm" href="'+esc(b.youtube)+'" target="_blank" rel="noopener">'+t("onYT")+' ↗</a>':'')+'</header>';
  if(tr.length)s+=tr.map(function(x,i){
    if(!x.file&&!x.yt)return'<div class="track soon" data-c="'+esc(x.id)+'"><span class="num">'+(i+1)+'</span><span class="tt">'+esc(x.title)+'</span><span class="d">'+t("noAudio")+'</span></div>';
    if(x.yt)return'<a class="track" href="'+esc(x.yt)+'" target="_blank" rel="noopener" data-c="'+esc(x.id)+'"><span class="num">'+(i+1)+'</span><span class="tt">'+esc(x.title)+'</span><span class="d">YouTube ↗</span></a>';
    return'<button type="button" class="track'+(P.book===b.id&&P.i===i?' on':'')+'" data-i="'+i+'"><span class="num">'+(i+1)+'</span><span class="tt">'+esc(x.title)+'</span><span class="d">'+(x.dur?fmt(x.dur):'▶')+'</span></button>'}).join("");
  else if(!list&&!b.phrases)s+='<div class="empty">'+t("noAudio")+'</div>';
  s+='</div>';
  }
  s+='</div></div></div></section>';
  return s;
}
function authorProfileHTML(a){
  var ar=lang==="ar",name=ar?a.name_ar:S.site.name;
  return '<div class="bm-author-card"><img class="bm-author-portrait" src="'+esc(a.portr)+'" alt="'+esc(name)+'" width="453" height="650"><div class="bm-author-copy"><div class="bm-author-kicker">'+t("aboutTitle")+'</div><h2 id="bm-author-name">'+esc(name)+'</h2><p>'+esc(ar?a.bio_ar:a.bio_en)+'</p><div class="bm-author-links">'+(S.site.amazonAuthor?'<a class="btn bm-author-amazon" href="'+esc(S.site.amazonAuthor)+'" target="_blank" rel="noopener">'+t("authorAmazon")+' <span class="bm-author-ext" aria-hidden="true">↗</span></a>':'')+(a.payhip?'<a class="btn bm-author-payhip" href="'+esc(a.payhip)+'" target="_blank" rel="noopener" aria-describedby="bm-payhip-note">'+t("payhipBrowse")+' <span class="bm-author-ext" aria-hidden="true">↗</span></a>':'')+(a.gumroad?'<a class="btn bm-author-payhip" href="'+esc(a.gumroad)+'" target="_blank" rel="noopener">'+t("gumroadBrowse")+' <span class="bm-author-ext" aria-hidden="true">↗</span></a>':'')+'</div>'+(a.payhip?'<p class="bm-author-note" id="bm-payhip-note">'+t("payhipNote")+'</p>':'')+'</div></div>';
}
function aboutHTML(id){
  var a=!id&&S.site.authorProfile;
  var author=a?authorProfileHTML(a):'<div><div class="label">'+t("about")+'</div><h2 style="margin:8px 0 14px">'+t("aboutTitle")+'</h2><p>'+esc(isDE()?DE.bio:(lang==="ar"?S.site.bio_ar:S.site.bio_en))+'</p></div>';
  return '<section class="about'+(a?' bm-author-about':'')+'" id="about"'+(a?' aria-labelledby="bm-author-name"':'')+'><div class="wrap">'+author+'<div class="contact" id="contact"><h3 style="font-size:20px;margin-bottom:8px">'+t("contactTitle")+'</h3><p style="margin:0 0 10px;color:var(--muted)">'+t("contactP")+'</p><p class="em" id="emailTxt">'+esc(S.site.email)+'</p><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn btn-ghost btn-sm" id="copyEmail" type="button">'+t("copy")+'</button><a class="btn btn-ghost btn-sm" href="mailto:'+esc(S.site.email)+'">✉</a></div></div></div></section>';
}
function wire(id){
  var lb=document.getElementById("langBtn");if(lb)lb.onclick=function(){lang=lang==="ar"?"en":"ar";try{localStorage.setItem("bm-lang",lang)}catch(e){}applyLang();render();renderPlayer()};
  app.querySelectorAll(".chip").forEach(function(c){c.onclick=function(){filter=c.getAttribute("data-f");render()}});
  var ce=document.getElementById("copyEmail");
  if(ce)ce.onclick=function(){var n=document.getElementById("emailTxt");try{navigator.clipboard.writeText(S.site.email).then(function(){toast(t("copied"))},function(){sel(n)})}catch(e){sel(n)}};
  var pa=document.getElementById("playAll");
  if(pa)pa.onclick=function(){playTrack(id,0)};
  app.querySelectorAll("button.track").forEach(function(b){b.onclick=function(){var i=+b.getAttribute("data-i");if(P.book===id&&P.i===i)toggle();else playTrack(id,i)}});
  var bq=document.getElementById("bmQuery");
  if(bq){
    bq.addEventListener("input",function(){hq=bq.value;var r=document.getElementById("bmReset");if(r)r.hidden=!bmSearching();bmPaintResults()});
    bmPaintResults();bmPaintInside();
    var ao=document.getElementById("bmAudioOnly");
    if(ao)ao.onclick=function(){haOnly=!haOnly;ao.setAttribute("aria-pressed",haOnly?"true":"false");var r=document.getElementById("bmReset");if(r)r.hidden=false;bmPaintResults()};
    var rs=document.getElementById("bmReset");
    if(rs)rs.onclick=function(){hq="";haOnly=false;bq.value="";ao.setAttribute("aria-pressed","false");rs.hidden=true;bmPaintResults();bq.focus()};
    var bp=document.getElementById("bmPlay");
    if(bp)bp.onclick=function(){
      var m=document.getElementById("bmMedia");if(!m)return;
      m.classList.add("bm-on");
      m.innerHTML='<video controls playsinline preload="none" src="assets/cafe-dialogue.mp4" poster="assets/cafe.jpg" aria-label="Original cafe dialogue video, with Egyptian Arabic and English captions"></video>';
      var v=m.querySelector("video");
      v.addEventListener("error",function(){vErr=true});
      var pr=v.play();if(pr&&pr.catch)pr.catch(function(){vErr=true});
    };
    app.querySelectorAll(".bm-choice").forEach(function(b){b.onclick=function(){
      qChoice=b.getAttribute("data-ok")==="1";
      app.querySelectorAll(".bm-choice").forEach(function(x){x.setAttribute("aria-pressed",x===b?"true":"false")});
      var fb=document.getElementById("bmQuizFb");if(fb)fb.textContent=qChoice?t("quizRight"):t("quizWrong");
    }});
  }
}
function sel(n){var r=document.createRange();r.selectNodeContents(n);var s=getSelection();s.removeAllRanges();s.addRange(r)}

/* player */
var audio=new Audio();audio.preload="metadata";
var P={book:null,i:-1,rate:1},playerEl=null;
function playable(x){return !!(x&&(x.file||x.yt))}
function playTrack(bookId,i){
  var b=findBook(bookId);if(!b||!b.tracks[i]||!b.tracks[i].file)return;
  P.book=bookId;P.i=i;audio.src=b.tracks[i].file;audio.playbackRate=P.rate;
  audio.play().catch(function(){});try{if(window.goatcounter&&goatcounter.count)goatcounter.count({path:"play/"+bookId+"/"+b.tracks[i].id,title:"Play: "+b.title+" - "+b.tracks[i].title,event:true})}catch(e){}renderPlayer();markTracks();
}
function toggle(){if(audio.paused)audio.play().catch(function(){});else audio.pause()}
function step(d){var b=findBook(P.book);if(!b)return;var n=P.i+d;while(n>=0&&n<b.tracks.length&&!b.tracks[n].file)n+=d;if(n>=0&&n<b.tracks.length)playTrack(P.book,n)}
audio.addEventListener("ended",function(){step(1)});
["play","pause","timeupdate"].forEach(function(e){audio.addEventListener(e,updPlayer)});
audio.addEventListener("loadedmetadata",function(){
  var b=findBook(P.book);
  if(b&&b.tracks[P.i]&&!b.tracks[P.i].dur&&isFinite(audio.duration)){b.tracks[P.i].dur=Math.round(audio.duration);var r=app.querySelector('.track[data-i="'+P.i+'"] .d');if(r)r.textContent=fmt(audio.duration)}
  updPlayer();
});
function markTracks(){app.querySelectorAll(".track").forEach(function(x){x.classList.toggle("on",currentBook()===P.book&&+x.getAttribute("data-i")===P.i)})}
function renderPlayer(){
  if(!P.book)return;
  var b=findBook(P.book),tr=b&&b.tracks[P.i];if(!tr)return;
  if(playerEl)playerEl.remove();
  playerEl=el('<div class="player" role="region" aria-label="'+esc(t("aPlayer"))+'"><div class="wrap"><button class="pbtn" id="pPlay" type="button" aria-label="'+esc(t("aPlay"))+'"></button><div class="prevnext" style="display:flex;gap:6px"><button class="pbtn alt" id="pPrev" type="button" aria-label="'+esc(t("aPrev"))+'">'+((lang==="ar"&&!isDE())?"⏭":"⏮")+'</button><button class="pbtn alt" id="pNext" type="button" aria-label="'+esc(t("aNext"))+'">'+((lang==="ar"&&!isDE())?"⏮":"⏭")+'</button></div><div class="pinfo"><div class="pt">'+esc(tr.title)+' · <span style="color:var(--muted);font-weight:400">'+esc(b.title)+'</span></div><div class="pbar"><span id="pCur">0:00</span><input id="pSeek" type="range" min="0" max="1000" value="0" aria-label="'+esc(t("aSeek"))+'"><span id="pDur">0:00</span></div></div><label style="display:flex;gap:6px;align-items:center;font-size:13px;color:var(--muted)"><span>'+t("speed")+'</span><select class="speed" id="pRate">'+[0.5,0.75,1,1.25,1.5].map(function(r){return'<option value="'+r+'"'+(r===P.rate?' selected':'')+'>'+r+'×</option>'}).join("")+'</select></label></div></div>');
  document.body.appendChild(playerEl);document.body.classList.add("has-player");
  playerEl.querySelector("#pPlay").onclick=toggle;
  playerEl.querySelector("#pPrev").onclick=function(){step(-1)};
  playerEl.querySelector("#pNext").onclick=function(){step(1)};
  playerEl.querySelector("#pRate").onchange=function(e){P.rate=+e.target.value;audio.playbackRate=P.rate};
  playerEl.querySelector("#pSeek").oninput=function(e){if(isFinite(audio.duration))audio.currentTime=audio.duration*e.target.value/1000};
  updPlayer();
}
function updPlayer(){
  document.body.classList.toggle("playing",!audio.paused);
  if(!playerEl)return;
  playerEl.querySelector("#pPlay").innerHTML=audio.paused?'<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4l13 8-13 8z"/></svg>':'<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>';
  playerEl.querySelector("#pCur").textContent=fmt(audio.currentTime);
  playerEl.querySelector("#pDur").textContent=fmt(audio.duration);
  var sk=playerEl.querySelector("#pSeek");if(document.activeElement!==sk&&isFinite(audio.duration)&&audio.duration>0)sk.value=Math.round(audio.currentTime/audio.duration*1000);
}

function trackIndexFor(tracks,c){
  tracks=tracks||[];c=c==null?"":String(c);
  var i=tracks.map(function(t){return t.id}).indexOf(c);
  if(i<0&&c){tracks.some(function(t,k){if(t.id&&String(t.id).indexOf(c+"-")===0){i=k;return true}return false})}
  return i;
}
function chapterRedirect(){
  var q=new URLSearchParams(location.search),bid=q.get("b"),cid=q.get("c");
  if(!bid||!cid)return false;
  var b=findBook(bid);if(!b)return false;
  var tr=(b.tracks||[]).filter(function(t){return t.id===cid})[0];
  if(tr&&tr.yt){location.replace(tr.yt);return true}
  return false;
}
function loadData(){
  return fetch("data.json?v="+Date.now()+"&r="+Math.random().toString(36).slice(2),{cache:"no-store"})
    .then(function(r){if(!r.ok)throw r;return r.json()});
}
function afterLoad(){
  if(chapterRedirect())return;
  render();
  var c=new URLSearchParams(location.search).get("c");
  if(c){var b=findBook(currentBook());if(b){var i=trackIndexFor(b.tracks,c);var row=app.querySelector('.track[data-i="'+i+'"]')||[].filter.call(app.querySelectorAll('.track.soon'),function(el){return el.getAttribute("data-c")===c})[0];if(row){row.classList.add("on");row.scrollIntoView({block:"center"})}}}
}
function loadFailed(){
  app.innerHTML='<div class="wrap" style="padding:60px 0;text-align:center"><p style="color:var(--muted);margin-bottom:14px">'+esc(t("loadErr"))+'</p><button class="btn btn-primary btn-sm" type="button" id="bootRetry">'+esc(t("retry"))+'</button></div>';
  var b=document.getElementById("bootRetry");if(b)b.onclick=function(){boot()};
}
function boot(){
  render(); /* shows the loading line until data arrives */
  loadData().then(function(d){
    S=d;
    var bid=currentBook();
    if(bid&&!findBook(bid)){
      /* a book can look missing if an edge copy of data.json is stale: retry once, cache-busted */
      return loadData().then(function(d2){S=d2;afterLoad()}).catch(function(){afterLoad()});
    }
    afterLoad();
  }).catch(loadFailed);
}
boot();
})();
