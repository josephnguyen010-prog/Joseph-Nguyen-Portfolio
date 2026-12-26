// WeeWoo in the browser: app/views.py rewritten in JavaScript.
// Pages are ?page=..., rendered from the Flask app's own templates. The data lives in localStorage, so every
// tab shares it. Who is signed in lives in sessionStorage, so two tabs can be two different people.
window.WeeWooApp = (function () {
  "use strict";
  const KEY = "weewoo", SESSION_KEY = KEY + "-session", FLASH_KEY = KEY + "-flash", DRAFT_KEY = KEY + "-draft";
  const TABLES = Object.keys(window.WEEWOO_DATA);
  const ID = { agency: "agencyid", member: "memberid", alertincident: "alertid", responsegroup: "groupid",
    groupmember: "membershipid", message: "messageid", bulletin: "bulletinid", bulletinack: "ackid" };
  const ROLES = [
    [1, "Coordinator", "Runs alerts, groups, members and bulletins, and sees the charts."],
    [3, "Officer", "Messages their response groups and acknowledges bulletins."],
    [23, "Community partner", "Reads bulletins that coordinators share with the community."],
    [22, "Partner awaiting verification", "Has no access until a coordinator verifies the account."],
  ];

  // ---------------------------------------------------------------- Saved state

  function load(store, key) { try { return JSON.parse(window[store].getItem(key)); } catch (e) { return null; } }
  function save(store, key, value) { try { window[store].setItem(key, JSON.stringify(value)); return true; } catch (e) { return false; } }
  function drop(store, key) { try { window[store].removeItem(key); } catch (e) { /* storage is off */ } }
  function take(key) { const value = load("sessionStorage", key); drop("sessionStorage", key); return value; }

  // Each table, plus the next id for each. Read again before every action, because another tab may have changed it.
  let T, next, session;
  function open() {
    const saved = load("localStorage", KEY);
    const good = saved && saved.next && TABLES.every((t) => Array.isArray(saved[t]) && saved.next[t] > 0);
    T = good ? saved : JSON.parse(JSON.stringify(window.WEEWOO_DATA));
    if (!good) T.next = Object.fromEntries(TABLES.map((t) => [t, Math.max(...T[t].map((r) => r[ID[t]])) + 1]));
    next = T.next;
    session = load("sessionStorage", SESSION_KEY) || {};
  }
  const commit = () => save("localStorage", KEY, T);
  function insert(table, row) { const id = next[table]++; T[table].push({ [ID[table]]: id, ...row }); return id; }
  function flash(message) { save("sessionStorage", FLASH_KEY, [...(load("sessionStorage", FLASH_KEY) || []), message]); }
  function signOut() { session = {}; drop("sessionStorage", SESSION_KEY); }

  // ---------------------------------------------------------------- Helpers that stand in for MySQL

  const plain = (s) => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const collator = new Intl.Collator("en", { sensitivity: "base" });
  const by = (k) => (a, b) => (a[k] === b[k] ? 0 : a[k] == null ? -1 : b[k] == null ? 1 : typeof a[k] === "number" ? a[k] - b[k] : collator.compare(a[k], b[k]));
  const desc = (f) => (a, b) => f(b, a);
  const sorted = (list, ...keys) => [...list].sort((a, b) => { for (const k of keys) { const r = k(a, b); if (r) return r; } return 0; });
  const some = (list) => (list.length ? list : null);  // the templates treat an empty list as false
  const find = (table, id) => T[table].find((r) => r[ID[table]] === Number(id)) || null;
  const arg = (q, k, other = "") => (q.has(k) ? q.get(k) : other);
  const trimmed = (form, k) => (form.get(k) || "").trim();
  function like(keyword) {  // LIKE '%keyword%', where % and _ are wildcards and case and accents don't matter
    const pattern = plain(keyword).replace(/\\([\s\S])|[%_]|[.*+?^${}()|[\]\\]/g, (m, escaped) =>
      (m === "%" ? "[\\s\\S]*" : m === "_" ? "[\\s\\S]" : (escaped || m).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
    const re = new RegExp(pattern);
    return (value) => re.test(plain(value));
  }
  function now() {
    const d = new Date(), p = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`;
  }

  // ---------------------------------------------------------------- Shared lookups

  const isCoordinator = () => session.membertype === "Coordinator";
  const agencyName = (m) => { const a = m && find("agency", m.agencyid); return a ? a.agencyname : null; };
  const inGroup = (groupid, memberid) => T.groupmember.some((x) => x.groupid === Number(groupid) && x.memberid === memberid);
  const groupsOf = (memberid) => T.responsegroup.filter((g) => inGroup(g.groupid, memberid));
  const alertsOf = (memberid) => new Set(groupsOf(memberid).map((g) => g.alertid));
  const withAlert = (g) => { const a = find("alertincident", g.alertid); return { ...g, casenumber: a.casenumber, county: a.county }; };
  const canViewGroup = (groupid) => isCoordinator() || inGroup(groupid, session.memberid);
  const getAlerts = () => sorted(T.alertincident, by("casenumber"));
  const getAgencies = () => sorted(T.agency, by("agencyname"));
  const unverified = () => T.member.filter((m) => m.membertype === "Partner" && !m.verified && m.accountstatus === "Active").length;
  const ackOf = (bulletinid, memberid) => T.bulletinack.find((k) => k.bulletinid === bulletinid && k.memberid === memberid);
  function countUnread(memberid) {
    const mine = alertsOf(memberid);
    return T.bulletin.filter((b) => b.audience === "Internal" && b.bulletinstatus === "Active" && mine.has(b.alertid) && !ackOf(b.bulletinid, memberid)).length;
  }
  function getGroup(groupid) {
    const g = find("responsegroup", groupid);
    return g && { ...withAlert(g), createdbyname: find("member", g.createdby).fullname };
  }

  // Returns nothing if the page may be shown, otherwise what to show instead.
  function checkAccess(roles) {
    if (!session.memberid) { flash("Please sign in first."); return urlFor("login"); }
    const m = find("member", session.memberid);
    if (!m || m.accountstatus !== "Active") {
      signOut();
      flash("This account has been deactivated. Contact your coordinator.");
      return urlFor("login");
    }
    session.verified = m.verified;
    session.navcount = session.membertype === "Officer" ? countUnread(m.memberid) : isCoordinator() ? unverified() : 0;
    save("sessionStorage", SESSION_KEY, session);
    return roles.length && !roles.includes(session.membertype) ? NOT_ALLOWED : null;
  }
  const only = (roles, page) => (q) => checkAccess(roles) || page(q);
  const ANYONE = [], COORDINATOR = ["Coordinator"], POLICE = ["Coordinator", "Officer"];
  const NOT_FOUND = ["page-404.html", {}], NOT_ALLOWED = ["page-403.html", {}];

  // Flask shows a rejected form again with what was typed. Here that is kept for the page we go back to.
  function reject(endpoint, args, values) { save("sessionStorage", DRAFT_KEY, { endpoint, values: { ...values, error: true } }); return urlFor(endpoint, args); }
  function draft(endpoint) { const d = take(DRAFT_KEY); return d && d.endpoint === endpoint ? d.values : {}; }

  function urlFor(endpoint, args) {
    const q = new URLSearchParams();
    if (endpoint !== "index") q.set("page", endpoint);
    for (const [k, v] of Object.entries(args || {})) if (k !== "__keywords" && v !== null && v !== undefined) q.set(k, v);
    const s = q.toString();
    return s ? "?" + s : "./";
  }

  // ---------------------------------------------------------------- Searches

  function findMembers(q) {
    const match = like(arg(q, "keyword")), agencyid = arg(q, "agencyid"), type = arg(q, "membertype"), status = arg(q, "status");
    return sorted(T.member.filter((m) => (match(m.fullname) || match(m.email)) && (!agencyid || m.agencyid === Number(agencyid))
      && (!type || m.membertype === type) && (!status || m.accountstatus === status))
      .map((m) => ({ ...m, agencyname: agencyName(m) })), by("membertype"), by("fullname"));
  }
  function findGroups(q) {
    const match = like(arg(q, "name")), alertid = arg(q, "alertid"), county = arg(q, "county"), status = arg(q, "status");
    return sorted((isCoordinator() ? T.responsegroup : groupsOf(session.memberid)).map(withAlert)
      .filter((g) => match(g.groupname) && (!alertid || g.alertid === Number(alertid)) && (!county || g.county === county) && (!status || g.groupstatus === status)),
    by("groupstatus"), by("casenumber"), by("groupname"));
  }
  function getMessages(groupid, show) {
    const all = sorted(T.message.filter((m) => m.groupid === Number(groupid)), by("messageid"));
    const messages = (show ? all.slice(-show) : []).map((m) => { const s = find("member", m.senderid); return { ...m, sendername: s.fullname, sendertype: s.membertype }; });
    return { messages, total: all.length };
  }
  const readShow = (q) => (/^\d+$/.test(arg(q, "show", "20")) ? Number(arg(q, "show", "20")) : 20);

  // ---------------------------------------------------------------- Pages: each returns [template, values], or a string to redirect

  const pages = {
    index: only(ANYONE, () => {
      const me = session.memberid, stats = {}, values = { stats, groupData: "[]", officerData: "[]", groups: [], alerts: [] };
      const active = T.alertincident.filter((a) => a.alertstatus === "Active");
      if (isCoordinator()) {
        Object.assign(stats, { alerts: active.length, groups: T.responsegroup.filter((g) => g.groupstatus === "Active").length,
          bulletins: T.bulletin.filter((b) => b.bulletinstatus === "Active").length, unverified: unverified() });
        const open = new Set(active.map((a) => a.alertid));
        values.groupData = JSON.stringify(sorted(T.responsegroup.filter((g) => g.groupstatus === "Active" && open.has(g.alertid))
          .map((g) => ({ label: g.groupname, value: T.message.filter((m) => m.groupid === g.groupid && m.messagestatus === "Active").length })), desc(by("value"))));
        values.officerData = JSON.stringify(sorted(active, by("casenumber")).map((a) => {
          const ids = new Set(T.responsegroup.filter((g) => g.alertid === a.alertid).map((g) => g.groupid));
          return { label: a.casenumber, value: new Set(T.groupmember.filter((x) => ids.has(x.groupid)).map((x) => x.memberid)).size };
        }).filter((r) => r.value));
      }
      if (session.membertype === "Officer") {
        values.groups = sorted(groupsOf(me).map(withAlert), by("groupstatus"), by("groupname"));
        stats.unread = countUnread(me);
      }
      if (session.membertype !== "Partner") {
        const mine = alertsOf(me);
        values.alerts = sorted(active.filter((a) => isCoordinator() || mine.has(a.alertid)), desc(by("startedat")))
          .map((a) => ({ ...a, groupcount: T.responsegroup.filter((g) => g.alertid === a.alertid && g.groupstatus === "Active").length }));
      }
      return ["index.html", values];
    }),
    login: () => ["login.html", {
      storage: save("sessionStorage", KEY + "-check", 1) && save("localStorage", KEY + "-check", 1),
      roles: ROLES.map(([memberid, role, about]) => ({ memberid, role, about, fullname: find("member", memberid).fullname })),
      members: sorted(T.member, by("fullname")) }],
    logout() { signOut(); flash("You have signed out."); return urlFor("login"); },

    add_member: only(COORDINATOR, () => ["addMember.html", { agencies: getAgencies(), ...draft("add_member") }]),
    member_directory: only(COORDINATOR, () => ["memberDirectory.html", { members: findMembers(new URLSearchParams()), agencies: getAgencies() }]),
    edit_member: only(COORDINATOR, (q) => {
      if (!q.has("memberid")) { flash("Choose a member to edit from the Member Directory."); return urlFor("member_directory"); }
      const member = find("member", q.get("memberid"));
      if (!member) return NOT_FOUND;
      return ["editMember.html", { member, agencies: getAgencies(), fullname: member.fullname, email: member.email,
        agencyid: String(member.agencyid), membertype: member.membertype, ...draft("edit_member") }];
    }),
    member_chart: only(COORDINATOR, () => {
      const rows = sorted(T.agency.map((a) => ({ label: a.agencyname,
        value: T.member.filter((m) => m.agencyid === a.agencyid && m.membertype === "Officer" && m.accountstatus === "Active").length }))
        .filter((r) => r.value), desc(by("value")));
      return ["memberChart.html", { rows: some(rows), chartData: JSON.stringify(rows) }];
    }),

    new_group: only(COORDINATOR, () => ["newGroup.html", { alerts: getAlerts(), ...draft("new_group") }]),
    group_search: only(POLICE, () => ["groupSearch.html", { groups: findGroups(new URLSearchParams()), alerts: getAlerts() }]),
    group_details: only(POLICE, (q) => {
      if (!q.has("groupid")) { flash("Choose a group from Group Search to see its details."); return urlFor("group_search"); }
      const group = getGroup(q.get("groupid"));
      if (!group) return NOT_FOUND;
      if (!canViewGroup(group.groupid)) return NOT_ALLOWED;
      const officers = T.groupmember.filter((x) => x.groupid === group.groupid)
        .map((x) => { const m = find("member", x.memberid); return { memberid: m.memberid, fullname: m.fullname, agencyname: agencyName(m), joinedat: x.joinedat }; });
      const eligible = T.member.filter((m) => m.membertype === "Officer" && m.accountstatus === "Active" && !inGroup(group.groupid, m.memberid))
        .map((m) => ({ ...m, agencyname: agencyName(m) }));
      const order = [by("agencyname"), by("fullname")];
      return ["groupDetails.html", { group, officers: sorted(officers, ...order), eligible: sorted(eligible, ...order),
        groupname: group.groupname, description: group.description }];
    }),
    group_chart: only(COORDINATOR, () => {
      const all = T.responsegroup.map(withAlert);
      const count = (county, status) => all.filter((g) => g.county === county && g.groupstatus === status).length;
      const rows = [...new Set(all.map((g) => g.county))].sort(collator.compare)
        .map((county) => ({ county, active: count(county, "Active"), archived: count(county, "Archived") }));
      return ["groupChart.html", { rows: some(rows), categoryData: JSON.stringify(rows.map((r) => ({ label: r.county }))),
        activeData: JSON.stringify(rows.map((r) => ({ value: r.active }))), archivedData: JSON.stringify(rows.map((r) => ({ value: r.archived }))) }];
    }),

    conversation: only(POLICE, (q) => {
      if (!q.has("groupid")) { flash("Choose a group from Group Search to open its conversation."); return urlFor("group_search"); }
      const group = getGroup(q.get("groupid"));
      if (!group) return NOT_FOUND;
      if (!canViewGroup(group.groupid)) return NOT_ALLOWED;
      const show = readShow(q);
      return ["conversation.html", { group, show, ...getMessages(group.groupid, show) }];
    }),
    edit_message: only(POLICE, (q) => {
      if (!q.has("messageid")) {
        flash("Choose one of your messages in a conversation or in Message Search, then press Edit.");
        return urlFor("message_search");
      }
      const message = getOwnMessage(q.get("messageid"));
      return message ? ["editMessage.html", { message, body: message.body, ...draft("edit_message") }] : urlFor("message_search");
    }),
    message_search: only(POLICE, (q) => {
      const mine = isCoordinator() ? T.responsegroup : groupsOf(session.memberid);
      const groups = sorted(mine, by("groupname"));
      if (!q.has("keyword")) return ["messageSearch.html", { groups }];
      const keyword = q.get("keyword"), groupid = arg(q, "groupid"), startdate = arg(q, "startdate"), enddate = arg(q, "enddate");
      const match = like(keyword), visible = new Map(mine.map((g) => [g.groupid, g]));
      const results = T.message.filter((m) => m.messagestatus === "Active" && visible.has(m.groupid) && match(m.body)
        && (!groupid || m.groupid === Number(groupid)) && (!startdate || m.sentat.slice(0, 10) >= startdate) && (!enddate || m.sentat.slice(0, 10) <= enddate))
        .map((m) => { const g = visible.get(m.groupid); return { ...m, sendername: find("member", m.senderid).fullname, groupname: g.groupname, groupstatus: g.groupstatus }; });
      return ["messageSearch.html", { groups, results: sorted(results, desc(by("sentat"))), searched: true, keyword, groupid, startdate, enddate }];
    }),
    message_chart: only(COORDINATOR, (q) => {
      const alertid = arg(q, "alertid", "1"), days = {};
      for (const m of T.message) if (find("responsegroup", m.groupid).alertid === Number(alertid)) days[m.sentat.slice(0, 10)] = (days[m.sentat.slice(0, 10)] || 0) + 1;
      const rows = Object.keys(days).sort().map((label) => ({ label, value: days[label] }));
      return ["messageChart.html", { alerts: getAlerts(), alertid, rows: some(rows), chartData: JSON.stringify(rows) }];
    }),

    new_bulletin: only(COORDINATOR, () => ["newBulletin.html", { alerts: getAlerts(), ...draft("new_bulletin") }]),
    bulletin_board: only(ANYONE, (q) => {
      const me = session.memberid, mine = alertsOf(me), keyword = arg(q, "keyword"), alertid = arg(q, "alertid"), priority = arg(q, "priority"), status = arg(q, "status", "Active");
      const match = like(keyword);
      const maySee = { Coordinator: () => true, Officer: (b) => b.audience === "Community" || mine.has(b.alertid),
        Partner: (b) => session.verified && b.audience === "Community" }[session.membertype];
      const bulletins = T.bulletin.filter((b) => maySee(b) && (match(b.title) || match(b.details)) && (!alertid || b.alertid === Number(alertid))
        && (!priority || b.priority === priority) && (!status || b.bulletinstatus === status))
        .map((b) => { const ack = ackOf(b.bulletinid, me); return { ...b, casenumber: find("alertincident", b.alertid).casenumber, myack: ack ? ack.acknowledgedat : null,
          ackcount: T.bulletinack.filter((k) => k.bulletinid === b.bulletinid).length, assigned: groupsOf(me).filter((g) => g.alertid === b.alertid).length }; });
      return ["bulletinBoard.html", { bulletins: sorted(bulletins, by("bulletinstatus"), desc(by("priority")), desc(by("postedat"))),
        alerts: getAlerts(), keyword, alertid, priority, status }];
    }),
    edit_bulletin: only(COORDINATOR, (q) => {
      if (!q.has("bulletinid")) { flash("Choose an active bulletin on the Bulletin Board, then press Edit."); return urlFor("bulletin_board"); }
      const b = find("bulletin", q.get("bulletinid"));
      if (!b) return NOT_FOUND;
      if (b.bulletinstatus !== "Active") { flash("Archived bulletins cannot be changed."); return urlFor("bulletin_board"); }
      return ["editBulletin.html", { alerts: getAlerts(), bulletinid: b.bulletinid, alertid: String(b.alertid), title: b.title,
        details: b.details, priority: b.priority, audience: b.audience, ...draft("edit_bulletin") }];
    }),
    ack_chart: only(COORDINATOR, (q) => {
      const bulletinid = arg(q, "bulletinid", "1"), b = find("bulletin", bulletinid);
      const bulletins = sorted(T.bulletin.filter((x) => x.audience === "Internal")
        .map((x) => ({ ...x, casenumber: find("alertincident", x.alertid).casenumber })), by("casenumber"), by("postedat"));
      const officers = !b ? [] : T.member.filter((m) => m.membertype === "Officer" && m.accountstatus === "Active" && alertsOf(m.memberid).has(b.alertid));
      const rows = getAgencies().map((a) => {
        const team = officers.filter((m) => m.agencyid === a.agencyid), acknowledged = team.filter((m) => ackOf(b.bulletinid, m.memberid)).length;
        return { agency: a.agencyname, assigned: team.length, acknowledged, outstanding: team.length - acknowledged, rate: halfToEven(100 * acknowledged / team.length) };
      }).filter((r) => r.assigned);
      return ["ackChart.html", { bulletins, bulletinid, rows: some(rows), chartData: JSON.stringify(rows.map((r) => ({ label: r.agency, value: r.rate }))) }];
    }),
  };
  // Python rounds a half to the nearest even number.
  function halfToEven(n) { const r = Math.round(n); return n % 1 === 0.5 && r % 2 ? r - 1 : r; }

  // Parts of a page that its script loads on its own.
  const parts = {
    ajaxmembersearch: (q) => checkAccess(COORDINATOR) || ["includes/memberTable.html", { members: findMembers(q) }],
    ajaxgroupsearch: (q) => checkAccess(POLICE) || ["includes/groupTable.html", { groups: findGroups(q) }],
    ajaxmessages(q) {
      if (checkAccess(POLICE)) return urlFor("login");
      const group = getGroup(q.get("groupid"));
      if (!group || !canViewGroup(group.groupid)) return [null, "<p class='mb-3'>You no longer have access to this conversation.</p>"];
      return ["includes/messageList.html", { group, messages: getMessages(group.groupid, readShow(q)).messages }];
    },
  };

  // ---------------------------------------------------------------- Actions: what each form does, returning where to go next

  function checkMemberForm(f, memberid) {
    const before = (load("sessionStorage", FLASH_KEY) || []).length;
    if (!f.fullname) flash("Please enter a full name.");
    if (!f.email) flash("Please enter an email address.");
    else if (!f.email.includes("@") || !f.email.includes(".") || f.email.includes(" ")) flash("Please enter a valid email address.");
    else if (T.member.some((m) => plain(m.email) === plain(f.email) && m.memberid !== memberid)) flash("That email is already registered.");
    if (!["Coordinator", "Officer", "Partner"].includes(f.membertype)) flash("Please choose a member type.");
    if (f.membertype !== "Partner" && !find("agency", f.agencyid)) flash("Please choose an existing agency.");
    return (load("sessionStorage", FLASH_KEY) || []).length > before;
  }
  const readMember = (form) => ({ fullname: trimmed(form, "fullname"), email: trimmed(form, "email").toLowerCase(), agencyid: form.get("agencyid"), membertype: form.get("membertype") });
  const readBulletin = (form) => ({ alertid: form.get("alertid"), title: trimmed(form, "title"), details: trimmed(form, "details"), priority: form.get("priority"), audience: form.get("audience") });
  function checkBulletinForm(b) {
    const errors = [];
    if (!find("alertincident", b.alertid)) errors.push("Please choose an alert.");
    if (!b.title) errors.push("Please enter a title.");
    if (!b.details) errors.push("Please enter the bulletin text.");
    if (!["Normal", "Urgent"].includes(b.priority)) errors.push("Please choose a priority.");
    if (!["Internal", "Community"].includes(b.audience)) errors.push("Please choose an audience.");
    errors.forEach(flash);
    return errors.length > 0;
  }
  function getOwnMessage(messageid) {
    const m = find("message", messageid), g = m && find("responsegroup", m.groupid);
    if (!m) flash("That message does not exist.");
    else if (m.senderid !== session.memberid) flash("You can only change your own messages.");
    else if (m.messagestatus !== "Active" || g.groupstatus !== "Active") flash("That message can no longer be changed.");
    else return { ...m, sendername: find("member", m.senderid).fullname, groupname: g.groupname, groupstatus: g.groupstatus };
    return null;
  }

  const actions = {
    login_submit(form) {
      const m = find("member", form.get("memberid"));
      if (!m) return urlFor("login");
      if (m.accountstatus !== "Active") {
        flash("This account has been deactivated. Contact your coordinator.");
        return reject("login", {}, {});
      }
      session = { memberid: m.memberid, fullname: m.fullname, membertype: m.membertype, verified: m.verified };
      save("sessionStorage", SESSION_KEY, session);
      flash("Signed in as " + m.fullname + ".");
      return urlFor("index");
    },
    reset_demo() {
      drop("localStorage", KEY);
      open();
      signOut();
      flash("The sample data is back to how it started.");
      return urlFor("login");
    },

    add_member_submit: only(COORDINATOR, (form) => {
      const f = readMember(form);
      if (checkMemberForm(f, null)) return reject("add_member", {}, f);
      const partner = f.membertype === "Partner";
      insert("member", { agencyid: partner ? null : Number(f.agencyid), fullname: f.fullname, email: f.email, membertype: f.membertype, verified: partner ? 0 : 1, accountstatus: "Active" });
      flash("Member " + f.fullname + " has been added.");
      return urlFor("member_directory");
    }),
    edit_member_submit: only(COORDINATOR, (form) => {
      const m = find("member", form.get("memberid")), f = readMember(form);
      if (!m) return urlFor("edit_member", { memberid: form.get("memberid") });
      let error = checkMemberForm(f, m.memberid);
      if (m.memberid === session.memberid && f.membertype !== "Coordinator") { error = true; flash("You cannot remove your own coordinator role."); }
      if (error) return reject("edit_member", { memberid: m.memberid }, f);
      const partner = f.membertype === "Partner";
      const verified = !partner ? 1 : m.membertype === "Partner" ? m.verified : 0;
      Object.assign(m, { fullname: f.fullname, email: f.email, agencyid: partner ? null : Number(f.agencyid), membertype: f.membertype, verified });
      flash("Changes to " + f.fullname + " have been saved.");
      return urlFor("edit_member", { memberid: m.memberid });
    }),
    deactivate_member: only(COORDINATOR, (form) => {
      const m = find("member", form.get("memberid"));
      if (m && m.memberid === session.memberid) flash("You cannot deactivate your own account.");
      else {
        if (m) m.accountstatus = "Inactive";
        flash("The account has been deactivated. That member can no longer sign in.");
      }
      return urlFor("member_directory");
    }),
    verify_partner: only(COORDINATOR, (form) => {
      const m = find("member", form.get("memberid"));
      if (m && m.membertype === "Partner") m.verified = 1;
      flash("The partner is now verified and can view Community bulletins.");
      return urlFor("member_directory");
    }),

    new_group_submit: only(COORDINATOR, (form) => {
      const f = { alertid: form.get("alertid"), casenumber: trimmed(form, "casenumber").toUpperCase(), county: form.get("county"),
        startedat: form.get("startedat"), groupname: trimmed(form, "groupname"), description: trimmed(form, "description") };
      const errors = [];
      if (!f.groupname) errors.push("Please enter a group name.");
      if (f.alertid !== "new" && !find("alertincident", f.alertid)) errors.push("Please choose an alert or create a new one.");
      if (f.alertid === "new") {
        if (!f.casenumber) errors.push("Please enter a case number for the new alert.");
        else if (T.alertincident.some((a) => plain(a.casenumber) === plain(f.casenumber))) errors.push("Case number " + f.casenumber + " already exists. Choose it from the alert list.");
        if (!f.county) errors.push("Please choose the new alert's county.");
        if (!f.startedat) errors.push("Please enter the new alert's start time.");
      }
      if (errors.length) { errors.forEach(flash); return reject("new_group", {}, f); }
      let alertid = Number(f.alertid);
      if (f.alertid === "new") {
        alertid = insert("alertincident", { casenumber: f.casenumber, county: f.county, alertstatus: "Active", startedat: (f.startedat.replace("T", " ") + ":00").slice(0, 19), closedat: null });
        flash("Alert " + f.casenumber + " has been created.");
      }
      const groupid = insert("responsegroup", { alertid, groupname: f.groupname, description: f.description, groupstatus: "Active", createdby: session.memberid, createdat: now() });
      flash("Group " + f.groupname + " has been created. Add officers below.");
      return urlFor("group_details", { groupid });
    }),
    edit_group_submit: only(COORDINATOR, (form) => {
      const g = find("responsegroup", form.get("groupid")), groupname = trimmed(form, "groupname");
      if (g && g.groupstatus !== "Active") flash("Archived groups are read-only.");
      else if (g && !groupname) flash("Please enter a group name.");
      else if (g) { Object.assign(g, { groupname, description: trimmed(form, "description") }); flash("Group details have been saved."); }
      return urlFor("group_details", { groupid: form.get("groupid") });
    }),
    archive_group: only(COORDINATOR, (form) => {
      const g = find("responsegroup", form.get("groupid"));
      if (g) g.groupstatus = "Archived";
      flash("The group has been archived. Its messages are now read-only.");
      return urlFor("group_search");
    }),
    add_group_officer: only(COORDINATOR, (form) => {
      const g = find("responsegroup", form.get("groupid")), m = find("member", form.get("memberid"));
      if (g) {
        if (!m) flash("Please choose an officer.");
        else if (g.groupstatus !== "Active") flash("Officers can only be added to Active groups.");
        else if (inGroup(g.groupid, m.memberid)) flash("That officer is already assigned to this group.");
        else { insert("groupmember", { groupid: g.groupid, memberid: m.memberid, joinedat: now() }); flash("The officer has been added to the group."); }
      }
      return urlFor("group_details", { groupid: form.get("groupid") });
    }),
    remove_group_officer: only(COORDINATOR, (form) => {
      const groupid = Number(form.get("groupid")), memberid = Number(form.get("memberid"));
      T.groupmember = T.groupmember.filter((x) => x.groupid !== groupid || x.memberid !== memberid);
      flash("The officer has been removed from the group. Their earlier messages stay in the history.");
      return urlFor("group_details", { groupid });
    }),

    send_message: only(POLICE, (form) => {
      const g = find("responsegroup", form.get("groupid")), body = trimmed(form, "body");
      if (g && canViewGroup(g.groupid)) {
        if (g.groupstatus !== "Active") flash("This group is archived. New messages cannot be sent.");
        else if (!body) flash("Please type a message before sending.");
        else insert("message", { groupid: g.groupid, senderid: session.memberid, body, sentat: now(), editedat: null, messagestatus: "Active" });
      }
      return urlFor("conversation", { groupid: form.get("groupid") });  // that page says why if the group is missing or off limits
    }),
    edit_message_submit: only(POLICE, (form) => {
      const m = getOwnMessage(form.get("messageid")), body = trimmed(form, "body");
      if (!m) return urlFor("message_search");
      if (!body) {
        flash("A message cannot be blank. Use Delete to remove it.");
        return reject("edit_message", { messageid: m.messageid }, { body });
      }
      Object.assign(find("message", m.messageid), { body, editedat: now() });
      flash("Your message has been updated.");
      return urlFor("conversation", { groupid: m.groupid });
    }),
    delete_message: only(POLICE, (form) => {
      const m = getOwnMessage(form.get("messageid"));
      if (!m) return urlFor("message_search");
      find("message", m.messageid).messagestatus = "Deleted";
      flash("Your message has been removed.");
      return urlFor("conversation", { groupid: m.groupid });
    }),

    new_bulletin_submit: only(COORDINATOR, (form) => {
      const f = readBulletin(form);
      if (checkBulletinForm(f)) return reject("new_bulletin", {}, f);
      insert("bulletin", { ...f, alertid: Number(f.alertid), authorid: session.memberid, bulletinstatus: "Active", postedat: now() });
      flash("Bulletin posted to the " + f.audience + " board.");
      return urlFor("bulletin_board");
    }),
    edit_bulletin_submit: only(COORDINATOR, (form) => {
      const f = readBulletin(form), b = find("bulletin", form.get("bulletinid"));
      if (checkBulletinForm(f)) return reject("edit_bulletin", { bulletinid: form.get("bulletinid") }, f);
      if (b && b.bulletinstatus === "Active") Object.assign(b, f, { alertid: Number(f.alertid) });
      flash("The bulletin has been updated.");
      return urlFor("bulletin_board");
    }),
    archive_bulletin: only(COORDINATOR, (form) => {
      const b = find("bulletin", form.get("bulletinid"));
      if (b) b.bulletinstatus = "Archived";
      flash("The bulletin has been archived. Choose Status: Archived to find it again.");
      return urlFor("bulletin_board");
    }),
    acknowledge_bulletin: only(["Officer"], (form) => {
      const b = find("bulletin", form.get("bulletinid")), me = session.memberid;
      const earlier = b && ackOf(b.bulletinid, me);
      if (!b || b.audience !== "Internal" || b.bulletinstatus !== "Active" || !alertsOf(me).has(b.alertid)) flash("You are not eligible to acknowledge that bulletin.");
      else if (earlier) flash("You already acknowledged this bulletin on " + earlier.acknowledgedat + ".");
      else { insert("bulletinack", { bulletinid: b.bulletinid, memberid: me, acknowledgedat: now() }); flash("Bulletin acknowledged."); }
      return urlFor("bulletin_board");
    }),
  };

  // ---------------------------------------------------------------- Rendering

  const env = new nunjucks.Environment(null, { autoescape: true });
  env.addFilter("tojson", (v) => new nunjucks.runtime.SafeString(JSON.stringify(v)
    .replace(/[<>&'\u007f-\uffff]/g, (c) => "\\u" + c.charCodeAt(0).toString(16).padStart(4, "0"))));
  env.addGlobal("url_for", urlFor);
  function draw([template, values]) {
    const messages = template.startsWith("includes/") ? [] : take(FLASH_KEY) || [];
    return env.render(template, { ...values, session: { get: (k) => session[k] }, get_flashed_messages: () => some(messages) });
  }

  function render() {
    open();
    const page = new URLSearchParams(location.search).get("page") || "index";
    if (page === "index" && !session.memberid) { location.replace(urlFor("login")); return ""; }  // a first visit
    const result = Object.hasOwn(pages, page) ? pages[page](new URLSearchParams(location.search)) : NOT_FOUND;
    if (typeof result === "string") { location.replace(result); return ""; }
    if (page === "login" && draft("login").error) result[1].error = true;
    return draw(result);
  }

  // Stands in for window.fetch in the page scripts that reload part of a page.
  function fetchPart(url) {
    open();
    const [path, query] = url.replace(/^\//, "").split("?");
    const result = parts[path](new URLSearchParams(query));
    if (typeof result === "string") { location.assign(result); return new Promise(() => {}); }
    return Promise.resolve({ text: () => Promise.resolve(result[0] === null ? result[1] : draw(result)) });
  }

  // Forms work as they do in the Flask app, but are handled here instead of being sent anywhere.
  function onSubmit(e) {
    if (e.defaultPrevented) return;
    e.preventDefault();
    const form = e.target, page = new URLSearchParams(form.getAttribute("action").replace(/^[^?]*/, "")).get("page");
    const fields = new URLSearchParams([...new FormData(form)].filter(([, v]) => typeof v === "string"));
    if (form.method === "get") { location.assign(urlFor(page, Object.fromEntries(fields))); return; }
    open();
    const result = actions[page](fields);
    if (Array.isArray(result)) { location.assign(urlFor("index")); return; }  // not allowed for this role
    if (!commit()) flash("Your browser did not save that change. Its storage may be full or turned off.");
    location.assign(result === "./" ? location.pathname : location.pathname + result);
  }
  document.addEventListener("submit", onSubmit);

  return { render, fetch: fetchPart };
})();
