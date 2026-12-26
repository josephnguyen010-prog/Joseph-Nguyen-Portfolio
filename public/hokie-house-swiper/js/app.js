// Hokie House Swiper in the browser: app/views.py rewritten in JavaScript.
// Pages are ?page=..., rendered from the Flask app's own templates. Students, Swipes and House hunts
// are kept in this browser's localStorage; places come from the seed data and never change.
window.HokieApp = (function () {
  "use strict";
  const D = window.HOKIE_DATA;
  const KEY = "hokie-house-swiper", THEME_KEY = KEY + "-theme", FLASH_KEY = KEY + "-flash", DRAFT_KEY = KEY + "-draft";
  const COMMUTES = ["Walk to campus", "Bus route", "Car needed"];
  const HOME_TYPES = ["Apartment", "Townhouse", "House", "Duplex"];
  const THEMES = [["light", "Light"], ["dark", "Dark"], ["system", "System"]];
  const TABS = [["likes", "Likes"], ["deck", "Deck"], ["match", "Match"]];
  const MENU = [["complexes", "Complexes"], ["floor_plans", "Floor plans"], ["students", "Students"], ["settings", "Settings"]];
  const CAMPUS = { name: "the Drillfield", lat: 37.2273, lng: -80.4224 };

  // ---------------------------------------------------------------- Saved state

  function load(store, key) { try { return JSON.parse(window[store].getItem(key)); } catch (e) { return null; } }
  function save(store, key, value) { try { window[store].setItem(key, JSON.stringify(value)); } catch (e) { /* storage is off */ } }

  function fresh() {
    const s = D.start;
    return JSON.parse(JSON.stringify({ students: s.students, swipes: s.swipes, hunts: s.hunts, members: s.members, current: null,
      nextStudent: Math.max(...s.students.map((x) => x.student_id)) + 1, nextHunt: Math.max(...s.hunts.map((x) => x.hunt_id)) + 1 }));
  }
  const saved = load("localStorage", KEY);
  const S = saved && ["students", "swipes", "hunts", "members"].every((k) => Array.isArray(saved[k])) ? saved : fresh();
  const commit = () => save("localStorage", KEY, S);
  function flash(message, category) {
    const list = load("sessionStorage", FLASH_KEY) || [];
    list.push([category, message]);
    save("sessionStorage", FLASH_KEY, list);
  }
  function take(key) {
    const value = load("sessionStorage", key);
    try { sessionStorage.removeItem(key); } catch (e) { /* fine */ }
    return value;
  }

  // ---------------------------------------------------------------- Helpers

  const collator = new Intl.Collator("en", { sensitivity: "base" });
  const byText = (k) => (a, b) => collator.compare(a[k], b[k]);
  const byNum = (k) => (a, b) => a[k] - b[k];
  const sorted = (list, ...keys) => [...list].sort((a, b) => { for (const k of keys) { const r = k(a, b); if (r) return r; } return 0; });
  const some = (list) => (list.length ? list : null);  // the templates treat an empty list as false
  const wholeNumber = (raw) => (/^\d+$/.test(raw || "") ? Number(raw) : null);
  const length = (s) => Array.from(s).length;
  const joinNames = (n) => (n.length === 1 ? n[0] : n.slice(0, -1).join(", ") + " and " + n[n.length - 1]);

  const complexOf = Object.fromEntries(D.complexes.map((c) => [c.complex_id, c]));
  const amenityName = Object.fromEntries(D.amenities.map((a) => [a.amenity_id, a.name]));
  const PLANS = D.plans.map((p) => {
    const c = complexOf[p.complex_id];
    return { ...p, complex_name: c.name, address: c.address, commute: c.commute, home_type: c.home_type, lat: c.lat, lng: c.lng,
      amenities: p.amenity_ids.map((a) => amenityName[a]).join(", ") };
  });
  const planOf = Object.fromEntries(PLANS.map((p) => [p.floor_plan_id, p]));
  const CHEAPEST = [byNum("rent"), byText("complex_name"), byText("name")];
  const SORTS = { cheapest: CHEAPEST, priciest: [(a, b) => b.rent - a.rent, byText("complex_name"), byText("name")] };
  const readSort = (q) => (Object.hasOwn(SORTS, q.get("sort") || "") ? q.get("sort") : "cheapest");

  function milesBetween(lat1, lng1, lat2, lng2) {
    const rad = Math.PI / 180, p1 = lat1 * rad, p2 = lat2 * rad, dp = p2 - p1, dl = (lng2 - lng1) * rad;
    const h = Math.sin(dp / 2) ** 2 + Math.cos(p1) * Math.cos(p2) * Math.sin(dl / 2) ** 2;
    return 2 * 3958.8 * Math.asin(Math.sqrt(h));
  }
  const milesToCampus = (p) => (p.lat == null || p.lng == null ? null : milesBetween(CAMPUS.lat, CAMPUS.lng, p.lat, p.lng));
  function nearestStops(p) {
    return D.stops.map((s) => ({ s, d: milesBetween(p.lat, p.lng, s.lat, s.lng) })).filter((x) => x.d <= 0.5)
      .map(({ s, d }) => { const metres = Math.round(d * 1609.34); return { name: s.name, lat: s.lat, lng: s.lng, metres, minutes: Math.max(1, Math.round(metres / 80)) }; })
      .sort(byNum("metres")).slice(0, 3);
  }
  const money = (v) => "$" + v.toLocaleString("en-US", Number.isInteger(v) ? {} : { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  // ---------------------------------------------------------------- Students and Swipes

  const studentOf = (id) => S.students.find((s) => s.student_id === id) || null;
  const students = () => sorted(S.students, byText("display_name"));
  function currentStudent() {
    const me = studentOf(S.current) || students()[0] || null;
    S.current = me && me.student_id;
    return me;
  }
  const swipesOf = (id) => S.swipes.filter((w) => w.student_id === id);
  const likesOf = (id) => new Set(swipesOf(id).filter((w) => w.verdict === "Like").map((w) => w.floor_plan_id));
  const findSwipe = (sid, pid) => S.swipes.find((w) => w.student_id === sid && w.floor_plan_id === pid);
  const inCommon = (a, b) => { const mine = likesOf(a); return PLANS.filter((p) => mine.has(p.floor_plan_id) && likesOf(b).has(p.floor_plan_id)); };

  function nameErrors(name, id) {
    if (!name) return "Please enter a display name.";
    if (length(name) > 50) return "Display names must be 50 characters or fewer.";
    if (S.students.some((s) => s.student_id !== id && collator.compare(s.display_name, name) === 0)) {
      return `The display name "${name}" is already taken. Please choose another.`;
    }
    return null;
  }

  // Keep what was typed, so it can be corrected.
  function rejectName(error, name) { flash(error, "error"); save("sessionStorage", DRAFT_KEY, name); }

  // ---------------------------------------------------------------- Deck

  function readFilters(q) {
    const pick = (k, allowed) => (allowed.includes(q.get(k)) ? q.get(k) : "");
    const valid = D.amenities.map((a) => a.amenity_id);
    const rent = wholeNumber((q.get("max_rent") || "").trim()), beds = wholeNumber((q.get("beds") || "").trim());
    return {
      amenity: [...new Set(q.getAll("amenity").map(wholeNumber).filter((a) => valid.includes(a)))].sort((a, b) => a - b),
      commute: pick("commute", COMMUTES), home_type: pick("home_type", HOME_TYPES),
      max_rent: rent > 0 ? rent : null, beds: beds >= 1 && beds <= 6 ? beds : null, group: q.get("group") === "1" ? 1 : 0,
    };
  }
  const filtersActive = (f) => Object.values(f).some((v) => (Array.isArray(v) ? v.length : v));
  const filterArgs = (f) => Object.fromEntries(Object.entries(f).filter(([, v]) => (Array.isArray(v) ? v.length : v)));
  function unswiped(sid, f, fit) {
    const seen = new Set(swipesOf(sid).map((w) => w.floor_plan_id));
    return PLANS.filter((p) => !seen.has(p.floor_plan_id)
      && (f.amenity || []).every((a) => p.amenity_ids.includes(a))
      && (!f.commute || p.commute === f.commute) && (!f.home_type || p.home_type === f.home_type)
      && (!f.max_rent || p.rent <= f.max_rent) && (!f.beds || p.beds === f.beds)
      && (!fit || (p.beds >= fit.size && (fit.budget === null || p.rent <= fit.budget))));
  }

  // ---------------------------------------------------------------- House hunt

  function myHunt(sid) {
    const m = S.members.find((x) => x.student_id === sid);
    const hunt = m && S.hunts.find((h) => h.hunt_id === m.hunt_id);
    if (!hunt) return null;
    return { ...hunt, members: sorted(S.members.filter((x) => x.hunt_id === hunt.hunt_id)
      .map((x) => ({ ...studentOf(x.student_id), max_rent: x.max_rent })), byText("display_name")) };
  }
  function huntFit(hunt) {
    const budgets = hunt.members.map((m) => m.max_rent).filter((b) => b !== null);
    return { size: hunt.members.length, budget: budgets.length ? Math.min(...budgets) : null };
  }
  function huntVerdict(liked, passed, waiting, size) {
    if (liked.length === size) return ["Everyone Liked", "yes"];
    if (!passed.length) return ["Waiting on " + joinNames(waiting), "wait"];
    if (passed.length === 1) return [passed[0] + " passed", "one"];
    return ["Split", "split"];
  }
  function huntShortlist(hunt) {
    const size = hunt.members.length, list = [];
    for (const p of PLANS) {
      const names = { Like: [], Pass: [], none: [] };
      for (const m of hunt.members) { const w = findSwipe(m.student_id, p.floor_plan_id); names[w ? w.verdict : "none"].push(m.display_name); }
      if (!names.Like.length) continue;
      const [verdict, tone] = huntVerdict(names.Like, names.Pass, names.none, size);
      list.push({ ...p, liked: names.Like, passed: names.Pass, waiting: names.none, verdict, tone, too_small: p.beds < size });
    }
    return sorted(list, (a, b) => b.liked.length - a.liked.length, (a, b) => a.passed.length - b.passed.length, ...CHEAPEST);
  }
  function huntHoldouts(hunt, shortlist) {
    if (hunt.members.length < 3) return [];
    const counts = {};
    for (const p of shortlist) {
      if (p.passed.length === 1 && p.liked.length === hunt.members.length - 1) counts[p.passed[0]] = (counts[p.passed[0]] || 0) + 1;
    }
    return Object.entries(counts).filter(([, n]) => n >= 2).sort((a, b) => (a[0] < b[0] ? -1 : 1));
  }
  const freeStudents = () => students().filter((s) => !S.members.some((m) => m.student_id === s.student_id));

  // ---------------------------------------------------------------- Addresses

  const needsId = { complex_detail: "complex_id", student_edit: "student_id", student_delete: "student_id",
    likes_pass: "floor_plan_id", likes_like: "floor_plan_id", likes_undo: "floor_plan_id" };
  function urlFor(endpoint, ...rest) {
    const args = Object.assign({}, ...rest);
    const q = new URLSearchParams();
    if (endpoint !== "index") q.set("page", endpoint);
    for (const [k, v] of Object.entries(args)) {
      if (k === "__keywords" || v === null || v === undefined) continue;
      for (const one of Array.isArray(v) ? v : [v]) q.append(k === needsId[endpoint] ? "id" : k, one);
    }
    const s = q.toString();
    return s ? "?" + s : "./";
  }

  // ---------------------------------------------------------------- Pages: each returns [template, values], or a string to redirect

  const NOT_FOUND = ["page-404.html", {}];
  const idOf = (q) => wholeNumber(q.get("id"));
  const placeRows = () => D.complexes.map((c) => {
    const plans = sorted(PLANS.filter((p) => p.complex_id === c.complex_id), byNum("rent"));
    return { ...c, plans, plan_count: plans.length, from_rent: plans.length ? plans[0].rent : null, miles: milesToCampus(c) };
  });
  const needsStudent = (page) => (q) => (currentStudent() ? page(q, currentStudent()) : ["choose_student.html", {}]);

  const pages = {
    index() {
      const me = currentStudent();
      let mine = null, likes = [], roommates = [];
      if (me) {
        const others = S.students.filter((s) => s.student_id !== me.student_id)
          .map((s) => ({ ...s, in_common: inCommon(me.student_id, s.student_id).length }));
        const liked = likesOf(me.student_id);
        mine = { likes: liked.size, roommates: others.filter((o) => o.in_common).length };
        roommates = sorted(others, (a, b) => b.in_common - a.in_common, byText("display_name"));
        likes = sorted(PLANS.filter((p) => liked.has(p.floor_plan_id)), ...CHEAPEST).slice(0, 3);
      }
      return ["index.html", { mine, likes: some(likes), roommates: some(roommates),
        counts: { complexes: D.complexes.length, floor_plans: PLANS.length, students: S.students.length },
        cheapest: sorted(PLANS, ...CHEAPEST).slice(0, 3),
        commutes: COMMUTES.map((commute) => { const ps = PLANS.filter((p) => p.commute === commute);
          return { commute, plans: ps.length, from_rent: Math.min(...ps.map((p) => p.rent)) }; }).filter((c) => c.plans) }];
    },
    deck: needsStudent((q, me) => {
      const filters = readFilters(q), hunt = myHunt(me.student_id);
      const fit = hunt && filters.group ? huntFit(hunt) : null;
      if (!fit) filters.group = 0;
      let choices = unswiped(me.student_id, filters, fit);
      // For a group, places with exactly one bedroom each come first.
      if (fit && choices.some((p) => p.beds === fit.size)) choices = choices.filter((p) => p.beds === fit.size);
      const plan = choices[Math.floor(Math.random() * choices.length)] || null;
      return ["deck.html", { plan, filters, hunt, amenities: D.amenities, commutes: COMMUTES, home_types: HOME_TYPES,
        filtered_out: !plan && filtersActive(filters) && unswiped(me.student_id, {}).length > 0 }];
    }),
    likes: needsStudent((q, me) => {
      const show = q.get("show") === "passed" ? "passed" : "liked", sort = readSort(q), all = swipesOf(me.student_id);
      const count = (v) => all.filter((w) => w.verdict === v).length;
      const plans = all.filter((w) => w.verdict === (show === "liked" ? "Like" : "Pass")).map((w) => planOf[w.floor_plan_id]);
      return ["likes.html", { plans: some(sorted(plans, ...SORTS[sort])), show, sort, liked: count("Like"), passed: count("Pass") }];
    }),
    match: needsStudent((q, me) => {
      const sort = readSort(q);
      const others = students().filter((s) => s.student_id !== me.student_id).map((s) => {
        const shared = inCommon(me.student_id, s.student_id);
        return { ...s, in_common: shared.length, from_rent: shared.length ? Math.min(...shared.map((p) => p.rent)) : null };
      });
      let id = wholeNumber(q.get("with"));
      if (id === me.student_id) {
        flash("Choose another Student. A Roommate match compares two people.", "error");
        return urlFor("match");
      }
      if (id === null) {
        const best = others.reduce((a, b) => (a && a.in_common >= b.in_common ? a : b), null);
        if (best && best.in_common) id = best.student_id;
      }
      let other = null, plans = [];
      if (id !== null) {
        other = others.find((o) => o.student_id === id) || null;
        if (!other) return NOT_FOUND;
        plans = sorted(inCommon(me.student_id, id), ...SORTS[sort]);
      }
      return ["match.html", { others: some(others), other, plans: some(plans), sort }];
    }),
    group: needsStudent((q, me) => {
      const hunt = myHunt(me.student_id);
      if (!hunt) return ["group.html", { hunt: null, free: some(freeStudents().filter((s) => s.student_id !== me.student_id)) }];
      const shortlist = huntShortlist(hunt);
      return ["group.html", { hunt, fit: huntFit(hunt), shortlist: some(shortlist), holdouts: huntHoldouts(hunt, shortlist),
        mine: hunt.members.find((m) => m.student_id === me.student_id), free: some(freeStudents()) }];
    }),
    students: () => ["students.html", { students: students().map((s) => ({ ...s, likes: likesOf(s.student_id).size, swipes: swipesOf(s.student_id).length })) }],
    student_new: () => ["student_form.html", { name: take(DRAFT_KEY) || "", student: null }],
    student_edit(q) { const student = studentOf(idOf(q)); const draft = take(DRAFT_KEY);
      return student ? ["student_form.html", { name: draft === null ? student.display_name : draft, student }] : NOT_FOUND; },
    settings: () => ["settings.html", { themes: THEMES }],
    complexes() {
      const rows = sorted(placeRows(), (a, b) => COMMUTES.indexOf(a.commute) - COMMUTES.indexOf(b.commute), byText("name"));
      rows.forEach((c, i) => { c.starts_group = i === 0 || rows[i - 1].commute !== c.commute; });
      return ["complexes.html", { complexes: rows }];
    },
    complex_detail(q) {
      const complex = complexOf[idOf(q)];
      if (!complex) return NOT_FOUND;
      return ["complex_detail.html", { complex, plans: sorted(D.plans.filter((p) => p.complex_id === complex.complex_id), byNum("rent"), byText("name")) }];
    },
    floor_plans: () => ["floor_plans.html", { plans: sorted(PLANS, byText("complex_name"), byNum("rent")) }],
    map_view(q) {
      const rows = placeRows();
      const mapped = sorted(rows.filter((r) => r.miles !== null), byNum("miles"), byText("name"));
      const points = mapped.map((r) => ({ id: r.complex_id, name: r.name, lat: r.lat, lng: r.lng, stops: nearestStops(r), miles: Number(r.miles.toFixed(1)) }));
      const back = { likes: ["likes", "Likes"], deck: ["deck", "Deck"], match: ["match", "Match"], group: ["group", "House hunt"],
        home: ["index", "Home"], floor_plans: ["floor_plans", "Floor plans"], complexes: ["complexes", "Complexes"] };
      const from = q.get("from") || "", focus = wholeNumber(q.get("focus"));
      return ["map.html", { mapped, unmapped: some(sorted(rows.filter((r) => r.miles === null), byText("name"))), points, campus: CAMPUS,
        focus, focused: points.find((p) => p.id === focus) || null, back: Object.hasOwn(back, from) ? back[from] : null }];
    },
  };

  // ---------------------------------------------------------------- Actions: what each form does, returning where to go next

  function changeLike(from, to, words) {
    return (q, form) => {
      const me = currentStudent(), w = me && findSwipe(me.student_id, idOf(q));
      if (!w || (from && w.verdict !== from)) return urlFor("likes");
      const was = w.verdict, p = planOf[w.floor_plan_id];
      if (to) w.verdict = to; else S.swipes.splice(S.swipes.indexOf(w), 1);
      flash(words(`${p.complex_name} ${p.name}`), "success");
      const sort = readSort(form);
      return urlFor("likes", was === "Pass" ? { show: "passed" } : {}, sort !== "cheapest" ? { sort } : {});
    };
  }
  function flashMatch(me, plan) {
    const others = students().filter((s) => s.student_id !== me.student_id && likesOf(s.student_id).has(plan.floor_plan_id));
    if (!others.length) return;
    flash({ with: others[0].student_id, names: joinNames(others.map((o) => o.display_name)),
      initials: others.slice(0, 3).map((o) => [o.student_id % 5, Array.from(o.display_name)[0]]), plan: `${plan.complex_name} ${plan.name}` }, "match");
  }
  const removeEmptyHunts = () => { S.hunts = S.hunts.filter((h) => S.members.some((m) => m.hunt_id === h.hunt_id)); };
  // House hunt actions need a hunt; without one, back to the page that starts one.
  const inHunt = (action) => (q, form) => {
    const me = currentStudent(), hunt = me && myHunt(me.student_id);
    if (hunt) action(form, me, hunt);
    return urlFor("group");
  };

  const actions = {
    swipe(q, form) {
      const me = currentStudent(), plan = planOf[wholeNumber(form.get("floor_plan_id"))], verdict = form.get("verdict");
      if (me && plan && ["Like", "Pass"].includes(verdict)) {
        const w = findSwipe(me.student_id, plan.floor_plan_id);
        if (w) w.verdict = verdict; else S.swipes.push({ student_id: me.student_id, floor_plan_id: plan.floor_plan_id, verdict });
        if (verdict === "Like") flashMatch(me, plan);
      }
      return urlFor("deck", filterArgs(readFilters(form)));
    },
    reset_swipes() {
      const id = currentStudent().student_id, passes = swipesOf(id).filter((w) => w.verdict === "Pass").length;
      if (!passes) { flash("You have no Passes to reset.", "info"); return urlFor("deck"); }
      S.swipes = S.swipes.filter((w) => w.student_id !== id || w.verdict !== "Pass");
      flash(`Reset ${passes} Passes. Those Floor plans are back in your deck; your Likes are still on your Likes page.`, "success");
      return urlFor("deck");
    },
    settings_reset() {
      const me = currentStudent(), n = swipesOf(me.student_id).length;
      S.swipes = S.swipes.filter((w) => w.student_id !== me.student_id);
      if (n) flash(`Started over: cleared ${n} Swipes for ${me.display_name}. Every Floor plan is back in the deck.`, "success");
      else flash(`${me.display_name} has no Likes or Passes to reset.`, "info");
      return urlFor("settings");
    },
    settings_appearance(q, form) {
      if (THEMES.some(([v]) => v === form.get("theme"))) save("localStorage", THEME_KEY, form.get("theme"));
      return urlFor("settings");
    },
    likes_pass: changeLike("Like", "Pass", (p) => `Moved ${p} to Passed.`),
    likes_like: changeLike("Pass", "Like", (p) => `Moved ${p} to Liked.`),
    likes_undo: changeLike(null, null, (p) => `${p} is back in your deck.`),
    choose_current_student(q, form) {
      const s = studentOf(wholeNumber(form.get("student_id")));
      if (s) { S.current = s.student_id; flash(`Now swiping as ${s.display_name}.`, "success"); }
      else flash("Please choose a Student from the list.", "error");
      const next = form.get("next") || "";
      return next.startsWith("?") ? next : "./";
    },
    student_new(q, form) {
      const name = (form.get("display_name") || "").trim(), error = nameErrors(name);
      if (error) { rejectName(error, name); return urlFor("student_new"); }
      S.students.push({ student_id: S.nextStudent++, display_name: name });
      flash(`Welcome, ${name}!`, "success");
      return urlFor("students");
    },
    student_edit(q, form) {
      const s = studentOf(idOf(q)), name = (form.get("display_name") || "").trim();
      if (!s) return urlFor("students");
      const error = nameErrors(name, s.student_id);
      if (error) { rejectName(error, name); return urlFor("student_edit", { student_id: s.student_id }); }
      s.display_name = name;
      flash(`Renamed to ${name}.`, "success");
      return urlFor("students");
    },
    student_delete(q) {
      const s = studentOf(idOf(q));
      if (!s) return urlFor("students");
      const others = (x) => x.student_id !== s.student_id;
      S.students = S.students.filter(others); S.swipes = S.swipes.filter(others); S.members = S.members.filter(others);
      removeEmptyHunts();
      flash(`Deleted ${s.display_name} and their Swipes.`, "success");
      return urlFor("students");
    },
    group_create(q, form) {
      const me = currentStudent(), name = (form.get("name") || "").trim();
      const ids = [...new Set(form.getAll("member").map(wholeNumber))].filter((i) => i !== me.student_id).sort((a, b) => a - b);
      let error = null;
      if (myHunt(me.student_id)) error = "You're already in a House hunt. Leave it to start another.";
      else if (!name) error = "Please give your House hunt a name.";
      else if (length(name) > 50) error = "House hunt names must be 50 characters or fewer.";
      else if (!ids.every((i) => freeStudents().some((s) => s.student_id === i))) error = "Please choose roommates from the list.";
      if (error) { flash(error, "error"); return urlFor("group"); }
      const hunt_id = S.nextHunt++;
      S.hunts.push({ hunt_id, name });
      for (const student_id of [me.student_id, ...ids]) S.members.push({ student_id, hunt_id, max_rent: null });
      flash(`Started ${name}.`, "success");
      return urlFor("group");
    },
    group_add: inHunt((form, me, hunt) => {
      const s = freeStudents().find((x) => x.student_id === wholeNumber(form.get("student_id")));
      if (!s) { flash("Please choose a roommate from the list.", "error"); return; }
      S.members.push({ student_id: s.student_id, hunt_id: hunt.hunt_id, max_rent: null });
      flash(`Added ${s.display_name}.`, "success");
    }),
    group_budget: inHunt((form, me) => {
      const raw = (form.get("max_rent") || "").trim(), n = wholeNumber(raw);
      if (raw && !(n > 0 && n <= 10000)) { flash("Enter your budget in whole dollars, or leave it blank.", "error"); return; }
      S.members.find((m) => m.student_id === me.student_id).max_rent = raw ? n : null;
      flash(raw ? "Saved your budget. Only you can see it." : "Cleared your budget.", "success");
    }),
    group_leave: inHunt((form, me, hunt) => {
      S.members = S.members.filter((m) => m.student_id !== me.student_id);
      removeEmptyHunts();
      flash(`You left ${hunt.name}.`, "success");
    }),
    group_remove: inHunt((form, me, hunt) => {
      const m = hunt.members.find((x) => x.student_id === wholeNumber(form.get("student_id")));
      if (!m || m.student_id === me.student_id) { flash("Please choose someone else in your House hunt.", "error"); return; }
      S.members = S.members.filter((x) => x.student_id !== m.student_id);
      flash(`Removed ${m.display_name} from ${hunt.name}.`, "success");
    }),
    group_delete: inHunt((form, me, hunt) => {
      S.members = S.members.filter((m) => m.hunt_id !== hunt.hunt_id);
      removeEmptyHunts();
      flash(`Deleted ${hunt.name}.`, "success");
    }),
  };

  // ---------------------------------------------------------------- Rendering

  const SECTION_OF = [["deck", "deck"], ["likes", "likes"], ["match", "match"], ["group", "match"], ["complex", "complexes"],
    ["floor_plan", "floor_plans"], ["student", "students"], ["settings", "settings"]];
  function endpointOf(q) {
    const page = q.get("page");
    if (page) return Object.hasOwn(pages, page) ? page : null;
    return q.has("focus") ? "map_view" : "index";  // map.js shortens the address to ?focus=
  }

  function makeEnv() {
    const env = new nunjucks.Environment(null, { autoescape: true });
    env.addFilter("money", money);
    env.addFilter("baths", String);
    env.addFilter("distance", (p) => { const d = milesToCampus(p); return d === null ? "" : d.toFixed(1) + " mi"; });
    env.addFilter("format", (f, v) => Number(v).toFixed(Number(/^%\.(\d)f$/.exec(f)[1])));
    env.addFilter("head", (v, n) => (typeof v === "string" ? Array.from(v).slice(0, n).join("") : v.slice(0, n)));
    env.addFilter("tojson", (v) => new nunjucks.runtime.SafeString(JSON.stringify(v)
      .replace(/[<>&'\u007f-\uffff]/g, (c) => "\\u" + c.charCodeAt(0).toString(16).padStart(4, "0"))));
    env.addGlobal("url_for", urlFor);
    env.addGlobal("asset", (p) => p + "?v=" + window.HOKIE_VERSION);
    env.addGlobal("plan_layout", (beds, baths) => D.layouts[beds + "|" + baths]);
    return env;
  }

  function render() {
    const q = new URLSearchParams(location.search), endpoint = endpointOf(q);
    const result = endpoint ? pages[endpoint](q) : NOT_FOUND;
    if (typeof result === "string") { location.replace(result); return ""; }
    const theme = load("localStorage", THEME_KEY), messages = take(FLASH_KEY) || [];
    return makeEnv().render(result[0], {
      ...result[1], tabs: TABS, menu_links: MENU, all_students: some(students()), current_student: currentStudent(),
      active_section: (SECTION_OF.find(([prefix]) => (endpoint || "").startsWith(prefix)) || [])[1] || null,
      theme: THEMES.some(([v]) => v === theme) ? theme : "system",
      request: { endpoint, path: location.search || "./", full_path: location.search, query_string: location.search },
      get_flashed_messages: () => some(messages),
    });
  }

  // Forms work as they do in the Flask app, but are handled here instead of being sent anywhere.
  function onSubmit(e) {
    if (e.defaultPrevented) return;
    e.preventDefault();
    const form = e.target, here = new URLSearchParams(location.search);
    const target = new URLSearchParams((form.getAttribute("action") || location.search).replace(/^[^?]*\??/, ""));
    const fields = new URLSearchParams([...new FormData(form)].filter(([, v]) => typeof v === "string"));
    const page = target.get("page") || endpointOf(here);
    if (form.method === "get") {
      const args = {};
      for (const k of new Set(fields.keys())) args[k] = fields.getAll(k).filter(Boolean);
      location.assign(urlFor(page, args));
      return;
    }
    if (!Object.hasOwn(actions, page)) return;
    const next = actions[page](target, fields);
    commit();
    location.assign(new URL(next, location.href.split("?")[0].split("#")[0]).href);
  }
  document.addEventListener("submit", onSubmit);
  // form.submit() skips the submit event, so send it the long way round.
  HTMLFormElement.prototype.submit = function () { this.requestSubmit(); };

  return { render, unswiped, readFilters, myHunt, huntFit };
})();
