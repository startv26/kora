/* كورة — مباريات و نتائج كرة القدم. البيانات من ESPN (واجهة مجانية بلا مفتاح). */
(function () {
  'use strict';

  var TZ = 'Africa/Casablanca';
  var API = 'https://site.api.espn.com/apis/site/v2/sports/soccer/all/scoreboard?dates=';
  var LS_F = 'kora.followed.v1', LS_N = 'kora.notify.v1', LS_NOT = 'kora.notified.v1';

  var DAYS = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  var MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'ماي', 'يونيو', 'يوليوز', 'غشت', 'شتنبر', 'أكتوبر', 'نونبر', 'دجنبر'];

  var LEAGUE_AR = {
    'English Premier League': 'الدوري الإنجليزي الممتاز',
    'EFL Championship': 'دوري البطولة الإنجليزية',
    'EFL League One': 'الدوري الإنجليزي — الدرجة الأولى',
    'EFL League Two': 'الدوري الإنجليزي — الدرجة الثانية',
    'National League': 'الدوري الإنجليزي — الدرجة الخامسة',
    'Spanish LALIGA': 'الدوري الإسباني',
    'Spanish LALIGA 2': 'الدرجة الثانية الإسبانية',
    'Italian Serie A': 'الدوري الإيطالي',
    'Italian Serie B': 'الدرجة الثانية الإيطالية',
    'German Bundesliga': 'الدوري الألماني',
    'German 2. Bundesliga': 'الدرجة الثانية الألمانية',
    'French Ligue 1': 'الدوري الفرنسي',
    'French Ligue 2': 'الدرجة الثانية الفرنسية',
    'UEFA Champions League': 'دوري أبطال أوروبا',
    'UEFA Europa League': 'الدوري الأوروبي',
    'UEFA Conference League': 'دوري المؤتمر الأوروبي',
    'UEFA Nations League': 'دوري الأمم الأوروبية',
    'UEFA European Championship': 'كأس أوروبا',
    'FIFA World Cup': 'كأس العالم',
    'Dutch Eredivisie': 'الدوري الهولندي',
    'Portuguese Primeira Liga': 'الدوري البرتغالي',
    'Turkish Super Lig': 'الدوري التركي',
    'SPFL Premiership': 'الدوري الاسكتلندي',
    'Scottish Premiership': 'الدوري الاسكتلندي',
    'SPFL Championship': 'دوري اسكتلندا — الدرجة الأولى',
    'Belgian Pro League': 'الدوري البلجيكي',
    'Austrian Bundesliga': 'الدوري النمساوي',
    'Swiss Super League': 'الدوري السويسري',
    'Greek Super League': 'الدوري اليوناني',
    'Russian Premier League': 'الدوري الروسي',
    'Saudi Pro League': 'الدوري السعودي',
    'Mexican Liga BBVA MX': 'الدوري المكسيكي',
    'Argentine Liga Profesional de Fútbol': 'الدوري الأرجنتيني',
    'Brazilian Serie A': 'الدوري البرازيلي',
    'Brazilian Serie B': 'الدرجة الثانية البرازيلية',
    'Japanese J.League': 'الدوري الياباني',
    'Australian A-League Men': 'الدوري الأسترالي',
    'South African Premiership': 'الدوري الجنوب إفريقي',
    'American Major League Soccer': 'الدوري الأمريكي',
    'Club Friendly': 'ماتشات ودية',
    'Copa Libertadores': 'كوبا ليبرتادوريس',
    'CONCACAF Champions Cup': 'أبطال الكونكاكاف'
  };

  var ORDER = Object.keys(LEAGUE_AR);

  var TEAM_AR = {
    'Real Madrid': 'ريال مدريد', 'FC Barcelona': 'برشلونة', 'Barcelona': 'برشلونة',
    'Atlético Madrid': 'أتلتيكو مدريد', 'Atletico Madrid': 'أتلتيكو مدريد', 'Sevilla': 'إشبيلية',
    'Real Betis': 'ريال بيتيس', 'Real Sociedad': 'ريال سوسييداد', 'Valencia': 'فالنسيا',
    'Villarreal': 'فياريال', 'Athletic Club': 'أتلتيك بلباو', 'Celta Vigo': 'سيلتا فيغو',
    'Getafe': 'خيتافي', 'Osasuna': 'أوساسونا', 'Mallorca': 'مايوركا', 'Girona': 'خيرونا',
    'Espanyol': 'إسبانيول', 'Rayo Vallecano': 'رايو فاييكانو', 'Alaves': 'ألافيس',
    'Levante': 'ليفانتي', 'Elche': 'إلتشي', 'Real Oviedo': 'ريال أوفييدو',
    'Manchester City': 'مانشستر سيتي', 'Manchester United': 'مانشستر يونايتد', 'Liverpool': 'ليفربول',
    'Arsenal': 'أرسنال', 'Chelsea': 'تشيلسي', 'Tottenham Hotspur': 'توتنهام',
    'Newcastle United': 'نيوكاسل يونايتد', 'Aston Villa': 'أستون فيلا', 'Everton': 'إيفرتون',
    'West Ham United': 'وست هام', 'Brighton & Hove Albion': 'برايتون', 'Crystal Palace': 'كريستال بالاس',
    'Fulham': 'فولهام', 'Brentford': 'برينتفورد', 'Nottingham Forest': 'نوتنغهام فورست',
    'Wolverhampton Wanderers': 'وولفرهامبتون', 'AFC Bournemouth': 'بورنموث', 'Burnley': 'بيرنلي',
    'Leeds United': 'ليدز يونايتد', 'Sunderland': 'سندرلاند', 'Ipswich Town': 'إيبسويتش',
    'Hull City': 'هال سيتي', 'Leicester City': 'ليستر سيتي', 'Southampton': 'ساوثهامبتون',
    'Inter Milan': 'إنتر ميلان', 'AC Milan': 'ميلان', 'Juventus': 'يوفنتوس', 'Napoli': 'نابولي',
    'Roma': 'روما', 'Lazio': 'لاتسيو', 'Atalanta': 'أتالانتا', 'Fiorentina': 'فيورنتينا',
    'Bologna': 'بولونيا', 'Torino': 'تورينو', 'Udinese': 'أودينيزي', 'Genoa': 'جنوى',
    'Como': 'كومو', 'Cagliari': 'كالياري', 'Parma': 'بارما', 'Lecce': 'ليتشي',
    'Sassuolo': 'ساسولو', 'Cremonese': 'كريمونيزي', 'Pisa': 'بيزا', 'Hellas Verona': 'هيلاس فيرونا',
    'Bayern Munich': 'بايرن ميونخ', 'Borussia Dortmund': 'بوروسيا دورتموند',
    'Bayer Leverkusen': 'باير ليفركوزن', 'RB Leipzig': 'لايبزيغ',
    'Eintracht Frankfurt': 'أينتراخت فرانكفورت', 'VfB Stuttgart': 'شتوتغارت',
    'Wolfsburg': 'فولفسبورغ', 'Freiburg': 'فرايبورغ', 'Werder Bremen': 'فيردر بريمن',
    'Hoffenheim': 'هوفنهايم', 'Mainz': 'ماينز', 'Augsburg': 'أوغسبورغ',
    'Union Berlin': 'يونيون برلين', 'Borussia Mönchengladbach': 'بوروسيا مونشنغلادباخ',
    'Hamburg': 'هامبورغ', 'Cologne': 'كولن', 'St. Pauli': 'سانت باولي', 'Heidenheim': 'هايدنهايم',
    'Paris Saint-Germain': 'باريس سان جيرمان', 'Marseille': 'مارسيليا', 'Monaco': 'موناكو',
    'Lyon': 'ليون', 'Lille': 'ليل', 'Nice': 'نيس', 'Lens': 'لانس', 'Rennes': 'رين',
    'Strasbourg': 'ستراسبورغ', 'Nantes': 'نانت', 'Toulouse': 'تولوز', 'Brest': 'بريست',
    'Auxerre': 'أوكسير', 'Angers': 'أنجيه', 'Le Havre': 'لوهافر', 'Lorient': 'لوريان', 'Metz': 'ميتز',
    'Benfica': 'بنفيكا', 'FC Porto': 'بورتو', 'Sporting CP': 'سبورتينغ لشبونة', 'Braga': 'براغا',
    'Ajax': 'أياكس', 'PSV': 'بي إس في', 'Feyenoord': 'فينورد', 'AZ Alkmaar': 'ألكمار',
    'Celtic': 'سلتيك', 'Rangers': 'رينجرز', 'Olympiacos': 'أولمبياكوس',
    'Panathinaikos': 'باناثينايكوس', 'AEK Athens': 'أيك أثينا', 'Galatasaray': 'غلطة سراي',
    'Fenerbahçe': 'فنربخشة', 'Besiktas': 'بشكتاش', 'Club Brugge': 'كلوب بروج',
    'Anderlecht': 'أندرلخت', 'Red Bull Salzburg': 'سالزبورغ', 'Shakhtar Donetsk': 'شاختار',
    'Al Nassr': 'النصر السعودي', 'Al Hilal': 'الهلال السعودي', 'Al Ittihad': 'الاتحاد السعودي',
    'Al Ahly': 'الأهلي المصري', 'Zamalek': 'الزمالك', 'Raja Casablanca': 'الرجاء البيضاوي',
    'Wydad Casablanca': 'الوداد البيضاوي', 'FAR Rabat': 'الجيش الملكي', 'Al Wasl': 'الوصل',
    'Al Ain': 'العين', 'Espérance': 'الترجي', 'Inter Miami': 'إنتر ميامي',
    'LA Galaxy': 'لوس أنجلوس غالاكسي', 'LAFC': 'لوس أنجلوس', 'Club América': 'أمريكا',
    'Cruz Azul': 'كروز أزول', 'Pumas': 'بوماس', 'Chivas': 'غوادالاخارا',
    'Boca Juniors': 'بوكا جونيورز', 'River Plate': 'ريفر بليت', 'Flamengo': 'فلامينغو',
    'Palmeiras': 'بالميراس', 'Corinthians': 'كورينثيانز', 'São Paulo': 'ساو باولو',
    'Santos': 'سانتوس', 'Botafogo': 'بوتافوغو', 'Fluminense': 'فلومينينسي', 'Grêmio': 'غريميو',
    'Internacional': 'إنترناسيونال', 'Vasco da Gama': 'فاسكو دا غاما', 'Cruzeiro': 'كروزيرو',
    'Atlético Mineiro': 'أتلتيكو مينيرو', 'Bahia': 'باهيا', 'Fortaleza': 'فورتاليزا',
    'Fluminense FC': 'فلومينينسي'
  };

  var state = {
    sel: '', followed: [], notify: false, notified: {},
    raw: {}, fetched: {}, inflight: {}, probed: {}, events: {}, loading: true, failed: false, lastUpdate: 0
  };

  /* ---------- storage ---------- */
  function lsGet(k, def) {
    try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : def; } catch (e) { return def; }
  }
  function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

  /* ---------- dates ---------- */
  /* توقيت المغرب: UTC+1، و كيرجع UTC+0 ف رمضان. الجدول محسوب من قاعدة بيانات المناطق الزمنية (2026-2032)
     باش ما نعولوش على بيانات التوقيت اللي فالمتصفح. */
  var MA_OFF = [["2026-01-01T00:00Z",1],["2026-02-15T02:00Z",0],["2026-03-22T02:00Z",1],["2027-02-07T02:00Z",0],["2027-03-14T02:00Z",1],["2028-01-23T02:00Z",0],["2028-03-05T02:00Z",1],["2029-01-14T02:00Z",0],["2029-02-18T02:00Z",1],["2029-12-30T02:00Z",0],["2030-02-10T02:00Z",1],["2030-12-22T02:00Z",0],["2031-01-26T02:00Z",1],["2031-12-14T02:00Z",0],["2032-01-18T02:00Z",1],["2032-11-28T02:00Z",0]];
  var MA_OFF_MS = MA_OFF.map(function (r) { return [Date.parse(r[0]), r[1]]; });
  function offsetAt(ms) {
    var o = null;
    for (var i = 0; i < MA_OFF_MS.length; i++) { if (ms >= MA_OFF_MS[i][0]) o = MA_OFF_MS[i][1]; else break; }
    return o === null ? 1 : o;
  }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function partsLocal(ms) {
    var d = new Date(ms + offsetAt(ms) * 3600000);
    return { y: d.getUTCFullYear(), mo: d.getUTCMonth(), da: d.getUTCDate(), hh: d.getUTCHours(), mm: d.getUTCMinutes(), wd: d.getUTCDay() };
  }
  function localKey(d) { var p = partsLocal(d.getTime()); return p.y + '-' + pad2(p.mo + 1) + '-' + pad2(p.da); }
  function localTime(iso) { try { var p = partsLocal(new Date(iso).getTime()); return pad2(p.hh) + ':' + pad2(p.mm); } catch (e) { return '--:--'; } }
  function keyDate(k) { var a = k.split('-'); return new Date(Date.UTC(+a[0], +a[1] - 1, +a[2], 12)); }
  function keyAdd(k, n) {
    var d = keyDate(k); d.setUTCDate(d.getUTCDate() + n);
    return d.toISOString().slice(0, 10);
  }
  function todayKey() { return localKey(new Date()); }
  function dayLabel(k) { return DAYS[keyDate(k).getUTCDay()]; }
  function niceDate(k) {
    var d = keyDate(k);
    return dayLabel(k) + ' ' + d.getUTCDate() + ' ' + MONTHS[d.getUTCMonth()] + ' ' + d.getUTCFullYear();
  }
  function stripKeys() {
    var t = todayKey(), out = [];
    for (var i = -1; i <= 5; i++) out.push(keyAdd(t, i));
    return out;
  }

  /* ---------- utils ---------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function teamAr(name) {
    var n = String(name || '').trim();
    if (TEAM_AR[n]) return TEAM_AR[n];
    var m = n.replace(/\s+(FC|AFC|CF|SC|AC|BK|IF)$/i, '').trim();
    if (TEAM_AR[m]) return TEAM_AR[m];
    var m2 = n.replace(/^FC\s+/i, '').trim();
    if (TEAM_AR[m2]) return TEAM_AR[m2];
    return n;
  }
  function leagueAr(name) {
    var n = String(name || '').trim();
    return LEAGUE_AR[n] || n || 'بطولات أخرى';
  }
  function leagueRank(name) {
    var i = ORDER.indexOf(String(name || '').trim());
    return i < 0 ? 999 : i;
  }

  /* ---------- data ---------- */
  function teamObj(x) {
    var t = (x && x.team) || {};
    return {
      id: String(t.id || ''),
      name: String(t.displayName || t.name || '').trim(),
      logo: t.logo || '',
      score: (x && x.score != null) ? String(x.score) : '',
      winner: !!(x && x.winner)
    };
  }
  function parseEvent(ev) {
    var c = (ev.competitions && ev.competitions[0]) || {};
    var comps = c.competitors || [];
    var home = null, away = null;
    for (var i = 0; i < comps.length; i++) {
      if (comps[i].homeAway === 'home') home = comps[i];
      else if (comps[i].homeAway === 'away') away = comps[i];
    }
    if (!home) home = comps[0];
    if (!away) away = comps[1];
    var st = ((c.status || ev.status || {}).type) || {};
    var cst = c.status || {};
    return {
      id: String(ev.id || ''),
      kick: ev.date,
      lk: localKey(new Date(ev.date)),
      league: String(c.altGameNote || '').replace(/,\s*[^,]*$/, '').trim() || 'بطولات أخرى',
      state: st.state || 'pre',
      detail: st.shortDetail || st.detail || '',
      desc: st.description || '',
      clock: cst.displayClock || '',
      home: teamObj(home),
      away: teamObj(away),
      venue: (c.venue || {}).fullName || ''
    };
  }

  function one(usDate) {
    return fetch(API + String(usDate).replace(/-/g, ''), { cache: 'no-store' }).then(function (r) {
      if (!r.ok) throw new Error('http ' + r.status);
      return r.json();
    }).then(function (j) { return (j && j.events) || []; });
  }
  function fetchUs(usDate, force) {
    if (!force && state.raw[usDate]) return Promise.resolve(state.raw[usDate]);
    if (state.inflight[usDate]) return state.inflight[usDate];
    var wait = function (ms) { return new Promise(function (res) { setTimeout(res, ms); }); };
    var p = one(usDate).catch(function (e1) {
      state.lastErr = String(e1 && e1.message || e1);
      return wait(900).then(function () { return one(usDate); });
    }).catch(function (e2) {
      state.lastErr = String(e2 && e2.message || e2);
      return wait(2500).then(function () { return one(usDate); });
    }).then(function (evs) {
      state.raw[usDate] = evs;
      state.fetched[usDate] = true;
      return evs;
    }).catch(function () {
      if (!state.raw[usDate]) state.raw[usDate] = [];
      return state.raw[usDate];
    }).then(function (v) { delete state.inflight[usDate]; return v; });
    state.inflight[usDate] = p;
    return p;
  }

  function regroup() {
    var map = {}, seen = {};
    for (var us in state.raw) {
      var arr = state.raw[us] || [];
      for (var i = 0; i < arr.length; i++) {
        var e = parseEvent(arr[i]);
        if (!e.id || seen[e.id]) continue;
        seen[e.id] = 1;
        (map[e.lk] = map[e.lk] || []).push(e);
      }
    }
    for (var k in map) map[k].sort(function (a, b) { return new Date(a.kick) - new Date(b.kick); });
    state.events = map;
  }

  function usDatesFor(keys) {
    var s = {}, out = [];
    for (var i = 0; i < keys.length; i++) {
      var a = keyAdd(keys[i], -1), b = keys[i];
      if (!s[a]) { s[a] = 1; out.push(a); }
      if (!s[b]) { s[b] = 1; out.push(b); }
    }
    return out;
  }

  function loadAround(key) {
    var need = usDatesFor([key]);
    var fresh = need.filter(function (d) { return !state.fetched[d]; });
    if (!fresh.length) { regroup(); state.loading = false; render(); return Promise.resolve(); }
    state.loading = true;
    render();
    return Promise.all(fresh.map(function (d) { return fetchUs(d, false); })).then(function (res) {
      var total = 0;
      for (var i = 0; i < res.length; i++) total += (res[i] || []).length;
      state.failed = total === 0;
      state.loading = false;
      state.lastUpdate = Date.now();
      regroup();
      render();
      checkReminders();
      if (!(state.events[key] || []).length && !state.probed[key]) {
        state.probed[key] = true;
        var more = [keyAdd(key, 1), keyAdd(key, 2), keyAdd(key, 3)];
        Promise.all(more.map(function (d) { return fetchUs(d, false); })).then(function () { regroup(); render(); });
      }
    });
  }

  function refreshToday() {
    var t = todayKey();
    var need = [keyAdd(t, -1), t];
    return Promise.all(need.map(function (d) { return fetchUs(d, true); })).then(function () {
      state.lastUpdate = Date.now();
      regroup();
      render();
      checkReminders();
    });
  }

  /* ---------- following ---------- */
  function isFollowed(id) {
    for (var i = 0; i < state.followed.length; i++) if (state.followed[i].id === String(id)) return true;
    return false;
  }
  function toggleFollow(t) {
    if (isFollowed(t.id)) state.followed = state.followed.filter(function (f) { return f.id !== String(t.id); });
    else state.followed.push({ id: String(t.id), name: t.name, logo: t.logo });
    lsSet(LS_F, state.followed);
    render();
  }
  function teamMatches(id, key) {
    var arr = state.events[key] || [], out = [];
    for (var i = 0; i < arr.length; i++) if (arr[i].home.id === String(id) || arr[i].away.id === String(id)) out.push(arr[i]);
    return out;
  }
  function nextMatch(id) {
    var keys = stripKeys(), now = Date.now() - 3 * 3600 * 1000;
    for (var i = 0; i < keys.length; i++) {
      var ms = teamMatches(id, keys[i]);
      for (var j = 0; j < ms.length; j++) if (new Date(ms[j].kick).getTime() >= now) return { m: ms[j], k: keys[i] };
    }
    return null;
  }

  /* ---------- render ---------- */
  var el = {};
  function $(id) { return document.getElementById(id); }

  function render() {
    renderHeader();
    renderDates();
    renderPinned();
    renderList();
    renderSheet();
  }

  function renderHeader() {
    var t = todayKey();
    el.todayLine.textContent = niceDate(t) + ' · بتوقيت الدار البيضاء';
  }

  function renderDates() {
    var keys = stripKeys(), t = todayKey(), html = '';
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i], n = (state.events[k] || []).length;
      var dw = k === t ? 'اليوم' : (k === keyAdd(t, -1) ? 'أمس' : dayLabel(k));
      var d = keyDate(k);
      html += '<button class="dchip' + (k === state.sel ? ' sel' : '') + (k === t ? ' today' : '') + '" data-date="' + k + '">' +
        '<span class="dw">' + esc(dw) + '</span>' +
        '<span class="dn">' + d.getUTCDate() + ' ' + MONTHS[d.getUTCMonth()] + '</span>' +
        '<span class="cnt">' + (!state.fetched[keyAdd(k, -1)] && !state.fetched[k] ? '' : (n ? n + ' ماتش' : 'بلا ماتشات')) + '</span>' +
        '</button>';
    }
    el.dates.innerHTML = html;
  }

  function statusText(e) {
    var d = (e.detail || e.desc || '').toLowerCase();
    if (d.indexOf('postpon') >= 0) return 'مؤجل';
    if (d.indexOf('cancel') >= 0) return 'ملغى';
    if (d.indexOf('suspend') >= 0) return 'موقوف';
    if (d.indexOf('ft') >= 0 || d.indexOf('full time') >= 0 || d.indexOf('final') >= 0) return 'انتهى';
    if (d.indexOf('tbd') >= 0) return 'الوقت ما تحددش';
    return e.detail || 'انتهى';
  }

  function teamRow(t, e, showScore) {
    var on = isFollowed(t.id);
    var cls = 't-row';
    if (showScore && e.state === 'post') { if (t.winner) cls += ' win'; else if (e.home.winner || e.away.winner) cls += ' lose'; }
    return '<div class="' + cls + '">' +
      (t.logo ? '<img src="' + esc(t.logo) + '" alt="" loading="lazy" onerror="this.style.visibility=\'hidden\'">' : '<img alt="" style="visibility:hidden">') +
      '<span class="tn">' + esc(teamAr(t.name)) + '</span>' +
      (showScore ? '<span class="sc">' + esc(t.score) + '</span>' : '') +
      '<button class="star' + (on ? ' on' : '') + '" data-tid="' + esc(t.id) + '" data-tn="' + esc(t.name) + '" data-tl="' + esc(t.logo) + '" aria-label="تبع الفريق">' + (on ? '★' : '☆') + '</button>' +
      '</div>';
  }

  function matchCard(e, opts) {
    opts = opts || {};
    var live = e.state === 'in';
    var side;
    if (live) side = '<span class="badge live"><span class="pulse"></span>' + esc(e.detail || 'مباشر') + '</span>';
    else if (e.state === 'post') side = '<span class="badge ' + (statusText(e) === 'انتهى' ? 'ft' : 'off') + '">' + esc(statusText(e)) + '</span>';
    else side = '<div class="m-time">' + esc(localTime(e.kick)) + '</div>';
    var showScore = e.state === 'in' || e.state === 'post';
    var fol = isFollowed(e.home.id) || isFollowed(e.away.id);
    return '<div class="m' + (fol ? ' fol' : '') + '" data-mid="' + esc(e.id) + '">' +
      '<div class="m-side">' + side + (opts.day ? '<span class="badge">' + esc(dayLabel(e.lk)) + '</span>' : '') + '</div>' +
      '<div class="m-teams">' + teamRow(e.home, e, showScore) + teamRow(e.away, e, showScore) + '</div>' +
      '</div>';
  }

  function renderPinned() {
    var html = '', i;
    if (!state.followed.length) {
      html = '<div class="empty"><div class="big">★</div>ما زال ما تبعتش شي فريق.<br>دوس على النجمة حدا أي فريق باش يبان هنا فالأول.</div>';
      el.pinnedWrap.innerHTML = html;
      return;
    }
    html += '<div class="sec-h"><span class="bar"></span>الفرق اللي كتتبع<span class="n">' + state.followed.length + '</span></div>';
    for (i = 0; i < state.followed.length; i++) {
      var f = state.followed[i];
      var ms = teamMatches(f.id, state.sel);
      var pick = ms.length ? ms[0] : null;
      var label = ms.length ? '' : 'الجاي';
      if (!pick) {
        var nx = nextMatch(f.id);
        if (nx) { pick = nx.m; label = 'الجاي'; }
      }
      if (!pick) {
        html += '<div class="pin-card"><div class="pin-top">' +
          (f.logo ? '<img src="' + esc(f.logo) + '" alt="" style="width:16px;height:16px;object-fit:contain">' : '') +
          '<span>' + esc(teamAr(f.name)) + '</span><span class="pin-next">ما كايناش ماتشات قريبة</span></div></div>';
        continue;
      }
      html += '<div class="pin-card"><div class="pin-top">' +
        (f.logo ? '<img src="' + esc(f.logo) + '" alt="" style="width:16px;height:16px;object-fit:contain">' : '') +
        '<span>' + esc(teamAr(f.name)) + '</span>' +
        '<span class="pin-next">' + esc(label ? label + ' · ' + niceDate(pick.lk) : leagueAr(pick.league)) + '</span></div>' +
        matchCard(pick) + '</div>';
    }
    el.pinnedWrap.innerHTML = html;
  }

  function renderList() {
    var key = state.sel;
    if (state.loading) {
      var sk = '';
      for (var s = 0; s < 4; s++) sk += '<div class="skel"></div>';
      el.list.innerHTML = sk;
      return;
    }
    var evs = state.events[key] || [];
    if (!evs.length) {
      var nextDay = null, keys = stripKeys();
      for (var i = 0; i < keys.length; i++) {
        if (keys[i] > key && (state.events[keys[i]] || []).length) { nextDay = keys[i]; break; }
      }
      el.list.innerHTML = '<div class="empty"><div class="big">📅</div>' +
        (state.failed ? 'ما قدرناش نجيبو البيانات. تحقق من الإنترنت و دوس على ↻.' : 'ما كايناش ماتشات فهاد النهار.') +
        (nextDay ? '<br><button class="btn" data-goto="' + nextDay + '">شوف ' + esc(niceDate(nextDay)) + '</button>' : '') +
        '</div>';
      return;
    }
    var groups = {};
    for (var j = 0; j < evs.length; j++) {
      var e = evs[j];
      var g = e.league;
      (groups[g] = groups[g] || []).push(e);
    }
    var names = Object.keys(groups).sort(function (a, b) {
      var ra = leagueRank(a), rb = leagueRank(b);
      if (ra !== rb) return ra - rb;
      return a < b ? -1 : 1;
    });
    var html = '<div class="sec-h"><span class="bar"></span>ماتشات ' + esc(key === todayKey() ? 'اليوم' : niceDate(key)) + '<span class="n">' + evs.length + ' ماتش</span></div>';
    for (var n = 0; n < names.length; n++) {
      var list = groups[names[n]];
      html += '<div class="lgroup"><div class="lhead"><span class="flag">⚽</span><span>' + esc(leagueAr(names[n])) + '</span><span class="cnt">' + list.length + '</span></div><div class="lbody">';
      for (var q = 0; q < list.length; q++) html += matchCard(list[q]);
      html += '</div></div>';
    }
    el.list.innerHTML = html;
  }

  function allTeams() {
    var map = {}, seen = {};
    for (var k in state.events) {
      var arr = state.events[k];
      for (var i = 0; i < arr.length; i++) {
        [arr[i].home, arr[i].away].forEach(function (t) {
          if (!t.id || seen[t.id]) return;
          seen[t.id] = 1;
          map[t.id] = t;
        });
      }
    }
    return map;
  }

  function renderSheet() {
    var html = '';
    if (!state.followed.length) html = '<div class="hint" style="padding:10px 0">ما زال ما تبعتش شي فريق.</div>';
    for (var i = 0; i < state.followed.length; i++) {
      var f = state.followed[i];
      html += '<div class="row">' + (f.logo ? '<img src="' + esc(f.logo) + '" alt="">' : '') +
        '<span class="nm">' + esc(teamAr(f.name)) + '</span>' +
        '<button class="del" data-unfollow="' + esc(f.id) + '">حيد</button></div>';
    }
    el.followList.innerHTML = html;
    el.swNotify.className = 'sw' + (state.notify ? ' on' : '');
    if (el.teamSearch.value.trim()) renderSearch(el.teamSearch.value.trim());
    else el.searchResults.innerHTML = '';
  }

  function renderSearch(q) {
    var teams = allTeams(), out = [], low = q.toLowerCase();
    for (var id in teams) {
      var t = teams[id];
      if (teamAr(t.name).toLowerCase().indexOf(low) >= 0 || t.name.toLowerCase().indexOf(low) >= 0) out.push(t);
    }
    out.sort(function (a, b) { return teamAr(a.name).localeCompare(teamAr(b.name), 'ar'); });
    var html = '';
    for (var i = 0; i < Math.min(out.length, 25); i++) {
      var t = out[i], on = isFollowed(t.id);
      html += '<div class="sr">' + (t.logo ? '<img src="' + esc(t.logo) + '" alt="" style="width:22px;height:22px;object-fit:contain">' : '') +
        '<span class="nm">' + esc(teamAr(t.name)) + '</span>' +
        '<button class="add" data-tid="' + esc(t.id) + '" data-tn="' + esc(t.name) + '" data-tl="' + esc(t.logo) + '">' + (on ? '✓ متبوع' : '+ تبع') + '</button></div>';
    }
    el.searchResults.innerHTML = html || '<div class="hint">ما لقيناش هاد الفريق فالماتشات القريبة.</div>';
  }

  /* ---------- reminders ---------- */
  function notifyPref() { return state.notify && ('Notification' in window) && Notification.permission === 'granted'; }

  function pushNotification(title, body, tag) {
    try {
      if (navigator.serviceWorker && navigator.serviceWorker.ready) {
        navigator.serviceWorker.ready.then(function (reg) {
          reg.showNotification(title, { body: body, tag: tag, icon: 'icon.svg', badge: 'icon.svg', dir: 'rtl', lang: 'ar' });
        }).catch(function () {});
      } else if (notifyPref()) {
        new Notification(title, { body: body, tag: tag, icon: 'icon.svg' });
      }
    } catch (e) {}
  }

  function showBanner(title, body) {
    el.banner.innerHTML = '<div class="bn"><span class="ic">🔔</span><div class="tx"><div class="t1">' + esc(title) + '</div><div class="t2">' + esc(body) + '</div></div><button class="x" data-closebanner="1">×</button></div>';
    el.banner.className = 'show';
    if (state.bannerTimer) clearTimeout(state.bannerTimer);
    state.bannerTimer = setTimeout(function () { el.banner.className = ''; }, 20000);
  }

  function matchTitle(e) {
    return teamAr(e.home.name) + ' × ' + teamAr(e.away.name);
  }

  function checkReminders() {
    var now = Date.now(), found = null;
    for (var k in state.events) {
      var arr = state.events[k];
      for (var i = 0; i < arr.length; i++) {
        var e = arr[i];
        if (!isFollowed(e.home.id) && !isFollowed(e.away.id)) continue;
        var diff = new Date(e.kick).getTime() - now;
        var k30 = e.id + ':30', kk = e.id + ':kick';
        if (diff > 0 && diff <= 30 * 60000 && !state.notified[k30]) {
          state.notified[k30] = now;
          found = { e: e, type: 'pre', mins: Math.max(1, Math.round(diff / 60000)) };
        } else if (diff <= 0 && diff > -5 * 60000 && !state.notified[kk]) {
          state.notified[kk] = now;
          found = { e: e, type: 'kick', mins: 0 };
        }
        if (found) break;
      }
      if (found) break;
    }
    if (!found) return null;
    lsSet(LS_NOT, state.notified);
    var title = found.type === 'pre' ? 'الماتش قريب يبدا' : 'الماتش بدا دابا';
    var body = matchTitle(found.e) + (found.type === 'pre'
      ? ' · كيبدا فـ ' + localTime(found.e.kick) + ' (باقي ' + found.mins + ' دقيقة)'
      : ' · ' + leagueAr(found.e.league));
    showBanner(title, body);
    if (notifyPref()) pushNotification(title, body, found.e.id);
    return found;
  }

  /* ---------- events ---------- */
  function bind() {
    el.dates.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-date]');
      if (!b) return;
      state.sel = b.getAttribute('data-date');
      render();
      loadAround(state.sel);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    document.addEventListener('click', function (ev) {
      var st = ev.target.closest('.star');
      if (st) {
        ev.preventDefault();
        toggleFollow({ id: st.getAttribute('data-tid'), name: st.getAttribute('data-tn'), logo: st.getAttribute('data-tl') });
        return;
      }
      var add = ev.target.closest('[data-tid].add');
      if (add) {
        toggleFollow({ id: add.getAttribute('data-tid'), name: add.getAttribute('data-tn'), logo: add.getAttribute('data-tl') });
        return;
      }
      var un = ev.target.closest('[data-unfollow]');
      if (un) {
        state.followed = state.followed.filter(function (f) { return f.id !== un.getAttribute('data-unfollow'); });
        lsSet(LS_F, state.followed);
        render();
        return;
      }
      var go = ev.target.closest('[data-goto]');
      if (go) { state.sel = go.getAttribute('data-goto'); render(); return; }
      if (ev.target.closest('[data-closebanner]')) { el.banner.className = ''; return; }
    });

    $('btnRefresh').addEventListener('click', function () {
      var b = this;
      b.classList.add('spin');
      refreshToday().then(function () { b.classList.remove('spin'); });
    });

    $('btnFollows').addEventListener('click', function () { el.sheet.className = 'show'; });
    $('sheetX').addEventListener('click', function () { el.sheet.className = ''; });
    el.sheet.addEventListener('click', function (ev) { if (ev.target === el.sheet) el.sheet.className = ''; });

    el.teamSearch.addEventListener('input', function () {
      var q = this.value.trim();
      if (!q) { el.searchResults.innerHTML = ''; return; }
      renderSearch(q);
    });

    el.swNotify.addEventListener('click', function () {
      if (state.notify) {
        state.notify = false; lsSet(LS_N, false); renderSheet(); return;
      }
      if (!('Notification' in window)) { showBanner('الإشعارات ما مدعوماش', 'هاد المتصفح ما كيدعمش الإشعارات.'); return; }
      Notification.requestPermission().then(function (p) {
        if (p === 'granted') { state.notify = true; lsSet(LS_N, true); renderSheet(); showBanner('التنبيهات مفتوحة', 'غادي نعلمك 30 دقيقة قبل ماتش ديال فريق كتتبع.'); }
        else { state.notify = false; lsSet(LS_N, false); renderSheet(); showBanner('المتصفح رفض الإشعارات', 'فعّل الإشعارات ديال هاد الموقع من إعدادات المتصفح.'); }
      }).catch(function () {});
    });
  }

  /* ---------- boot ---------- */
  function init() {
    el.dates = $('dates'); el.list = $('list'); el.pinnedWrap = $('pinnedWrap');
    el.todayLine = $('todayLine'); el.banner = $('banner'); el.sheet = $('sheet');
    el.followList = $('followList'); el.swNotify = $('swNotify');
    el.teamSearch = $('teamSearch'); el.searchResults = $('searchResults');

    state.followed = lsGet(LS_F, []) || [];
    state.notify = lsGet(LS_N, false) === true;
    state.notified = lsGet(LS_NOT, {}) || {};
    state.sel = todayKey();

    bind();
    render();
    loadAround(state.sel);

    setInterval(function () { refreshToday(); }, 60000);
    setInterval(function () { checkReminders(); }, 30000);

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('sw.js').catch(function () {});
    }
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible') { refreshToday(); }
    });
  }

  window.__kora = {
    state: state, checkReminders: checkReminders, refresh: refreshToday,
    follow: function (id, name, logo) { toggleFollow({ id: id, name: name, logo: logo || '' }); },
    testReminder: function (minsAhead) {
      var t = new Date(Date.now() + (minsAhead || 20) * 60000).toISOString();
      var e = { id: 'test-' + Date.now(), kick: t, lk: localKey(new Date(t)), league: 'Club Friendly', state: 'pre', detail: 'Scheduled', home: { id: '999001', name: 'Raja Casablanca', logo: '', score: '', winner: false }, away: { id: '999002', name: 'Wydad Casablanca', logo: '', score: '', winner: false } };
      state.events[localKey(new Date(t))] = (state.events[localKey(new Date(t))] || []).concat([e]);
      state.followed.push({ id: '999001', name: 'Raja Casablanca', logo: '' });
      render();
      return checkReminders();
    }
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
