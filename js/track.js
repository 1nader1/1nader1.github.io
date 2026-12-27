// Visit and click counters for the admin dashboard (+ Firebase Analytics)
(function () {
  try {
    if (localStorage.getItem('ns_admin') || !window.firebase) return;
    firebase.initializeApp({
      apiKey: 'AIzaSyBcLHUKj10kvaInR6Lu2Ofpi7to_-9UJx8',
      authDomain: 'nader-portfolio-dash.firebaseapp.com',
      projectId: 'nader-portfolio-dash',
      appId: '1:686716541023:web:2bfe2d17b3d37a694e23ea',
      measurementId: 'G-M4QYEML15Q'
    });
    const db = firebase.firestore();
    let ga = null;
    try { ga = firebase.analytics(); } catch (e) {}
    const add = fields => {
      const day = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Amman' });
      db.collection('stats').doc(day).set(fields, { merge: true }).catch(() => {});
    };
    const one = () => firebase.firestore.FieldValue.increment(1);
    if (!sessionStorage.getItem('ns_visit')) {
      sessionStorage.setItem('ns_visit', '1');
      add({ visits: one(), [innerWidth < 800 ? 'mobile' : 'desktop']: one() });
    }
    const click = name => {
      add({ clicks: one(), items: { [name]: one() } });
      if (ga) ga.logEvent('portfolio_click', { item: name });
    };
    document.addEventListener('click', e => {
      const row = e.target.closest('.filter-row');
      const m = row && /selectFilter\('(\w+)'\)/.exec(row.getAttribute('onclick') || '');
      if (m) return click((location.hash === '#/eng' ? 'eng' : 'design') + '_' + m[1]);
      const a = e.target.closest('a[href]');
      const link = a && /^mailto:|^tel:|github\.com|linkedin\.com|behance\.net|instagram\.com/.exec(a.href);
      if (link) click('link_' + link[0].replace(/:|\.com|\.net/g, ''));
    }, true);
  } catch (e) {}
})();
