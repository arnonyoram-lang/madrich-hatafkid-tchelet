// מדריך התפקיד — תפריט, קישורי וואטסאפ, דוגמאות, בדיקה של דקה, "התחל עכשיו", ו"לכתוב ליורם" במחשב.
(function () {
  'use strict';
  var PHONE = '972508224522';
  var wa = function (text) { return 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(text); };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var el = function (tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

  // לכל כפתור וואטסאפ פתיח משלו (data-wa), כדי שיורם יידע מה הביא כל פונה, בלי שום כלי מעקב.
  // בלי JS הכפתורים מובילים ל"התחל עכשיו".
  function waLink(a) { a.href = wa(a.dataset.wa); a.target = '_blank'; a.rel = 'noopener'; return a; }
  document.querySelectorAll('a.wa').forEach(waLink);

  // בטלפון וואטסאפ הוא הדרך הנוחה. במחשב הוא נוח פחות, ולכן שם הכפתורים פותחים טופס קצר שמגיע ישר ליורם —
  // אבל רק אם קבלת הטפסים פעילה אצלנו (שואלים פעם אחת בטעינה). אם לא, הכול נשאר וואטסאפ.
  var API = /^(127\.0\.0\.1|localhost)$/.test(location.hostname) ? 'http://127.0.0.1:5191/lead' : 'https://anshim-tovim-hats-production.up.railway.app/lead';
  var mobile = (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  var formOn = false;
  function sendLead(data) {
    return fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(data) })
      .then(function (r) { return r.ok ? r.json() : Promise.reject(r.status); })
      .then(function (j) { return j && j.ok ? true : Promise.reject(0); });
  }
  var phoneOk = function (p) { var d = String(p).replace(/\D/g, ''); return d.length >= 9 && d.length <= 13; };

  // תפריט נייד
  var btn = $('.menu-btn'), nav = $('.nav');
  btn.addEventListener('click', function () { var o = nav.classList.toggle('open'); btn.setAttribute('aria-expanded', o); });
  nav.addEventListener('click', function (e) { if (e.target.tagName === 'A') { nav.classList.remove('open'); btn.setAttribute('aria-expanded', false); } });
  var shut = function () { nav.classList.remove('open'); btn.setAttribute('aria-expanded', false); };
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') shut(); });
  document.addEventListener('click', function (e) { if (nav.classList.contains('open') && !nav.contains(e.target) && !btn.contains(e.target)) shut(); });

  // דוגמאות — נכתבו להמחשה בלבד
  var EX = [
    { name: 'מזכירת מרפאת שיניים', img: 'clinic', alt: 'צוות מרפאה עובר יחד על תיק ליד דלפק הקבלה',
      def: 'לדאוג שכל מטופל יודע מתי הוא מגיע, מתקבל יפה, ויוצא עם תור המשך.',
      not: 'לא בתפקיד: לתת ייעוץ רפואי, לקבוע מחיר לטיפול.',
      proc: 'מטופל חדש מגיע למרפאה', steps: ['מקבלים אותו בשם ובחיוך, לפני שממשיכים להקליד.', 'פותחים כרטיס ומוודאים מספר טלפון.', 'נותנים טופס הצהרת בריאות ומסבירים למה הוא חשוב.', 'מעדכנים את הרופא שהמטופל הגיע.'],
      done: 'הכרטיס מלא, הטופס חתום, והרופא יודע.',
      msg: 'שלום [שם], מזכירים שיש לך תור מחר ב־[שעה] אצל ד"ר [שם].\nאם משהו השתנה, נשמח שתעדכנו אותנו עוד היום.',
      good: '"בוקר טוב רונית, הרופא יקבל אותך בעוד כמה דקות. בינתיים אשמח שתמלאי את הטופס."', bad: '"שבי, יקראו לך."', why: 'הטובה אומרת למטופלת מה קורה ומה מבקשים ממנה. הגרועה משאירה אותה לחכות בלי לדעת כלום.',
      q: 'מטופל מתקשר לבטל תור שעה לפני. מה עושים קודם?', opts: ['מודיעים לו שיש דמי ביטול', 'מציעים לו מיד מועד אחר', 'מעדכנים את הרופא'], right: 1, exp: 'קודם שומרים על המטופל ומציעים מועד אחר. את הרופא מעדכנים מיד אחר כך.' },
    { name: 'יועץ שירות במוסך', img: 'garage', alt: 'מכונאי בודק מנוע של רכב במוסך',
      def: 'לקבל את הרכב ואת הלקוח, להסביר בפשטות מה ייעשה וכמה זה יעלה, ולהחזיר רכב שהלקוח מרוצה ממנו.',
      not: 'לא בתפקיד: לאשר הנחה מעל מה שסוכם, לאבחן תקלה במקום המכונאי.',
      proc: 'קבלת רכב לטיפול', steps: ['שואלים את הלקוח מה מפריע לו, ורושמים במילים שלו.', 'עוברים איתו סביב הרכב ומצלמים פגיעות קיימות.', 'נותנים הערכת מחיר ושעת סיום.', 'מסכמים איך מעדכנים אותו אם מתגלה משהו נוסף.'],
      done: 'כרטיס העבודה פתוח, יש תמונות, והלקוח יודע מחיר ושעה.',
      msg: 'שלום [שם], הרכב שלך בבדיקה.\nמצאנו [מה נמצא]. העלות: [סכום]. לאשר ולהמשיך?',
      good: '"מצאנו רפידות בלם שחוקות. זה עניין בטיחותי. ההחלפה עולה [סכום] ותוסיף כשעה. לאשר?"', bad: '"יש עוד כמה דברים שצריך לעשות, נעדכן בסוף."', why: 'הטובה אומרת מה נמצא, למה זה חשוב, כמה עולה וכמה זמן. הגרועה מובילה לוויכוח על החשבון.',
      q: 'באמצע הטיפול מתגלה תקלה נוספת. מה עושים?', opts: ['מתקנים וכוללים בחשבון', 'עוצרים ומבקשים אישור מהלקוח', 'משאירים לטיפול הבא בלי לומר'], right: 1, exp: 'לא מתקנים שום דבר שהלקוח לא אישר. עוצרים, מסבירים ומבקשים אישור.' },
    { name: 'מנהל עבודה באתר בנייה', img: 'site', alt: 'עובד באפוד זוהר בודק ברזל באתר בנייה',
      def: 'לדאוג שהעבודה של היום מתבצעת בבטיחות, לפי התוכנית ובאיכות, ושמחר יש חומר ואנשים.',
      not: 'לא בתפקיד: לשנות תוכנית בלי אישור המתכנן, לסכם מחירים עם קבלני משנה.',
      proc: 'פתיחת יום עבודה באתר', steps: ['עוברים על האתר לפני שהצוותים מתחילים.', 'מחלקים משימות לכל צוות, עם מה נחשב "גמור" להיום.', 'בודקים שהחומר של היום באתר.', 'רושמים ביומן העבודה מי הגיע ומה מתוכנן.'],
      done: 'כל צוות יודע מה הוא עושה היום, והיומן מעודכן.',
      msg: 'בוקר טוב [שם], מחר ב־[שעה] יציקה ב־[מקום].\nצריך אצלך [מה צריך] עד [שעה]. מאשר?',
      good: '"היום גומרים טיח בקומה 2, דירות 3 ו־4. גמור זה אחרי יישור ובדיקה שלי."', bad: '"תמשיכו עם הטיח."', why: 'הטובה מגדירה איפה, כמה ומה נחשב גמור. הגרועה משאירה את הצוות להחליט לבד.',
      q: 'חומר שהוזמן להיום לא הגיע. מה עושים קודם?', opts: ['מחכים שיגיע', 'מעבירים את הצוות למשימה אחרת ומבררים עם הספק', 'משחררים את הצוות הביתה'], right: 1, exp: 'קודם דואגים שהצוות לא עומד, ובמקביל מבררים עם הספק מתי החומר מגיע.' }
  ];

  var tabs = $('.tabs'), panel = $('#ex-panel');
  function card(title, cls) { var a = el('article', cls); a.appendChild(el('h4', null, title)); return a; }
  function show(i) {
    var x = EX[i];
    tabs.querySelectorAll('button').forEach(function (b, j) { b.setAttribute('aria-selected', j === i); });
    panel.textContent = '';

    var fig = el('figure', 'ex-photo full'), im = el('img');
    im.src = 'images/' + x.img + '.webp'; im.alt = x.alt; im.width = 1200; im.height = 800; im.loading = 'lazy';
    fig.appendChild(im); panel.appendChild(fig);

    var a = card('הגדרת התפקיד במשפט אחד', 'full');
    a.appendChild(el('p', null, x.def)); a.appendChild(el('p', 'note', x.not)); panel.appendChild(a);

    a = card('תהליך: ' + x.proc);
    var ol = el('ol'); x.steps.forEach(function (s) { ol.appendChild(el('li', null, s)); });
    a.appendChild(ol); a.appendChild(el('p', 'doneif', 'גמור כש: ' + x.done)); panel.appendChild(a);

    a = card('הודעה מוכנה להעתקה'); a.appendChild(el('p', 'msg', x.msg)); panel.appendChild(a);

    a = card('דוגמה טובה מול גרועה');
    var g = el('p', 'good'); g.appendChild(el('b', null, 'טוב: ')); g.appendChild(document.createTextNode(x.good));
    var b = el('p', 'bad'); b.appendChild(el('b', null, 'גרוע: ')); b.appendChild(document.createTextNode(x.bad));
    a.appendChild(g); a.appendChild(b); a.appendChild(el('p', 'note', x.why)); panel.appendChild(a);

    a = card('שאלה מהמבחן — נסה לענות'); a.appendChild(el('p', null, x.q));
    var ul = el('ul', 'opts'), why = el('p', 'why'); why.setAttribute('aria-live', 'polite');
    x.opts.forEach(function (o, k) {
      var li = el('li'), bt = el('button', null, o); bt.type = 'button';
      bt.addEventListener('click', function () {
        ul.querySelectorAll('button').forEach(function (q, m) { q.className = m === x.right ? 'right' : (q === bt ? 'wrong' : ''); });
        why.textContent = (k === x.right ? 'נכון. ' : 'לא מדויק. ') + x.exp;
      });
      li.appendChild(bt); ul.appendChild(li);
    });
    a.appendChild(ul); a.appendChild(why); panel.appendChild(a);
  }
  EX.forEach(function (x, i) {
    var b = el('button', null, x.name); b.type = 'button'; b.setAttribute('role', 'tab');
    b.addEventListener('click', function () { show(i); }); tabs.appendChild(b);
  });
  show(0);

  // בדיקה של דקה — הכול נשאר בדפדפן
  var quiz = $('#quiz'), out = $('#quiz-out');
  var LEVELS = [
    [0, 'סמן את מה שנכון אצלך, והתוצאה תופיע כאן.'],
    [1, 'העסק שלך מסודר יחסית. מדריך לתפקיד אחד יסגור את הפינה שנשארה.'],
    [3, 'חלק גדול מהידע יושב אצלך בראש. תפקיד אחד כתוב יוריד ממך עומס כבר בחודש הקרוב.'],
    [5, 'העסק נשען עליך. כל יום שאתה לא שם, משהו נתקע. כדאי להתחיל מהתפקיד שהכי כואב.']
  ];
  quiz.addEventListener('change', function () {
    var n = quiz.querySelectorAll('input:checked').length, text = LEVELS[0][1];
    LEVELS.forEach(function (l) { if (n >= l[0]) text = l[1]; });
    out.textContent = '';
    out.appendChild(el('p', 'quiz-score', 'סימנת ' + n + ' מתוך 6'));
    out.appendChild(el('p', 'quiz-text', text));
    if (n > 0) {
      var row = el('p', 'cta-line'), go = el('a', 'btn go', 'התחל עכשיו'); go.href = '#start';
      var a = el('a', 'btn ghost wa', 'לדבר עם יורם על זה');
      a.dataset.src = 'בדיקה של דקה'; a.dataset.wa = 'היי יורם, עשיתי את הבדיקה באתר של מדריך התפקיד וסימנתי ' + n + ' מתוך 6. אשמח לדבר.';
      row.appendChild(go); row.appendChild(waLink(a)); out.appendChild(row);
    }
  });

  // "התחל עכשיו": חמש השאלות הראשונות של שאלון הפתיחה. בטלפון → הודעת וואטסאפ מוכנה (שום דבר לא נשלח עד שהגולש לוחץ "שלח").
  // במחשב, כשקבלת הטפסים פעילה → נשלח אלינו. הכותרות בהודעה קבועות: לפיהן המערכת שלנו מזהה את התשובות.
  var sf = $('#startForm'), sSend = $('#startSend'), sAlt = $('#startAlt'), sNote = $('#startNote'), sMsg = $('#startMsg'), sDone = $('#startDone');
  var LABELS = [['name', 'שם'], ['business', 'עסק'], ['phone', 'טלפון'], ['sells', 'מה העסק מוכר ולמי'], ['workers', 'כמה עובדים ומי עושה מה'], ['role', 'התפקיד'], ['solve', 'מה אני רוצה לפתור'], ['timing', 'מתי להתחיל']];
  var mode = 'wa';
  var fromDemo = /[?&]from=demo\b/.test(location.search); // הגיע מכפתור "התחל עכשיו" שבמדריך לדוגמה
  function fields() { var o = {}; LABELS.forEach(function (l) { o[l[0]] = sf.elements[l[0]].value.trim(); }); o.website = sf.elements.website.value; return o; }
  function startText(o) {
    var t = fromDemo ? 'היי יורם, קראתי את המדריך לדוגמה ומילאתי "התחל עכשיו" באתר של מדריך התפקיד.' : 'היי יורם, מילאתי "התחל עכשיו" באתר של מדריך התפקיד.';
    LABELS.forEach(function (l) { if (o[l[0]]) t += '\n' + l[1] + ': ' + o[l[0]]; });
    if (fromDemo) t += '\nמקור: אחרי המדריך לדוגמה';
    return t;
  }
  function startWa() {
    var o = fields();
    if (!o.name) { sMsg.textContent = 'חסר שם.'; sf.elements.name.focus(); return; }
    sMsg.textContent = ''; window.open(wa(startText(o)), '_blank', 'noopener');
  }
  function startForm() {
    var o = fields();
    if (!o.name) { sMsg.textContent = 'חסר שם.'; sf.elements.name.focus(); return; }
    if (!phoneOk(o.phone)) { sMsg.textContent = 'חסר מספר טלפון, כדי שיורם יוכל לחזור אליך.'; sf.elements.phone.focus(); return; }
    o.source = fromDemo ? 'התחל עכשיו · אחרי המדריך לדוגמה' : 'התחל עכשיו'; sMsg.textContent = ''; sSend.disabled = sAlt.disabled = true;
    sendLead(o).then(function () { sf.hidden = true; sDone.hidden = false; sDone.focus(); })
      .catch(function () { sSend.disabled = sAlt.disabled = false; sMsg.textContent = 'השליחה לא הצליחה. אפשר לנסות שוב, או לשלוח בוואטסאפ.'; });
  }
  function setMode() {
    mode = formOn && !mobile ? 'form' : 'wa';
    sSend.textContent = mode === 'form' ? 'לשלוח ליורם' : 'לשלוח ליורם בוואטסאפ';
    sAlt.hidden = !formOn;
    sAlt.textContent = mode === 'form' ? 'לשלוח בוואטסאפ במקום' : 'לשלוח בלי וואטסאפ';
    sNote.textContent = mode === 'form' ? 'התשובות נשלחות אלינו ונשמרות רק כדי לחזור אליך ולהתחיל את התהליך.' : 'הכפתור פותח את הוואטסאפ שלך עם הודעה מוכנה. שום דבר לא נשלח בלי שתלחץ "שלח".';
  }
  sf.addEventListener('submit', function (e) { e.preventDefault(); (mode === 'form' ? startForm : startWa)(); });
  sAlt.addEventListener('click', function () { (mode === 'form' ? startWa : startForm)(); });

  // "לכתוב ליורם": במחשב, כפתור וואטסאפ פותח חלון קטן עם ההודעה של אותו כפתור, שם וטלפון.
  var dlg = $('#askDlg'), af = $('#askForm'), aMsg = $('#askMsg'), aWa = $('#askWa'), askSrc = '';
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a.wa');
    if (!a || mobile || !formOn || !dlg.showModal) return;
    e.preventDefault();
    askSrc = a.dataset.src || ''; af.reset(); aMsg.textContent = '';
    af.elements.note.value = a.dataset.wa.replace(/^היי יורם, /, '');
    aWa.href = wa(a.dataset.wa);
    Array.prototype.forEach.call(af.querySelectorAll('label, .cta-row, .note'), function (x) { x.hidden = false; });
    dlg.showModal(); af.elements.name.focus();
  });
  $('#askClose').addEventListener('click', function () { dlg.close(); });
  af.addEventListener('submit', function (e) {
    e.preventDefault();
    var o = { name: af.elements.name.value.trim(), phone: af.elements.phone.value.trim(), note: af.elements.note.value.trim(), website: af.elements.website.value, source: askSrc };
    if (!phoneOk(o.phone)) { aMsg.textContent = 'צריך מספר טלפון תקין, כדי שיורם יוכל לחזור אליך.'; af.elements.phone.focus(); return; }
    var bt = af.querySelector('button[type=submit]'); bt.disabled = true;
    sendLead(o).then(function () {
      Array.prototype.forEach.call(af.querySelectorAll('label, .note, .cta-row > :not(#askClose)'), function (x) { x.hidden = true; });
      bt.disabled = false; aMsg.textContent = 'קיבלנו, תודה. יורם יחזור אליך לטלפון שהשארת.'; aMsg.className = 'form-msg ok'; $('#askClose').focus();
    }).catch(function () { bt.disabled = false; aMsg.className = 'form-msg'; aMsg.textContent = 'השליחה לא הצליחה. אפשר לנסות שוב, או לפתוח וואטסאפ.'; });
  });
  dlg.addEventListener('close', function () { aMsg.className = 'form-msg'; Array.prototype.forEach.call(af.querySelectorAll('[hidden]'), function (x) { if (!x.classList.contains('hp')) x.hidden = false; }); });

  // מענה בדיבור: ההכתבה המובנית של הדפדפן (עברית). הכפתור מופיע רק בדפדפן שתומך בה. הקול לא מגיע אלינו.
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition, rec = null, recBtn = null;
  function stopRec() { if (rec) { try { rec.stop(); } catch (e) { /* כבר נעצר */ } } }
  if (SR) {
    $('#micHint').hidden = false;
    ['sells', 'workers', 'role', 'solve'].forEach(function (name) {
      var field = sf.elements[name], bt = el('button', 'mic', '🎙 הקלט');
      bt.type = 'button'; bt.setAttribute('aria-pressed', 'false'); bt.setAttribute('aria-label', 'לענות בדיבור על השאלה הזו');
      bt.addEventListener('click', function (e) {
        e.preventDefault();
        if (rec && recBtn === bt) { stopRec(); return; }
        stopRec();
        var r = new SR(); r.lang = 'he-IL'; r.continuous = true; r.interimResults = false;
        r.onresult = function (ev) {
          for (var i = ev.resultIndex; i < ev.results.length; i++) if (ev.results[i].isFinal) {
            var t = ev.results[i][0].transcript.trim(), max = +field.getAttribute('maxlength') || 600;
            if (t) { field.value = ((field.value.trim() ? field.value.trim() + ' ' : '') + t).slice(0, max); if (field._grow) field._grow(); }
          }
        };
        r.onerror = function (ev) { sMsg.textContent = ev.error === 'not-allowed' || ev.error === 'service-not-allowed' ? 'כדי להקליט צריך לאשר לדפדפן להשתמש במיקרופון. אפשר גם להקליד.' : (ev.error === 'no-speech' ? '' : 'ההקלטה לא הצליחה. אפשר לנסות שוב, או להקליד.'); };
        r.onend = function () { bt.classList.remove('on'); bt.textContent = '🎙 הקלט'; bt.setAttribute('aria-pressed', 'false'); if (rec === r) { rec = null; recBtn = null; } };
        try { r.start(); rec = r; recBtn = bt; sMsg.textContent = ''; bt.classList.add('on'); bt.textContent = '⏹ סיום'; bt.setAttribute('aria-pressed', 'true'); }
        catch (err) { sMsg.textContent = 'ההקלטה לא הצליחה. אפשר להקליד.'; }
      });
      field.parentNode.classList.add('has-mic'); field.parentNode.appendChild(bt);

    });
    sf.addEventListener('submit', stopRec);
  }

  // "הצעה לכל בעלי התפקידים": העסק, ולכל בעל תפקיד — התפקיד, מי עושה אותו והמטלות העיקריות. עד 12.
  // הכותרות בהודעת הוואטסאפ קבועות ("תפקיד 1", "מי עושה", "מטלות"): לפיהן המערכת שלנו מזהה אותן.
  var allF = $('#allForm'), allBox = $('#allRoles'), allAdd = $('#allAdd'), allSend = $('#allSend'), allAlt = $('#allAlt'), allNote = $('#allNote'), allMsg = $('#allMsg'), allDone = $('#allDone');
  var MAX_ROLES = 12, allMode = 'wa';
  function growBox(t) { var g = function () { t.style.height = 'auto'; t.style.height = (t.scrollHeight + 2) + 'px'; }; t.addEventListener('input', g); t.addEventListener('focus', g); }
  function field(label, node) { var l = el('label'); l.appendChild(el('span', null, label)); l.appendChild(node); return l; }
  function addRole(focus) {
    var n = allBox.children.length + 1;
    if (n > MAX_ROLES) return;
    var fs = el('fieldset', 'role-row'), top = el('div', 'role-top');
    var title = el('input'), holder = el('input'), tasks = el('textarea');
    title.maxLength = 80; title.placeholder = 'למשל: מזכירה'; title.dataset.k = 'title';
    holder.maxLength = 80; holder.placeholder = 'שם, או "אני"'; holder.dataset.k = 'holder';
    tasks.maxLength = 400; tasks.rows = 2; tasks.placeholder = 'מה הוא עושה בפועל, בכמה מילים'; tasks.dataset.k = 'tasks'; growBox(tasks);
    fs.appendChild(el('legend', null, 'בעל תפקיד ' + n));
    top.appendChild(field('התפקיד', title)); top.appendChild(field('מי עושה אותו', holder));
    fs.appendChild(top); fs.appendChild(field('המטלות העיקריות', tasks));
    allBox.appendChild(fs);
    allAdd.hidden = n >= MAX_ROLES;
    if (focus) title.focus();
  }
  function allData() {
    var roles = [];
    Array.prototype.forEach.call(allBox.children, function (fs) {
      var r = {}; Array.prototype.forEach.call(fs.querySelectorAll('[data-k]'), function (x) { r[x.dataset.k] = x.value.trim(); });
      if (r.title) roles.push(r);
    });
    return { name: allF.elements.name.value.trim(), business: allF.elements.business.value.trim(), phone: allF.elements.phone.value.trim(), sells: allF.elements.sells.value.trim(), website: allF.elements.website.value, roles: roles, source: 'הצעה לכל התפקידים' };
  }
  function allText(o) {
    var t = 'היי יורם, אשמח להצעה למדריך התפקיד לכל בעלי התפקידים בעסק.';
    [['name', 'שם'], ['business', 'עסק'], ['phone', 'טלפון'], ['sells', 'מה העסק מוכר ולמי']].forEach(function (l) { if (o[l[0]]) t += '\n' + l[1] + ': ' + o[l[0]]; });
    o.roles.forEach(function (r, i) { t += '\nתפקיד ' + (i + 1) + ': ' + r.title; if (r.holder) t += '\nמי עושה: ' + r.holder; if (r.tasks) t += '\nמטלות: ' + r.tasks; });
    return t + '\nמקור: ' + o.source;
  }
  function allCheck(o, needPhone) {
    if (!o.roles.length) { allMsg.textContent = 'צריך לפחות בעל תפקיד אחד: שם התפקיד.'; allBox.querySelector('input').focus(); return false; }
    if (!o.name) { allMsg.textContent = 'חסר שם.'; allF.elements.name.focus(); return false; }
    if (needPhone && !phoneOk(o.phone)) { allMsg.textContent = 'חסר מספר טלפון, כדי שיורם יוכל לחזור אליך.'; allF.elements.phone.focus(); return false; }
    allMsg.textContent = ''; return true;
  }
  function allWa() { var o = allData(); if (allCheck(o, false)) window.open(wa(allText(o)), '_blank', 'noopener'); }
  function allPost() {
    var o = allData();
    if (!allCheck(o, true)) return;
    allSend.disabled = allAlt.disabled = true;
    sendLead(o).then(function () { allF.hidden = true; allDone.hidden = false; allDone.focus(); })
      .catch(function () { allSend.disabled = allAlt.disabled = false; allMsg.textContent = 'השליחה לא הצליחה. אפשר לנסות שוב, או לשלוח בוואטסאפ.'; });
  }
  function setAll() {
    allMode = formOn && !mobile ? 'form' : 'wa';
    allSend.textContent = allMode === 'form' ? 'לקבל הצעה לכל בעלי התפקידים' : 'לשלוח ליורם בוואטסאפ ולקבל הצעה';
    allAlt.hidden = !formOn;
    allAlt.textContent = allMode === 'form' ? 'לשלוח בוואטסאפ במקום' : 'לשלוח בלי וואטסאפ';
    allNote.textContent = allMode === 'form' ? 'מה שכתבת נשלח אלינו ונשמר רק כדי להכין לך את ההצעה ולחזור אליך.' : 'הכפתור פותח את הוואטסאפ שלך עם הודעה מוכנה. שום דבר לא נשלח בלי שתלחץ "שלח".';
  }
  addRole(); addRole(); addRole();
  allAdd.addEventListener('click', function () { addRole(true); });
  allF.addEventListener('submit', function (e) { e.preventDefault(); (allMode === 'form' ? allPost : allWa)(); });
  allAlt.addEventListener('click', function () { (allMode === 'form' ? allWa : allPost)(); });

  setMode(); setAll();
  if (window.fetch) fetch(API).then(function (r) { return r.ok ? r.json() : {}; }).then(function (j) { formOn = !!j.ok; setMode(); setAll(); }).catch(function () {});

  // מחשבון עלות עובד שלא נקלט — לפי Gallup (חצי עד פי שניים משכר שנתי) והמחקר שמצוטט בכלכליסט (3 משכורות)
  var sal = $('#salary'), cout = $('#calc-out');
  var nis = function (n) { return Math.round(n).toLocaleString('he-IL') + ' ₪'; };
  function calc() {
    var m = Math.min(100000, Math.max(0, Number(sal.value) || 0));
    cout.textContent = '';
    var rows = [['לפי המחקר של הרווארד (3 משכורות)', nis(m * 3)], ['לפי Gallup (חצי שנה עד שנתיים של שכר)', nis(m * 6) + ' עד ' + nis(m * 24)], ['מדריך לתפקיד, פעם אחת', '2,900 ₪ + מע"מ']];
    rows.forEach(function (r, i) {
      var p = el('p', i === 2 ? 'calc-row ours' : 'calc-row'); p.appendChild(el('span', null, r[0])); p.appendChild(el('b', null, r[1])); cout.appendChild(p);
    });
  }
  // כפתור מתחת למחשבון: הפתיח כולל את השכר שהוזן.
  var ccta = $('#calc-cta'), cgo = el('a', 'btn go', 'התחל עכשיו'), cwa = el('a', 'btn ghost wa', 'לדבר עם יורם על החישוב');
  cgo.href = '#start'; cwa.dataset.src = 'המחשבון'; ccta.appendChild(cgo); ccta.appendChild(cwa);
  function calcCta() { cwa.dataset.wa = 'היי יורם, עשיתי את החישוב באתר של מדריך התפקיד (שכר של ' + nis(Number(sal.value) || 0) + '). אשמח לדבר.'; waLink(cwa); }
  sal.addEventListener('input', function () { calc(); calcCta(); }); calc(); calcCta();
})();

// חץ חזרה לראש העמוד: מופיע אחרי גלילה של מסך אחד בערך
(function () {
  var b = document.getElementById('toTop');
  if (!b) return;
  var show = function () { b.hidden = window.scrollY < 600; };
  window.addEventListener('scroll', show, { passive: true }); show();
})();

// מי שמגיע מעמוד אחר עם קישור לקטע (למשל "התחל עכשיו" במדריך לדוגמה) נוחת ישר על הקטע, בלי גלילה איטית שלפעמים לא קורית.
(function () {
  function land() {
    var id = decodeURIComponent(location.hash.slice(1)), t = id && document.getElementById(id);
    if (t && Math.abs(t.getBoundingClientRect().top) > 150) t.scrollIntoView({ behavior: 'instant', block: 'start' });
  }
  if (location.hash.length > 1) { window.addEventListener('load', function () { setTimeout(land, 120); }); }
})();

// כל תיבת כתיבה גדלה עם הטקסט במקום לגלול בתוכה (יורם, 06/12/2026)
(function () {
  var all = document.querySelectorAll('.start-form textarea, dialog.ask textarea');
  Array.prototype.forEach.call(all, function (t) {
    var grow = function () { t.style.height = 'auto'; t.style.height = (t.scrollHeight + 2) + 'px'; };
    t._grow = grow; t.addEventListener('input', grow); t.addEventListener('focus', grow);
  });
  window.addEventListener('resize', function () { Array.prototype.forEach.call(all, function (t) { if (t.value) t._grow(); }); });
})();
