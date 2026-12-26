(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["layouts/base.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
output += "<!DOCTYPE html>\n<html lang=\"en\" data-theme=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "theme"), env.opts.autoescape);
output += "\">\n    <head>\n        <meta charset=\"utf-8\" />\n        <meta name=\"viewport\" content=\"width=device-width, initial-scale=1, viewport-fit=cover\" />\n        <meta name=\"theme-color\" content=\"#f3f5f7\" media=\"(prefers-color-scheme: light)\" />\n        <meta name=\"theme-color\" content=\"#111214\" media=\"(prefers-color-scheme: dark)\" />\n        <title>";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_2,t_1) {
if(t_2) { cb(t_2); return; }
output += t_1;
output += " - Hokie House Swiper</title>\n        <link rel=\"icon\" type=\"image/svg+xml\" href=\"mark.svg\" />\n        <link rel=\"preconnect\" href=\"https://fonts.googleapis.com\" />\n        <link rel=\"preconnect\" href=\"https://fonts.gstatic.com\" crossorigin />\n        <link href=\"https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&display=swap\" rel=\"stylesheet\" />\n        <link href=\"https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css\" rel=\"stylesheet\" />\n        <link href=\"";
output += runtime.suppressValue((lineno = 13, colno = 28, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "asset"), "asset", context, ["css/hokie.css"])), env.opts.autoescape);
output += "\" rel=\"stylesheet\" />\n        ";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("javascripts"))(env, context, frame, runtime, function(t_4,t_3) {
if(t_4) { cb(t_4); return; }
output += t_3;
output += "\n    </head>\n    <body>\n        <header class=\"top-bar\">\n            <div class=\"top-bar-inner\">\n                <a class=\"brand\" href=\"";
output += runtime.suppressValue((lineno = 19, colno = 49, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["index"])), env.opts.autoescape);
output += "\" aria-label=\"Hokie House Swiper, home\">\n                    <img class=\"brand-mark\" src=\"mark.svg\" alt=\"\" width=\"30\" height=\"30\" />\n                    <span class=\"brand-name\">Hokie House Swiper</span>\n                </a>\n                <nav class=\"top-nav\" aria-label=\"Main\">\n                    <span class=\"nav-pill\" aria-hidden=\"true\"></span>\n                    ";
frame = frame.push();
var t_7 = runtime.contextOrFrameLookup(context, frame, "tabs");
if(t_7) {t_7 = runtime.fromIterator(t_7);
var t_5;
if(runtime.isArray(t_7)) {
var t_6 = t_7.length;
for(t_5=0; t_5 < t_7.length; t_5++) {
var t_8 = t_7[t_5][0];
frame.set("[object Object]", t_7[t_5][0]);
var t_9 = t_7[t_5][1];
frame.set("[object Object]", t_7[t_5][1]);
frame.set("loop.index", t_5 + 1);
frame.set("loop.index0", t_5);
frame.set("loop.revindex", t_6 - t_5);
frame.set("loop.revindex0", t_6 - t_5 - 1);
frame.set("loop.first", t_5 === 0);
frame.set("loop.last", t_5 === t_6 - 1);
frame.set("loop.length", t_6);
output += "\n                    <a href=\"";
output += runtime.suppressValue((lineno = 26, colno = 39, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, [t_8])), env.opts.autoescape);
output += "\"";
if(t_8 == "deck") {
output += " class=\"tab-deck\"";
;
}
if(runtime.contextOrFrameLookup(context, frame, "active_section") == t_8) {
output += " aria-current=\"page\"";
;
}
output += ">";
output += runtime.suppressValue(t_9, env.opts.autoescape);
output += "</a>\n                    ";
;
}
} else {
t_5 = -1;
var t_6 = runtime.keys(t_7).length;
for(var t_10 in t_7) {
t_5++;
var t_11 = t_7[t_10];
frame.set("endpoint", t_10);
frame.set("label", t_11);
frame.set("loop.index", t_5 + 1);
frame.set("loop.index0", t_5);
frame.set("loop.revindex", t_6 - t_5);
frame.set("loop.revindex0", t_6 - t_5 - 1);
frame.set("loop.first", t_5 === 0);
frame.set("loop.last", t_5 === t_6 - 1);
frame.set("loop.length", t_6);
output += "\n                    <a href=\"";
output += runtime.suppressValue((lineno = 26, colno = 39, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, [t_10])), env.opts.autoescape);
output += "\"";
if(t_10 == "deck") {
output += " class=\"tab-deck\"";
;
}
if(runtime.contextOrFrameLookup(context, frame, "active_section") == t_10) {
output += " aria-current=\"page\"";
;
}
output += ">";
output += runtime.suppressValue(t_11, env.opts.autoescape);
output += "</a>\n                    ";
;
}
}
}
frame = frame.pop();
output += "\n                </nav>\n                <details class=\"who-menu\">\n                    <summary class=\"who\">\n                        ";
if(runtime.contextOrFrameLookup(context, frame, "current_student")) {
output += "\n                        <span class=\"avatar person-";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "current_student")),"student_id") % 5, env.opts.autoescape);
output += " small\" aria-hidden=\"true\">";
output += runtime.suppressValue(env.getFilter("head").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "current_student")),"display_name"),1), env.opts.autoescape);
output += "</span>\n                        <span class=\"who-name\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "current_student")),"display_name"), env.opts.autoescape);
output += "</span>\n                        ";
;
}
else {
output += "<span class=\"who-name\">Menu</span>";
;
}
output += "\n                    </summary>\n                    <div class=\"menu-panel\">\n                        ";
if(!runtime.contextOrFrameLookup(context, frame, "current_student")) {
output += "<a href=\"";
output += runtime.suppressValue((lineno = 37, colno = 71, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["student_new"])), env.opts.autoescape);
output += "\">Add a Student</a>";
;
}
output += "\n                        ";
frame = frame.push();
var t_14 = runtime.contextOrFrameLookup(context, frame, "menu_links");
if(t_14) {t_14 = runtime.fromIterator(t_14);
var t_12;
if(runtime.isArray(t_14)) {
var t_13 = t_14.length;
for(t_12=0; t_12 < t_14.length; t_12++) {
var t_15 = t_14[t_12][0];
frame.set("[object Object]", t_14[t_12][0]);
var t_16 = t_14[t_12][1];
frame.set("[object Object]", t_14[t_12][1]);
frame.set("loop.index", t_12 + 1);
frame.set("loop.index0", t_12);
frame.set("loop.revindex", t_13 - t_12);
frame.set("loop.revindex0", t_13 - t_12 - 1);
frame.set("loop.first", t_12 === 0);
frame.set("loop.last", t_12 === t_13 - 1);
frame.set("loop.length", t_13);
output += "\n                        <a href=\"";
output += runtime.suppressValue((lineno = 39, colno = 43, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, [t_15])), env.opts.autoescape);
output += "\"";
if(runtime.contextOrFrameLookup(context, frame, "active_section") == t_15) {
output += " aria-current=\"page\"";
;
}
output += ">";
output += runtime.suppressValue(t_16, env.opts.autoescape);
output += "</a>\n                        ";
;
}
} else {
t_12 = -1;
var t_13 = runtime.keys(t_14).length;
for(var t_17 in t_14) {
t_12++;
var t_18 = t_14[t_17];
frame.set("endpoint", t_17);
frame.set("label", t_18);
frame.set("loop.index", t_12 + 1);
frame.set("loop.index0", t_12);
frame.set("loop.revindex", t_13 - t_12);
frame.set("loop.revindex0", t_13 - t_12 - 1);
frame.set("loop.first", t_12 === 0);
frame.set("loop.last", t_12 === t_13 - 1);
frame.set("loop.length", t_13);
output += "\n                        <a href=\"";
output += runtime.suppressValue((lineno = 39, colno = 43, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, [t_17])), env.opts.autoescape);
output += "\"";
if(runtime.contextOrFrameLookup(context, frame, "active_section") == t_17) {
output += " aria-current=\"page\"";
;
}
output += ">";
output += runtime.suppressValue(t_18, env.opts.autoescape);
output += "</a>\n                        ";
;
}
}
}
frame = frame.pop();
output += "\n                    </div>\n                </details>\n            </div>\n        </header>\n\n        <main class=\"wrap\">\n            ";
var t_19;
t_19 = (lineno = 47, colno = 50, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "get_flashed_messages"), "get_flashed_messages", context, [runtime.makeKeywordArgs({"with_categories": true})]));
frame.set("messages", t_19, true);
if(frame.topLevel) {
context.setVariable("messages", t_19);
}
if(frame.topLevel) {
context.addExport("messages", t_19);
}
output += "\n                ";
if(runtime.contextOrFrameLookup(context, frame, "messages")) {
output += "\n                <div class=\"notices\" role=\"status\" aria-live=\"polite\">\n                    ";
frame = frame.push();
var t_22 = runtime.contextOrFrameLookup(context, frame, "messages");
if(t_22) {t_22 = runtime.fromIterator(t_22);
var t_20;
if(runtime.isArray(t_22)) {
var t_21 = t_22.length;
for(t_20=0; t_20 < t_22.length; t_20++) {
var t_23 = t_22[t_20][0];
frame.set("[object Object]", t_22[t_20][0]);
var t_24 = t_22[t_20][1];
frame.set("[object Object]", t_22[t_20][1]);
frame.set("loop.index", t_20 + 1);
frame.set("loop.index0", t_20);
frame.set("loop.revindex", t_21 - t_20);
frame.set("loop.revindex0", t_21 - t_20 - 1);
frame.set("loop.first", t_20 === 0);
frame.set("loop.last", t_20 === t_21 - 1);
frame.set("loop.length", t_21);
output += "\n                    ";
if(t_23 == "match") {
output += "\n                    <div class=\"notice notice-match\" data-timeout=\"7000\">\n                        <span class=\"match-faces\" aria-hidden=\"true\">\n                            <span class=\"avatar person-";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "current_student")?runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "current_student")),"student_id") % 5:0), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "current_student")?env.getFilter("head").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "current_student")),"display_name"),1):""), env.opts.autoescape);
output += "</span>\n                            ";
frame = frame.push();
var t_27 = runtime.memberLookup((t_24),"initials");
if(t_27) {t_27 = runtime.fromIterator(t_27);
var t_25;
if(runtime.isArray(t_27)) {
var t_26 = t_27.length;
for(t_25=0; t_25 < t_27.length; t_25++) {
var t_28 = t_27[t_25][0];
frame.set("[object Object]", t_27[t_25][0]);
var t_29 = t_27[t_25][1];
frame.set("[object Object]", t_27[t_25][1]);
frame.set("loop.index", t_25 + 1);
frame.set("loop.index0", t_25);
frame.set("loop.revindex", t_26 - t_25);
frame.set("loop.revindex0", t_26 - t_25 - 1);
frame.set("loop.first", t_25 === 0);
frame.set("loop.last", t_25 === t_26 - 1);
frame.set("loop.length", t_26);
output += "<span class=\"avatar person-";
output += runtime.suppressValue(t_28, env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(t_29, env.opts.autoescape);
output += "</span>";
;
}
} else {
t_25 = -1;
var t_26 = runtime.keys(t_27).length;
for(var t_30 in t_27) {
t_25++;
var t_31 = t_27[t_30];
frame.set("person", t_30);
frame.set("initial", t_31);
frame.set("loop.index", t_25 + 1);
frame.set("loop.index0", t_25);
frame.set("loop.revindex", t_26 - t_25);
frame.set("loop.revindex0", t_26 - t_25 - 1);
frame.set("loop.first", t_25 === 0);
frame.set("loop.last", t_25 === t_26 - 1);
frame.set("loop.length", t_26);
output += "<span class=\"avatar person-";
output += runtime.suppressValue(t_30, env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(t_31, env.opts.autoescape);
output += "</span>";
;
}
}
}
frame = frame.pop();
output += "\n                        </span>\n                        <span class=\"notice-text\">\n                            <strong>It's a match with ";
output += runtime.suppressValue(runtime.memberLookup((t_24),"names"), env.opts.autoescape);
output += "</strong>\n                            <span>You both Liked ";
output += runtime.suppressValue(runtime.memberLookup((t_24),"plan"), env.opts.autoescape);
output += ".</span>\n                        </span>\n                        <a class=\"notice-action\" href=\"";
output += runtime.suppressValue((lineno = 61, colno = 65, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["match"])), env.opts.autoescape);
output += "?with=";
output += runtime.suppressValue(runtime.memberLookup((t_24),"with"), env.opts.autoescape);
output += "\">See it</a>\n                    </div>\n                    ";
;
}
else {
output += "\n                    <div class=\"notice flash flash-";
output += runtime.suppressValue(t_23, env.opts.autoescape);
output += "\"";
if(t_23 != "error") {
output += " data-timeout=\"4000\"";
;
}
output += ">\n                        <span class=\"notice-text\">";
output += runtime.suppressValue(t_24, env.opts.autoescape);
output += "</span>\n                        <button type=\"button\" class=\"notice-close\" aria-label=\"Dismiss\">&times;</button>\n                    </div>\n                    ";
;
}
output += "\n                    ";
;
}
} else {
t_20 = -1;
var t_21 = runtime.keys(t_22).length;
for(var t_32 in t_22) {
t_20++;
var t_33 = t_22[t_32];
frame.set("category", t_32);
frame.set("message", t_33);
frame.set("loop.index", t_20 + 1);
frame.set("loop.index0", t_20);
frame.set("loop.revindex", t_21 - t_20);
frame.set("loop.revindex0", t_21 - t_20 - 1);
frame.set("loop.first", t_20 === 0);
frame.set("loop.last", t_20 === t_21 - 1);
frame.set("loop.length", t_21);
output += "\n                    ";
if(t_32 == "match") {
output += "\n                    <div class=\"notice notice-match\" data-timeout=\"7000\">\n                        <span class=\"match-faces\" aria-hidden=\"true\">\n                            <span class=\"avatar person-";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "current_student")?runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "current_student")),"student_id") % 5:0), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "current_student")?env.getFilter("head").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "current_student")),"display_name"),1):""), env.opts.autoescape);
output += "</span>\n                            ";
frame = frame.push();
var t_36 = runtime.memberLookup((t_33),"initials");
if(t_36) {t_36 = runtime.fromIterator(t_36);
var t_34;
if(runtime.isArray(t_36)) {
var t_35 = t_36.length;
for(t_34=0; t_34 < t_36.length; t_34++) {
var t_37 = t_36[t_34][0];
frame.set("[object Object]", t_36[t_34][0]);
var t_38 = t_36[t_34][1];
frame.set("[object Object]", t_36[t_34][1]);
frame.set("loop.index", t_34 + 1);
frame.set("loop.index0", t_34);
frame.set("loop.revindex", t_35 - t_34);
frame.set("loop.revindex0", t_35 - t_34 - 1);
frame.set("loop.first", t_34 === 0);
frame.set("loop.last", t_34 === t_35 - 1);
frame.set("loop.length", t_35);
output += "<span class=\"avatar person-";
output += runtime.suppressValue(t_37, env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(t_38, env.opts.autoescape);
output += "</span>";
;
}
} else {
t_34 = -1;
var t_35 = runtime.keys(t_36).length;
for(var t_39 in t_36) {
t_34++;
var t_40 = t_36[t_39];
frame.set("person", t_39);
frame.set("initial", t_40);
frame.set("loop.index", t_34 + 1);
frame.set("loop.index0", t_34);
frame.set("loop.revindex", t_35 - t_34);
frame.set("loop.revindex0", t_35 - t_34 - 1);
frame.set("loop.first", t_34 === 0);
frame.set("loop.last", t_34 === t_35 - 1);
frame.set("loop.length", t_35);
output += "<span class=\"avatar person-";
output += runtime.suppressValue(t_39, env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(t_40, env.opts.autoescape);
output += "</span>";
;
}
}
}
frame = frame.pop();
output += "\n                        </span>\n                        <span class=\"notice-text\">\n                            <strong>It's a match with ";
output += runtime.suppressValue(runtime.memberLookup((t_33),"names"), env.opts.autoescape);
output += "</strong>\n                            <span>You both Liked ";
output += runtime.suppressValue(runtime.memberLookup((t_33),"plan"), env.opts.autoescape);
output += ".</span>\n                        </span>\n                        <a class=\"notice-action\" href=\"";
output += runtime.suppressValue((lineno = 61, colno = 65, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["match"])), env.opts.autoescape);
output += "?with=";
output += runtime.suppressValue(runtime.memberLookup((t_33),"with"), env.opts.autoescape);
output += "\">See it</a>\n                    </div>\n                    ";
;
}
else {
output += "\n                    <div class=\"notice flash flash-";
output += runtime.suppressValue(t_32, env.opts.autoescape);
output += "\"";
if(t_32 != "error") {
output += " data-timeout=\"4000\"";
;
}
output += ">\n                        <span class=\"notice-text\">";
output += runtime.suppressValue(t_33, env.opts.autoescape);
output += "</span>\n                        <button type=\"button\" class=\"notice-close\" aria-label=\"Dismiss\">&times;</button>\n                    </div>\n                    ";
;
}
output += "\n                    ";
;
}
}
}
frame = frame.pop();
output += "\n                </div>\n                ";
;
}
output += "\n            \n            ";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("content"))(env, context, frame, runtime, function(t_42,t_41) {
if(t_42) { cb(t_42); return; }
output += t_41;
output += "\n            <p class=\"byline\">Hokie House Swiper · rents and Amenities are demo data, so confirm them with each Complex<br>This demo runs in your browser and keeps your swipes there. <a href=\"https://github.com/josephnguyen010-prog/hokie-house-swiper\">See the Flask and MySQL app on GitHub</a></p>\n        </main>\n\n        <nav class=\"tab-bar\" aria-label=\"Main\">\n            ";
frame = frame.push();
var t_45 = runtime.contextOrFrameLookup(context, frame, "tabs");
if(t_45) {t_45 = runtime.fromIterator(t_45);
var t_43;
if(runtime.isArray(t_45)) {
var t_44 = t_45.length;
for(t_43=0; t_43 < t_45.length; t_43++) {
var t_46 = t_45[t_43][0];
frame.set("[object Object]", t_45[t_43][0]);
var t_47 = t_45[t_43][1];
frame.set("[object Object]", t_45[t_43][1]);
frame.set("loop.index", t_43 + 1);
frame.set("loop.index0", t_43);
frame.set("loop.revindex", t_44 - t_43);
frame.set("loop.revindex0", t_44 - t_43 - 1);
frame.set("loop.first", t_43 === 0);
frame.set("loop.last", t_43 === t_44 - 1);
frame.set("loop.length", t_44);
output += "\n            <a href=\"";
output += runtime.suppressValue((lineno = 79, colno = 31, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, [t_46])), env.opts.autoescape);
output += "\"";
if(t_46 == "deck") {
output += " class=\"tab-deck\"";
;
}
if(runtime.contextOrFrameLookup(context, frame, "active_section") == t_46) {
output += " aria-current=\"page\"";
;
}
output += ">\n                <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\">\n                    ";
if(t_46 == "deck") {
output += "<rect x=\"6\" y=\"3\" width=\"12\" height=\"16\" rx=\"2\"/><path d=\"M4 7v12a2 2 0 0 0 2 2h10\"/>\n                    ";
;
}
else {
if(t_46 == "likes") {
output += "<path d=\"M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z\"/>\n                    ";
;
}
else {
if(t_46 == "map_view") {
output += "<path d=\"M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z\"/><circle cx=\"12\" cy=\"10\" r=\"2.5\"/>\n                    ";
;
}
else {
output += "<circle cx=\"9\" cy=\"8\" r=\"3\"/><circle cx=\"16\" cy=\"9\" r=\"2.5\"/><path d=\"M3.5 19a5.5 5.5 0 0 1 11 0M14 14.2a4.5 4.5 0 0 1 6.5 4.8\"/>";
;
}
;
}
;
}
output += "\n                </svg>\n                <span>";
output += runtime.suppressValue(t_47, env.opts.autoescape);
output += "</span>\n            </a>\n            ";
;
}
} else {
t_43 = -1;
var t_44 = runtime.keys(t_45).length;
for(var t_48 in t_45) {
t_43++;
var t_49 = t_45[t_48];
frame.set("endpoint", t_48);
frame.set("label", t_49);
frame.set("loop.index", t_43 + 1);
frame.set("loop.index0", t_43);
frame.set("loop.revindex", t_44 - t_43);
frame.set("loop.revindex0", t_44 - t_43 - 1);
frame.set("loop.first", t_43 === 0);
frame.set("loop.last", t_43 === t_44 - 1);
frame.set("loop.length", t_44);
output += "\n            <a href=\"";
output += runtime.suppressValue((lineno = 79, colno = 31, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, [t_48])), env.opts.autoescape);
output += "\"";
if(t_48 == "deck") {
output += " class=\"tab-deck\"";
;
}
if(runtime.contextOrFrameLookup(context, frame, "active_section") == t_48) {
output += " aria-current=\"page\"";
;
}
output += ">\n                <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\">\n                    ";
if(t_48 == "deck") {
output += "<rect x=\"6\" y=\"3\" width=\"12\" height=\"16\" rx=\"2\"/><path d=\"M4 7v12a2 2 0 0 0 2 2h10\"/>\n                    ";
;
}
else {
if(t_48 == "likes") {
output += "<path d=\"M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z\"/>\n                    ";
;
}
else {
if(t_48 == "map_view") {
output += "<path d=\"M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z\"/><circle cx=\"12\" cy=\"10\" r=\"2.5\"/>\n                    ";
;
}
else {
output += "<circle cx=\"9\" cy=\"8\" r=\"3\"/><circle cx=\"16\" cy=\"9\" r=\"2.5\"/><path d=\"M3.5 19a5.5 5.5 0 0 1 11 0M14 14.2a4.5 4.5 0 0 1 6.5 4.8\"/>";
;
}
;
}
;
}
output += "\n                </svg>\n                <span>";
output += runtime.suppressValue(t_49, env.opts.autoescape);
output += "</span>\n            </a>\n            ";
;
}
}
}
frame = frame.pop();
output += "\n        </nav>\n        <script src=\"https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js\"></script>\n        <script src=\"";
output += runtime.suppressValue((lineno = 91, colno = 29, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "asset"), "asset", context, ["js/nav.js"])), env.opts.autoescape);
output += "\" defer></script>\n        ";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("scripts"))(env, context, frame, runtime, function(t_51,t_50) {
if(t_51) { cb(t_51); return; }
output += t_50;
output += "\n    </body>\n</html>\n";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_title(env, context, frame, runtime, cb) {
var lineno = 7;
var colno = 18;
var output = "";
try {
var frame = frame.push(true);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_javascripts(env, context, frame, runtime, cb) {
var lineno = 14;
var colno = 11;
var output = "";
try {
var frame = frame.push(true);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 73;
var colno = 15;
var output = "";
try {
var frame = frame.push(true);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_scripts(env, context, frame, runtime, cb) {
var lineno = 92;
var colno = 11;
var output = "";
try {
var frame = frame.push(true);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_title: b_title,
b_javascripts: b_javascripts,
b_content: b_content,
b_scripts: b_scripts,
root: root
};

})();
})();

(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["macros.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
output += "\n";
var macro_t_1 = runtime.makeMacro(
["plan"], 
[], 
function (l_plan, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("plan", l_plan);
var t_2 = "";var t_3;
t_3 = (lineno = 2, colno = 23, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "plan_layout"), "plan_layout", context, [runtime.memberLookup((l_plan),"beds"),runtime.memberLookup((l_plan),"baths")]));
frame.set("L", t_3, true);
if(frame.topLevel) {
context.setVariable("L", t_3);
}
if(frame.topLevel) {
context.addExport("L", t_3);
}
t_2 += "<svg class=\"plan-drawing\" viewBox=\"0 0 320 220\" role=\"img\" aria-label=\"";
t_2 += runtime.suppressValue(runtime.memberLookup((l_plan),"beds"), env.opts.autoescape);
t_2 += " bedroom, ";
t_2 += runtime.suppressValue(env.getFilter("baths").call(context, runtime.memberLookup((l_plan),"baths")), env.opts.autoescape);
t_2 += " bath floor plan\">\n    <defs><mask id=\"";
t_2 += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "L")),"id"), env.opts.autoescape);
t_2 += "\" maskUnits=\"userSpaceOnUse\" x=\"-5\" y=\"-5\" width=\"330\" height=\"230\"><rect x=\"-5\" y=\"-5\" width=\"330\" height=\"230\" fill=\"#fff\" /><path d=\"";
t_2 += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "L")),"cuts"), env.opts.autoescape);
t_2 += "\" fill=\"#000\" /></mask></defs>\n    <rect class=\"shell\" x=\"3\" y=\"3\" width=\"314\" height=\"214\" />\n    ";
frame = frame.push();
var t_6 = runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "L")),"rooms");
if(t_6) {t_6 = runtime.fromIterator(t_6);
var t_5 = t_6.length;
for(var t_4=0; t_4 < t_6.length; t_4++) {
var t_7 = t_6[t_4];
frame.set("r", t_7);
frame.set("loop.index", t_4 + 1);
frame.set("loop.index0", t_4);
frame.set("loop.revindex", t_5 - t_4);
frame.set("loop.revindex0", t_5 - t_4 - 1);
frame.set("loop.first", t_4 === 0);
frame.set("loop.last", t_4 === t_5 - 1);
frame.set("loop.length", t_5);
t_2 += "<g class=\"room ";
t_2 += runtime.suppressValue(runtime.memberLookup((t_7),"kind"), env.opts.autoescape);
t_2 += "\"><rect x=\"";
t_2 += runtime.suppressValue(runtime.memberLookup((t_7),"x"), env.opts.autoescape);
t_2 += "\" y=\"";
t_2 += runtime.suppressValue(runtime.memberLookup((t_7),"y"), env.opts.autoescape);
t_2 += "\" width=\"";
t_2 += runtime.suppressValue(runtime.memberLookup((t_7),"w"), env.opts.autoescape);
t_2 += "\" height=\"";
t_2 += runtime.suppressValue(runtime.memberLookup((t_7),"h"), env.opts.autoescape);
t_2 += "\" /></g>";
;
}
}
frame = frame.pop();
t_2 += "\n    <path class=\"furniture\" d=\"";
t_2 += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "L")),"furniture"), env.opts.autoescape);
t_2 += "\" />\n    <g class=\"walls\" mask=\"url(#";
t_2 += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "L")),"id"), env.opts.autoescape);
t_2 += ")\"><rect class=\"outer\" x=\"3\" y=\"3\" width=\"314\" height=\"214\" /><path class=\"inner\" d=\"";
t_2 += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "L")),"walls"), env.opts.autoescape);
t_2 += "\" /></g>\n    <path class=\"windows\" d=\"";
t_2 += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "L")),"windows"), env.opts.autoescape);
t_2 += "\" />\n    <path class=\"doors\" d=\"";
t_2 += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "L")),"doors"), env.opts.autoescape);
t_2 += "\" />\n    ";
frame = frame.push();
var t_10 = runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "L")),"rooms");
if(t_10) {t_10 = runtime.fromIterator(t_10);
var t_9 = t_10.length;
for(var t_8=0; t_8 < t_10.length; t_8++) {
var t_11 = t_10[t_8];
frame.set("r", t_11);
frame.set("loop.index", t_8 + 1);
frame.set("loop.index0", t_8);
frame.set("loop.revindex", t_9 - t_8);
frame.set("loop.revindex0", t_9 - t_8 - 1);
frame.set("loop.first", t_8 === 0);
frame.set("loop.last", t_8 === t_9 - 1);
frame.set("loop.length", t_9);
t_2 += "<text class=\"label\" x=\"";
t_2 += runtime.suppressValue(runtime.memberLookup((t_11),"lx"), env.opts.autoescape);
t_2 += "\" y=\"";
t_2 += runtime.suppressValue(runtime.memberLookup((t_11),"ly"), env.opts.autoescape);
t_2 += "\">";
t_2 += runtime.suppressValue(runtime.memberLookup((t_11),"label"), env.opts.autoescape);
t_2 += "</text>";
;
}
}
frame = frame.pop();
t_2 += "\n</svg>";
;
frame = callerFrame;
return new runtime.SafeString(t_2);
});
context.addExport("drawing");
context.setVariable("drawing", macro_t_1);
output += "\n\n";
var macro_t_12 = runtime.makeMacro(
["commute"], 
[], 
function (l_commute, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("commute", l_commute);
var t_13 = "";t_13 += "tint-";
t_13 += runtime.suppressValue(env.getFilter("replace").call(context, env.getFilter("lower").call(context, l_commute)," ","-"), env.opts.autoescape);
;
frame = callerFrame;
return new runtime.SafeString(t_13);
});
context.addExport("tint");
context.setVariable("tint", macro_t_12);
output += "\n\n";
output += "\n";
var macro_t_14 = runtime.makeMacro(
["p"], 
[], 
function (l_p, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("p", l_p);
var t_15 = "";t_15 += "<div class=\"plan-art ";
t_15 += runtime.suppressValue((lineno = 23, colno = 28, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "tint"), "tint", context, [runtime.memberLookup((l_p),"commute")])), env.opts.autoescape);
t_15 += "\">";
t_15 += runtime.suppressValue((lineno = 23, colno = 54, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "drawing"), "drawing", context, [l_p])), env.opts.autoescape);
t_15 += "</div>";
;
frame = callerFrame;
return new runtime.SafeString(t_15);
});
context.addExport("plan_art");
context.setVariable("plan_art", macro_t_14);
output += "\n\n";
output += "\n";
var macro_t_16 = runtime.makeMacro(
["commute"], 
[], 
function (l_commute, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("commute", l_commute);
var t_17 = "";t_17 += "<span class=\"pill ";
t_17 += runtime.suppressValue((lineno = 28, colno = 25, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "tint"), "tint", context, [l_commute])), env.opts.autoescape);
t_17 += "\">";
t_17 += runtime.suppressValue(l_commute, env.opts.autoescape);
t_17 += "</span>";
;
frame = callerFrame;
return new runtime.SafeString(t_17);
});
context.addExport("commute_pill");
context.setVariable("commute_pill", macro_t_16);
output += "\n\n";
output += "\n";
var macro_t_18 = runtime.makeMacro(
["complex_id", "came_from"], 
[], 
function (l_complex_id, l_came_from, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("complex_id", l_complex_id);
frame.set("came_from", l_came_from);
var t_19 = "";t_19 += runtime.suppressValue((lineno = 33, colno = 10, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["map_view",((l_came_from?{"from": l_came_from}:{})),runtime.makeKeywordArgs({"focus": l_complex_id})])), env.opts.autoescape);
;
frame = callerFrame;
return new runtime.SafeString(t_19);
});
context.addExport("route_url");
context.setVariable("route_url", macro_t_18);
output += "\n\n";
output += "\n";
var macro_t_20 = runtime.makeMacro(
["p"], 
["show_address", "came_from", "link_to"], 
function (l_p, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("p", l_p);
frame.set("show_address", Object.prototype.hasOwnProperty.call(kwargs, "show_address") ? kwargs["show_address"] : false);frame.set("came_from", Object.prototype.hasOwnProperty.call(kwargs, "came_from") ? kwargs["came_from"] : null);frame.set("link_to", Object.prototype.hasOwnProperty.call(kwargs, "link_to") ? kwargs["link_to"] : null);var t_21 = "";if(runtime.contextOrFrameLookup(context, frame, "link_to")) {
t_21 += "<a class=\"tile-link\" href=\"";
t_21 += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "link_to"), env.opts.autoescape);
t_21 += "\">";
;
}
t_21 += "\n";
t_21 += runtime.suppressValue((lineno = 40, colno = 11, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "plan_art"), "plan_art", context, [l_p])), env.opts.autoescape);
t_21 += "\n<div class=\"tile-head\">\n    <span class=\"tile-name\">";
t_21 += runtime.suppressValue(runtime.memberLookup((l_p),"complex_name"), env.opts.autoescape);
t_21 += " · ";
t_21 += runtime.suppressValue(runtime.memberLookup((l_p),"name"), env.opts.autoescape);
t_21 += "</span>\n    <span class=\"money\">";
t_21 += runtime.suppressValue(env.getFilter("money").call(context, runtime.memberLookup((l_p),"rent")), env.opts.autoescape);
t_21 += "</span>\n</div>\n<p class=\"tile-meta\">";
t_21 += runtime.suppressValue(runtime.memberLookup((l_p),"beds"), env.opts.autoescape);
t_21 += " bed · ";
t_21 += runtime.suppressValue(env.getFilter("baths").call(context, runtime.memberLookup((l_p),"baths")), env.opts.autoescape);
t_21 += " bath · ";
t_21 += runtime.suppressValue((lineno = 45, colno = 82, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "commute_pill"), "commute_pill", context, [runtime.memberLookup((l_p),"commute")])), env.opts.autoescape);
t_21 += "</p>\n";
if(runtime.contextOrFrameLookup(context, frame, "show_address")) {
t_21 += "<p class=\"tile-meta\">";
t_21 += runtime.suppressValue(runtime.memberLookup((l_p),"address"), env.opts.autoescape);
t_21 += "</p>";
;
}
t_21 += "\n";
if(runtime.contextOrFrameLookup(context, frame, "link_to")) {
t_21 += "</a>";
;
}
t_21 += "\n";
if(env.getFilter("distance").call(context, l_p)) {
t_21 += "<a class=\"tile-route\" href=\"";
t_21 += runtime.suppressValue((lineno = 48, colno = 59, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "route_url"), "route_url", context, [runtime.memberLookup((l_p),"complex_id"),runtime.contextOrFrameLookup(context, frame, "came_from")])), env.opts.autoescape);
t_21 += "\">Directions to campus · ";
t_21 += runtime.suppressValue(env.getFilter("distance").call(context, l_p), env.opts.autoescape);
t_21 += " <span aria-hidden=\"true\">&rarr;</span></a>";
;
}
;
frame = callerFrame;
return new runtime.SafeString(t_21);
});
context.addExport("plan_tile");
context.setVariable("plan_tile", macro_t_20);
output += "\n\n";
output += "\n";
var macro_t_22 = runtime.makeMacro(
["s"], 
["size"], 
function (l_s, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("s", l_s);
frame.set("size", Object.prototype.hasOwnProperty.call(kwargs, "size") ? kwargs["size"] : "");var t_23 = "";t_23 += "<span class=\"avatar person-";
t_23 += runtime.suppressValue(runtime.memberLookup((l_s),"student_id") % 5, env.opts.autoescape);
t_23 += " ";
t_23 += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "size"), env.opts.autoescape);
t_23 += "\" aria-hidden=\"true\">";
t_23 += runtime.suppressValue(env.getFilter("head").call(context, runtime.memberLookup((l_s),"display_name"),1), env.opts.autoescape);
t_23 += "</span>";
;
frame = callerFrame;
return new runtime.SafeString(t_23);
});
context.addExport("avatar");
context.setVariable("avatar", macro_t_22);
output += "\n\n\n";
output += "\n";
var macro_t_24 = runtime.makeMacro(
["endpoint", "sort"], 
["args"], 
function (l_endpoint, l_sort, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("endpoint", l_endpoint);
frame.set("sort", l_sort);
frame.set("args", Object.prototype.hasOwnProperty.call(kwargs, "args") ? kwargs["args"] : {});var t_25 = "";t_25 += "<nav class=\"sort-switch\" aria-label=\"Order by price\">\n    <a href=\"";
t_25 += runtime.suppressValue((lineno = 60, colno = 23, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, [l_endpoint,runtime.contextOrFrameLookup(context, frame, "args")])), env.opts.autoescape);
t_25 += "\"";
if(l_sort == "cheapest") {
t_25 += " aria-current=\"true\"";
;
}
t_25 += ">Cheapest first</a>\n    <a href=\"";
t_25 += runtime.suppressValue((lineno = 61, colno = 23, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, [l_endpoint,runtime.contextOrFrameLookup(context, frame, "args"),runtime.makeKeywordArgs({"sort": "priciest"})])), env.opts.autoescape);
t_25 += "\"";
if(l_sort == "priciest") {
t_25 += " aria-current=\"true\"";
;
}
t_25 += ">Priciest first</a>\n</nav>";
;
frame = callerFrame;
return new runtime.SafeString(t_25);
});
context.addExport("sort_switch");
context.setVariable("sort_switch", macro_t_24);
output += "\n";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
root: root
};

})();
})();

(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["_match_tabs.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
output += "<nav class=\"view-tabs\" aria-label=\"Group or one roommate\">\n    <a href=\"";
output += runtime.suppressValue((lineno = 1, colno = 23, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["group"])), env.opts.autoescape);
output += "\"";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "request")),"endpoint") == "group") {
output += " aria-current=\"page\"";
;
}
output += ">House hunt</a>\n    <a href=\"";
output += runtime.suppressValue((lineno = 2, colno = 23, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["match"])), env.opts.autoescape);
output += "\"";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "request")),"endpoint") == "match") {
output += " aria-current=\"page\"";
;
}
output += ">One roommate</a>\n</nav>\n";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
root: root
};

})();
})();

(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["_student_switcher.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
output += "\n";
if(runtime.contextOrFrameLookup(context, frame, "all_students")) {
output += "\n<form class=\"switcher\" method=\"post\" action=\"";
output += runtime.suppressValue((lineno = 2, colno = 55, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["choose_current_student"])), env.opts.autoescape);
output += "\">\n    <input type=\"hidden\" name=\"next\" value=\"";
output += runtime.suppressValue((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "request")),"query_string")?runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "request")),"full_path"):runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "request")),"path")), env.opts.autoescape);
output += "\">\n    <label for=\"student_picker\">Swiping as</label>\n    <div class=\"inline-field\">\n        <select class=\"form-select\" id=\"student_picker\" name=\"student_id\" onchange=\"this.form.submit()\">\n            ";
frame = frame.push();
var t_3 = runtime.contextOrFrameLookup(context, frame, "all_students");
if(t_3) {t_3 = runtime.fromIterator(t_3);
var t_2 = t_3.length;
for(var t_1=0; t_1 < t_3.length; t_1++) {
var t_4 = t_3[t_1];
frame.set("s", t_4);
frame.set("loop.index", t_1 + 1);
frame.set("loop.index0", t_1);
frame.set("loop.revindex", t_2 - t_1);
frame.set("loop.revindex0", t_2 - t_1 - 1);
frame.set("loop.first", t_1 === 0);
frame.set("loop.last", t_1 === t_2 - 1);
frame.set("loop.length", t_2);
output += "\n            <option value=\"";
output += runtime.suppressValue(runtime.memberLookup((t_4),"student_id"), env.opts.autoescape);
output += "\"";
if(runtime.contextOrFrameLookup(context, frame, "current_student") && runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "current_student")),"student_id") == runtime.memberLookup((t_4),"student_id")) {
output += " selected";
;
}
output += ">";
output += runtime.suppressValue(runtime.memberLookup((t_4),"display_name"), env.opts.autoescape);
output += "</option>\n            ";
;
}
}
frame = frame.pop();
output += "\n        </select>\n        <noscript><button class=\"btn btn-quiet\" type=\"submit\">Switch</button></noscript>\n    </div>\n</form>\n";
;
}
output += "\n";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
root: root
};

})();
})();

(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["choose_student.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("layouts/base.html", true, "choose_student.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
output += "\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
output += t_4;
output += "\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("content"))(env, context, frame, runtime, function(t_7,t_6) {
if(t_7) { cb(t_7); return; }
output += t_6;
output += "\n";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_title(env, context, frame, runtime, cb) {
var lineno = 1;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "Add a Student";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n<div class=\"screen narrow\">\n    <div class=\"empty-state\">\n        <h1>Who's swiping?</h1>\n        <p>There are no Student profiles yet. Add yours and the deck opens straight away.</p>\n        <a class=\"btn btn-like btn-lg\" href=\"";
output += runtime.suppressValue((lineno = 7, colno = 55, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["student_new"])), env.opts.autoescape);
output += "\">Add a Student</a>\n    </div>\n</div>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_title: b_title,
b_content: b_content,
root: root
};

})();
})();

(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["index.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("layouts/base.html", true, "index.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
output += "\n";
env.getTemplate("macros.html", false, "index.html", false, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
t_4.getExported(function(t_6,t_4) {
if(t_6) { cb(t_6); return; }
if(Object.prototype.hasOwnProperty.call(t_4, "plan_tile")) {
var t_7 = t_4.plan_tile;
} else {
cb(new Error("cannot import 'plan_tile'")); return;
}
context.setVariable("plan_tile", t_7);
if(Object.prototype.hasOwnProperty.call(t_4, "plan_art")) {
var t_8 = t_4.plan_art;
} else {
cb(new Error("cannot import 'plan_art'")); return;
}
context.setVariable("plan_art", t_8);
if(Object.prototype.hasOwnProperty.call(t_4, "avatar")) {
var t_9 = t_4.avatar;
} else {
cb(new Error("cannot import 'avatar'")); return;
}
context.setVariable("avatar", t_9);
if(Object.prototype.hasOwnProperty.call(t_4, "tint")) {
var t_10 = t_4.tint;
} else {
cb(new Error("cannot import 'tint'")); return;
}
context.setVariable("tint", t_10);
output += "\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_12,t_11) {
if(t_12) { cb(t_12); return; }
output += t_11;
output += "\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("content"))(env, context, frame, runtime, function(t_14,t_13) {
if(t_14) { cb(t_14); return; }
output += t_13;
output += "\n";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_title(env, context, frame, runtime, cb) {
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "Home";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 3;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n<div class=\"screen\">\n    <header class=\"screen-head\">\n        <div>\n            ";
if(runtime.contextOrFrameLookup(context, frame, "current_student")) {
output += "\n            <h1>Hi, ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "current_student")),"display_name"), env.opts.autoescape);
output += "</h1>\n            <p class=\"finding\">\n                ";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "mine")),"roommates")) {
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "mine")),"roommates"), env.opts.autoescape);
output += " roommate";
output += runtime.suppressValue((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "mine")),"roommates") != 1?"s":""), env.opts.autoescape);
output += " Liked the same places as you.";
;
}
else {
output += "Ready to find your next place?";
;
}
output += "\n            </p>\n            ";
;
}
else {
output += "\n            <h1>Where should you live next year?</h1>\n            <p class=\"finding\">Swipe Blacksburg floor plans, keep your Likes cheapest first, and match with a roommate.</p>\n            ";
;
}
output += "\n        </div>\n        <a class=\"btn btn-primary\" href=\"";
output += runtime.suppressValue((lineno = 17, colno = 51, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["deck"])), env.opts.autoescape);
output += "\">Start swiping</a>\n    </header>\n\n    <div class=\"home-grid\">\n        <div class=\"home-main\">\n            ";
if(runtime.contextOrFrameLookup(context, frame, "current_student")) {
output += "\n            <section class=\"card\">\n                <div class=\"card-head\">\n                    <div>\n                        <h2 class=\"card-title\">Your Likes</h2>\n                        <p class=\"figure\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "mine")),"likes"), env.opts.autoescape);
output += " <span class=\"of\">Liked";
if(runtime.contextOrFrameLookup(context, frame, "likes")) {
output += " · from ";
output += runtime.suppressValue(env.getFilter("money").call(context, runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "likes")),0)),"rent")), env.opts.autoescape);
;
}
output += "</span></p>\n                    </div>\n                    <a href=\"";
output += runtime.suppressValue((lineno = 29, colno = 39, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["likes"])), env.opts.autoescape);
output += "\">View all</a>\n                </div>\n                ";
if(runtime.contextOrFrameLookup(context, frame, "likes")) {
output += "\n                <ul class=\"tile-grid four\">\n                    ";
frame = frame.push();
var t_17 = runtime.contextOrFrameLookup(context, frame, "likes");
if(t_17) {t_17 = runtime.fromIterator(t_17);
var t_16 = t_17.length;
for(var t_15=0; t_15 < t_17.length; t_15++) {
var t_18 = t_17[t_15];
frame.set("p", t_18);
frame.set("loop.index", t_15 + 1);
frame.set("loop.index0", t_15);
frame.set("loop.revindex", t_16 - t_15);
frame.set("loop.revindex0", t_16 - t_15 - 1);
frame.set("loop.first", t_15 === 0);
frame.set("loop.last", t_15 === t_16 - 1);
frame.set("loop.length", t_16);
output += "<li class=\"tile\">";
output += runtime.suppressValue((lineno = 33, colno = 69, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "plan_tile"), "plan_tile", context, [t_18,runtime.makeKeywordArgs({"came_from": "home"})])), env.opts.autoescape);
output += "</li>";
;
}
}
frame = frame.pop();
output += "\n                </ul>\n                ";
;
}
else {
output += "\n                <p class=\"card-note\">Nothing Liked yet. <a href=\"";
output += runtime.suppressValue((lineno = 36, colno = 75, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["deck"])), env.opts.autoescape);
output += "\">Start swiping</a> and your Likes land here, cheapest first.</p>\n                ";
;
}
output += "\n            </section>\n            ";
;
}
output += "\n            <section class=\"card\">\n                <div class=\"card-head\">\n                    <div>\n                        <h2 class=\"card-title\">Cheapest in the Catalog</h2>\n                        <p class=\"card-note\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "counts")),"complexes"), env.opts.autoescape);
output += " Complexes · ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "counts")),"floor_plans"), env.opts.autoescape);
output += " Floor plans · ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "counts")),"students"), env.opts.autoescape);
output += " Students</p>\n                    </div>\n                    <a href=\"";
output += runtime.suppressValue((lineno = 46, colno = 39, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["floor_plans"])), env.opts.autoescape);
output += "\">View all</a>\n                </div>\n                <ul class=\"tile-grid four\">\n                    ";
frame = frame.push();
var t_21 = runtime.contextOrFrameLookup(context, frame, "cheapest");
if(t_21) {t_21 = runtime.fromIterator(t_21);
var t_20 = t_21.length;
for(var t_19=0; t_19 < t_21.length; t_19++) {
var t_22 = t_21[t_19];
frame.set("p", t_22);
frame.set("loop.index", t_19 + 1);
frame.set("loop.index0", t_19);
frame.set("loop.revindex", t_20 - t_19);
frame.set("loop.revindex0", t_20 - t_19 - 1);
frame.set("loop.first", t_19 === 0);
frame.set("loop.last", t_19 === t_20 - 1);
frame.set("loop.length", t_20);
output += "\n                    <li class=\"tile\">";
output += runtime.suppressValue((lineno = 50, colno = 49, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "plan_tile"), "plan_tile", context, [t_22,runtime.makeKeywordArgs({"came_from": "home","link_to": (lineno = 50, colno = 86, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["complex_detail",runtime.makeKeywordArgs({"complex_id": runtime.memberLookup((t_22),"complex_id")})]))})])), env.opts.autoescape);
output += "</li>\n                    ";
;
}
}
frame = frame.pop();
output += "\n                </ul>\n            </section>\n        </div>\n        <div class=\"home-side\">\n            ";
if(runtime.contextOrFrameLookup(context, frame, "current_student")) {
output += "\n            <section class=\"card\">\n                <div class=\"card-head\"><h2 class=\"card-title\">Roommates</h2><a href=\"";
output += runtime.suppressValue((lineno = 58, colno = 95, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["match"])), env.opts.autoescape);
output += "\">Match</a></div>\n                ";
if(runtime.contextOrFrameLookup(context, frame, "roommates")) {
output += "\n                <ul class=\"people\">\n                    ";
frame = frame.push();
var t_25 = runtime.contextOrFrameLookup(context, frame, "roommates");
if(t_25) {t_25 = runtime.fromIterator(t_25);
var t_24 = t_25.length;
for(var t_23=0; t_23 < t_25.length; t_23++) {
var t_26 = t_25[t_23];
frame.set("r", t_26);
frame.set("loop.index", t_23 + 1);
frame.set("loop.index0", t_23);
frame.set("loop.revindex", t_24 - t_23);
frame.set("loop.revindex0", t_24 - t_23 - 1);
frame.set("loop.first", t_23 === 0);
frame.set("loop.last", t_23 === t_24 - 1);
frame.set("loop.length", t_24);
output += "\n                    <li><a href=\"";
output += runtime.suppressValue((lineno = 62, colno = 43, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["match",runtime.makeKeywordArgs({"with": runtime.memberLookup((t_26),"student_id")})])), env.opts.autoescape);
output += "\">\n                        ";
output += runtime.suppressValue((lineno = 63, colno = 33, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "avatar"), "avatar", context, [t_26])), env.opts.autoescape);
output += "\n                        <span class=\"person-name\">";
output += runtime.suppressValue(runtime.memberLookup((t_26),"display_name"), env.opts.autoescape);
output += "</span>\n                        <span class=\"person-count ";
output += runtime.suppressValue((!runtime.memberLookup((t_26),"in_common")?"zero":""), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(runtime.memberLookup((t_26),"in_common"), env.opts.autoescape);
output += " in common</span>\n                    </a></li>\n                    ";
;
}
}
frame = frame.pop();
output += "\n                </ul>\n                ";
;
}
else {
output += "\n                <p class=\"card-note\">No one else yet. <a href=\"";
output += runtime.suppressValue((lineno = 70, colno = 73, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["student_new"])), env.opts.autoescape);
output += "\">Add a roommate's profile</a> to compare.</p>\n                ";
;
}
output += "\n            </section>\n            ";
;
}
output += "\n            <section class=\"card\">\n                <div class=\"card-head\"><h2 class=\"card-title\">By commute</h2><a href=\"";
output += runtime.suppressValue((lineno = 75, colno = 96, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["complexes"])), env.opts.autoescape);
output += "\">Complexes</a></div>\n                <div class=\"tint-tiles stacked\">\n                    ";
frame = frame.push();
var t_29 = runtime.contextOrFrameLookup(context, frame, "commutes");
if(t_29) {t_29 = runtime.fromIterator(t_29);
var t_28 = t_29.length;
for(var t_27=0; t_27 < t_29.length; t_27++) {
var t_30 = t_29[t_27];
frame.set("c", t_30);
frame.set("loop.index", t_27 + 1);
frame.set("loop.index0", t_27);
frame.set("loop.revindex", t_28 - t_27);
frame.set("loop.revindex0", t_28 - t_27 - 1);
frame.set("loop.first", t_27 === 0);
frame.set("loop.last", t_27 === t_28 - 1);
frame.set("loop.length", t_28);
output += "\n                    <a class=\"tint-tile ";
output += runtime.suppressValue((lineno = 78, colno = 47, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "tint"), "tint", context, [runtime.memberLookup((t_30),"commute")])), env.opts.autoescape);
output += "\" href=\"";
output += runtime.suppressValue((lineno = 78, colno = 79, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["deck",runtime.makeKeywordArgs({"commute": runtime.memberLookup((t_30),"commute")})])), env.opts.autoescape);
output += "\">\n                        <span class=\"tt-label\">";
output += runtime.suppressValue(runtime.memberLookup((t_30),"commute"), env.opts.autoescape);
output += "</span>\n                        <span class=\"tt-figure\">";
output += runtime.suppressValue(runtime.memberLookup((t_30),"plans"), env.opts.autoescape);
output += " <small>plans from ";
output += runtime.suppressValue(env.getFilter("money").call(context, runtime.memberLookup((t_30),"from_rent")), env.opts.autoescape);
output += "</small></span>\n                    </a>\n                    ";
;
}
}
frame = frame.pop();
output += "\n                </div>\n            </section>\n        </div>\n    </div>\n</div>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_title: b_title,
b_content: b_content,
root: root
};

})();
})();

(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["deck.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("layouts/base.html", true, "deck.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
output += "\n";
env.getTemplate("macros.html", false, "deck.html", false, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
t_4.getExported(function(t_6,t_4) {
if(t_6) { cb(t_6); return; }
if(Object.prototype.hasOwnProperty.call(t_4, "drawing")) {
var t_7 = t_4.drawing;
} else {
cb(new Error("cannot import 'drawing'")); return;
}
context.setVariable("drawing", t_7);
if(Object.prototype.hasOwnProperty.call(t_4, "plan_art")) {
var t_8 = t_4.plan_art;
} else {
cb(new Error("cannot import 'plan_art'")); return;
}
context.setVariable("plan_art", t_8);
if(Object.prototype.hasOwnProperty.call(t_4, "commute_pill")) {
var t_9 = t_4.commute_pill;
} else {
cb(new Error("cannot import 'commute_pill'")); return;
}
context.setVariable("commute_pill", t_9);
if(Object.prototype.hasOwnProperty.call(t_4, "tint")) {
var t_10 = t_4.tint;
} else {
cb(new Error("cannot import 'tint'")); return;
}
context.setVariable("tint", t_10);
output += "\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_12,t_11) {
if(t_12) { cb(t_12); return; }
output += t_11;
output += "\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("content"))(env, context, frame, runtime, function(t_14,t_13) {
if(t_14) { cb(t_14); return; }
output += t_13;
output += "\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("scripts"))(env, context, frame, runtime, function(t_16,t_15) {
if(t_16) { cb(t_16); return; }
output += t_15;
output += "\n";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})})})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_title(env, context, frame, runtime, cb) {
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "Deck";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 3;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n<div class=\"screen deck-screen\">\n<div class=\"deck-main\">\n    ";
var t_17;
t_17 = env.getFilter("length").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "filters")),"amenity")) + ((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "filters")),"commute")?1:0)) + ((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "filters")),"home_type")?1:0)) + ((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "filters")),"max_rent")?1:0)) + ((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "filters")),"beds")?1:0)) + ((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "filters")),"group")?1:0));
frame.set("n", t_17, true);
if(frame.topLevel) {
context.setVariable("n", t_17);
}
if(frame.topLevel) {
context.addExport("n", t_17);
}
output += "\n    <div class=\"deck-bar\">\n    <details class=\"filters\">\n        ";
var t_18;
t_18 = (runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "filters")),"group")?"fits " + "" + runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "hunt")),"name"):((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "filters")),"max_rent")?"under " + "" + env.getFilter("money").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "filters")),"max_rent")):"")));
frame.set("lead", t_18, true);
if(frame.topLevel) {
context.setVariable("lead", t_18);
}
if(frame.topLevel) {
context.addExport("lead", t_18);
}
output += "\n        ";
var t_19;
t_19 = runtime.contextOrFrameLookup(context, frame, "n") - ((runtime.contextOrFrameLookup(context, frame, "lead")?1:0));
frame.set("others", t_19, true);
if(frame.topLevel) {
context.setVariable("others", t_19);
}
if(frame.topLevel) {
context.addExport("others", t_19);
}
output += "\n        <summary>Filters";
if(runtime.contextOrFrameLookup(context, frame, "lead")) {
output += " · ";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "lead"), env.opts.autoescape);
;
}
if(runtime.contextOrFrameLookup(context, frame, "others")) {
output += " · ";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "others"), env.opts.autoescape);
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "lead")?" more":" on"), env.opts.autoescape);
;
}
output += "</summary>\n        <form method=\"get\" action=\"";
output += runtime.suppressValue((lineno = 12, colno = 45, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["deck"])), env.opts.autoescape);
output += "\" class=\"filter-form\">\n            ";
if(runtime.contextOrFrameLookup(context, frame, "hunt")) {
output += "\n            <label class=\"check fit-group\"><input type=\"checkbox\" name=\"group\" value=\"1\" id=\"f-group\" ";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "filters")),"group")) {
output += "checked";
;
}
output += ">\n                <span>Fits ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "hunt")),"name"), env.opts.autoescape);
output += "<small>A bedroom for each of the ";
output += runtime.suppressValue(env.getFilter("length").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "hunt")),"members")), env.opts.autoescape);
output += " of you, within everyone's budget</small></span></label>\n            ";
;
}
output += "\n            <fieldset>\n                <legend>Must have</legend>\n                ";
frame = frame.push();
var t_22 = runtime.contextOrFrameLookup(context, frame, "amenities");
if(t_22) {t_22 = runtime.fromIterator(t_22);
var t_21 = t_22.length;
for(var t_20=0; t_20 < t_22.length; t_20++) {
var t_23 = t_22[t_20];
frame.set("a", t_23);
frame.set("loop.index", t_20 + 1);
frame.set("loop.index0", t_20);
frame.set("loop.revindex", t_21 - t_20);
frame.set("loop.revindex0", t_21 - t_20 - 1);
frame.set("loop.first", t_20 === 0);
frame.set("loop.last", t_20 === t_21 - 1);
frame.set("loop.length", t_21);
output += "\n                <label class=\"check\"><input type=\"checkbox\" name=\"amenity\" id=\"f-amenity";
output += runtime.suppressValue(runtime.memberLookup((t_23),"amenity_id"), env.opts.autoescape);
output += "\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((t_23),"amenity_id"), env.opts.autoescape);
output += "\" ";
if(runtime.inOperator(runtime.memberLookup((t_23),"amenity_id"),runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "filters")),"amenity"))) {
output += "checked";
;
}
output += "> ";
output += runtime.suppressValue(runtime.memberLookup((t_23),"name"), env.opts.autoescape);
output += "</label>\n                ";
;
}
}
frame = frame.pop();
output += "\n            </fieldset>\n            <label for=\"f-commute\">Commute</label>\n            <select class=\"form-select\" name=\"commute\" id=\"f-commute\">\n                <option value=\"\" ";
if(!runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "filters")),"commute")) {
output += "selected";
;
}
output += ">Any commute</option>\n                ";
frame = frame.push();
var t_26 = runtime.contextOrFrameLookup(context, frame, "commutes");
if(t_26) {t_26 = runtime.fromIterator(t_26);
var t_25 = t_26.length;
for(var t_24=0; t_24 < t_26.length; t_24++) {
var t_27 = t_26[t_24];
frame.set("c", t_27);
frame.set("loop.index", t_24 + 1);
frame.set("loop.index0", t_24);
frame.set("loop.revindex", t_25 - t_24);
frame.set("loop.revindex0", t_25 - t_24 - 1);
frame.set("loop.first", t_24 === 0);
frame.set("loop.last", t_24 === t_25 - 1);
frame.set("loop.length", t_25);
output += "\n                <option value=\"";
output += runtime.suppressValue(t_27, env.opts.autoescape);
output += "\" ";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "filters")),"commute") == t_27) {
output += "selected";
;
}
output += ">";
output += runtime.suppressValue(t_27, env.opts.autoescape);
output += "</option>\n                ";
;
}
}
frame = frame.pop();
output += "\n            </select>\n            <label for=\"f-home-type\">Type</label>\n            <select class=\"form-select\" name=\"home_type\" id=\"f-home-type\">\n                <option value=\"\" ";
if(!runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "filters")),"home_type")) {
output += "selected";
;
}
output += ">Any type</option>\n                ";
frame = frame.push();
var t_30 = runtime.contextOrFrameLookup(context, frame, "home_types");
if(t_30) {t_30 = runtime.fromIterator(t_30);
var t_29 = t_30.length;
for(var t_28=0; t_28 < t_30.length; t_28++) {
var t_31 = t_30[t_28];
frame.set("t", t_31);
frame.set("loop.index", t_28 + 1);
frame.set("loop.index0", t_28);
frame.set("loop.revindex", t_29 - t_28);
frame.set("loop.revindex0", t_29 - t_28 - 1);
frame.set("loop.first", t_28 === 0);
frame.set("loop.last", t_28 === t_29 - 1);
frame.set("loop.length", t_29);
output += "\n                <option value=\"";
output += runtime.suppressValue(t_31, env.opts.autoescape);
output += "\" ";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "filters")),"home_type") == t_31) {
output += "selected";
;
}
output += ">";
output += runtime.suppressValue(t_31, env.opts.autoescape);
output += "</option>\n                ";
;
}
}
frame = frame.pop();
output += "\n            </select>\n            <label for=\"f-max-rent\">Max price per month</label>\n            <div class=\"price-field\">\n                <span class=\"price-prefix\" aria-hidden=\"true\">$</span>\n                <input class=\"form-control\" type=\"number\" inputmode=\"numeric\" name=\"max_rent\" id=\"f-max-rent\"\n                       min=\"1\" step=\"1\" placeholder=\"Any price\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "filters")),"max_rent") || "", env.opts.autoescape);
output += "\" aria-describedby=\"f-max-rent-note\">\n            </div>\n            <p class=\"field-note\" id=\"f-max-rent-note\">Per person</p>\n            <div class=\"price-picks\" role=\"group\" aria-label=\"Quick price limits\">\n                ";
frame = frame.push();
var t_34 = [500,600,700,800];
if(t_34) {t_34 = runtime.fromIterator(t_34);
var t_33 = t_34.length;
for(var t_32=0; t_32 < t_34.length; t_32++) {
var t_35 = t_34[t_32];
frame.set("p", t_35);
frame.set("loop.index", t_32 + 1);
frame.set("loop.index0", t_32);
frame.set("loop.revindex", t_33 - t_32);
frame.set("loop.revindex0", t_33 - t_32 - 1);
frame.set("loop.first", t_32 === 0);
frame.set("loop.last", t_32 === t_33 - 1);
frame.set("loop.length", t_33);
output += "\n                <button type=\"button\" class=\"price-pick\" data-price=\"";
output += runtime.suppressValue(t_35, env.opts.autoescape);
output += "\" aria-pressed=\"";
output += runtime.suppressValue((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "filters")),"max_rent") == t_35?"true":"false"), env.opts.autoescape);
output += "\">$";
output += runtime.suppressValue(t_35, env.opts.autoescape);
output += "</button>\n                ";
;
}
}
frame = frame.pop();
output += "\n            </div>\n            <label for=\"f-beds\">Bedrooms</label>\n            <select class=\"form-select\" name=\"beds\" id=\"f-beds\">\n                <option value=\"\" ";
if(!runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "filters")),"beds")) {
output += "selected";
;
}
output += ">Any</option>\n                ";
frame = frame.push();
var t_38 = (lineno = 52, colno = 33, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "range"), "range", context, [1,7]));
if(t_38) {t_38 = runtime.fromIterator(t_38);
var t_37 = t_38.length;
for(var t_36=0; t_36 < t_38.length; t_36++) {
var t_39 = t_38[t_36];
frame.set("n", t_39);
frame.set("loop.index", t_36 + 1);
frame.set("loop.index0", t_36);
frame.set("loop.revindex", t_37 - t_36);
frame.set("loop.revindex0", t_37 - t_36 - 1);
frame.set("loop.first", t_36 === 0);
frame.set("loop.last", t_36 === t_37 - 1);
frame.set("loop.length", t_37);
output += "\n                <option value=\"";
output += runtime.suppressValue(t_39, env.opts.autoescape);
output += "\" ";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "filters")),"beds") == t_39) {
output += "selected";
;
}
output += ">";
output += runtime.suppressValue(t_39, env.opts.autoescape);
output += "</option>\n                ";
;
}
}
frame = frame.pop();
output += "\n            </select>\n            <div class=\"form-actions\">\n                <button class=\"btn btn-primary\" type=\"submit\">Apply</button>\n                ";
if(runtime.contextOrFrameLookup(context, frame, "n")) {
output += "<a class=\"btn btn-quiet\" href=\"";
output += runtime.suppressValue((lineno = 58, colno = 67, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["deck"])), env.opts.autoescape);
output += "\">Clear</a>";
;
}
output += "\n            </div>\n        </form>\n    </details>\n    </div>\n\n    ";
if(runtime.contextOrFrameLookup(context, frame, "plan")) {
output += "\n    <article class=\"plan-card\" data-plan-id=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "plan")),"floor_plan_id"), env.opts.autoescape);
output += "\">\n        <span class=\"stamp stamp-like\" aria-hidden=\"true\">Like</span>\n        <span class=\"stamp stamp-pass\" aria-hidden=\"true\">Pass</span>\n        ";
output += runtime.suppressValue((lineno = 68, colno = 19, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "plan_art"), "plan_art", context, [runtime.contextOrFrameLookup(context, frame, "plan")])), env.opts.autoescape);
output += "\n        <div class=\"card-body\">\n        <p class=\"plan-complex\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "plan")),"home_type"), env.opts.autoescape);
output += " · ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "plan")),"complex_name"), env.opts.autoescape);
output += "</p>\n        <h1 class=\"plan-name\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "plan")),"name"), env.opts.autoescape);
output += "</h1>\n        <p class=\"plan-rent\"><span class=\"money\">";
output += runtime.suppressValue(env.getFilter("money").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "plan")),"rent")), env.opts.autoescape);
output += "</span> <span class=\"per\">/ person / month</span></p>\n        <ul class=\"plan-facts\">\n            <li>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "plan")),"beds"), env.opts.autoescape);
output += " bed</li>\n            <li>";
output += runtime.suppressValue(env.getFilter("baths").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "plan")),"baths")), env.opts.autoescape);
output += " bath</li>\n            <li>";
output += runtime.suppressValue((lineno = 76, colno = 31, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "commute_pill"), "commute_pill", context, [runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "plan")),"commute")])), env.opts.autoescape);
output += "</li>\n            ";
if(env.getFilter("distance").call(context, runtime.contextOrFrameLookup(context, frame, "plan"))) {
output += "<li><a class=\"to-campus\" href=\"";
output += runtime.suppressValue((lineno = 77, colno = 75, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["map_view",{"from": "deck"},runtime.makeKeywordArgs({"focus": runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "plan")),"complex_id")})])), env.opts.autoescape);
output += "\">Directions to campus · ";
output += runtime.suppressValue(env.getFilter("distance").call(context, runtime.contextOrFrameLookup(context, frame, "plan")), env.opts.autoescape);
output += "</a></li>";
;
}
output += "\n        </ul>\n        <p class=\"plan-desc\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "plan")),"description"), env.opts.autoescape);
output += "</p>\n        ";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "plan")),"amenities")) {
output += "<p class=\"amenities\">";
frame = frame.push();
var t_42 = (lineno = 80, colno = 84, runtime.callWrap(runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "plan")),"amenities")),"split"), "plan[\"amenities\"][\"split\"]", context, [", "]));
if(t_42) {t_42 = runtime.fromIterator(t_42);
var t_41 = t_42.length;
for(var t_40=0; t_40 < t_42.length; t_40++) {
var t_43 = t_42[t_40];
frame.set("a", t_43);
frame.set("loop.index", t_40 + 1);
frame.set("loop.index0", t_40);
frame.set("loop.revindex", t_41 - t_40);
frame.set("loop.revindex0", t_41 - t_40 - 1);
frame.set("loop.first", t_40 === 0);
frame.set("loop.last", t_40 === t_41 - 1);
frame.set("loop.length", t_41);
output += "<span class=\"amenity\">";
output += runtime.suppressValue(t_43, env.opts.autoescape);
output += "</span>";
;
}
}
frame = frame.pop();
output += "</p>";
;
}
output += "\n        <p class=\"plan-address\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "plan")),"address"), env.opts.autoescape);
output += "</p>\n        </div>\n    </article>\n    <div class=\"swipe-buttons\">\n        ";
frame = frame.push();
var t_46 = ["Pass","Like"];
if(t_46) {t_46 = runtime.fromIterator(t_46);
var t_45 = t_46.length;
for(var t_44=0; t_44 < t_46.length; t_44++) {
var t_47 = t_46[t_44];
frame.set("verdict", t_47);
frame.set("loop.index", t_44 + 1);
frame.set("loop.index0", t_44);
frame.set("loop.revindex", t_45 - t_44);
frame.set("loop.revindex0", t_45 - t_44 - 1);
frame.set("loop.first", t_44 === 0);
frame.set("loop.last", t_44 === t_45 - 1);
frame.set("loop.length", t_45);
output += "\n        <form method=\"post\" action=\"";
output += runtime.suppressValue((lineno = 86, colno = 46, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["swipe"])), env.opts.autoescape);
output += "\" data-verdict=\"";
output += runtime.suppressValue(t_47, env.opts.autoescape);
output += "\">\n            <input type=\"hidden\" name=\"floor_plan_id\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "plan")),"floor_plan_id"), env.opts.autoescape);
output += "\">\n            <input type=\"hidden\" name=\"verdict\" value=\"";
output += runtime.suppressValue(t_47, env.opts.autoescape);
output += "\">\n            ";
frame = frame.push();
var t_50 = runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "filters")),"amenity");
if(t_50) {t_50 = runtime.fromIterator(t_50);
var t_49 = t_50.length;
for(var t_48=0; t_48 < t_50.length; t_48++) {
var t_51 = t_50[t_48];
frame.set("a", t_51);
frame.set("loop.index", t_48 + 1);
frame.set("loop.index0", t_48);
frame.set("loop.revindex", t_49 - t_48);
frame.set("loop.revindex0", t_49 - t_48 - 1);
frame.set("loop.first", t_48 === 0);
frame.set("loop.last", t_48 === t_49 - 1);
frame.set("loop.length", t_49);
output += "<input type=\"hidden\" name=\"amenity\" value=\"";
output += runtime.suppressValue(t_51, env.opts.autoescape);
output += "\">";
;
}
}
frame = frame.pop();
output += "\n            ";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "filters")),"commute")) {
output += "<input type=\"hidden\" name=\"commute\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "filters")),"commute"), env.opts.autoescape);
output += "\">";
;
}
output += "\n            ";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "filters")),"home_type")) {
output += "<input type=\"hidden\" name=\"home_type\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "filters")),"home_type"), env.opts.autoescape);
output += "\">";
;
}
output += "\n            ";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "filters")),"max_rent")) {
output += "<input type=\"hidden\" name=\"max_rent\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "filters")),"max_rent"), env.opts.autoescape);
output += "\">";
;
}
output += "\n            ";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "filters")),"beds")) {
output += "<input type=\"hidden\" name=\"beds\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "filters")),"beds"), env.opts.autoescape);
output += "\">";
;
}
output += "\n            ";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "filters")),"group")) {
output += "<input type=\"hidden\" name=\"group\" value=\"1\">";
;
}
output += "\n            <button type=\"submit\" class=\"btn btn-";
output += runtime.suppressValue(env.getFilter("lower").call(context, t_47), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(t_47, env.opts.autoescape);
output += "</button>\n        </form>\n        ";
;
}
}
frame = frame.pop();
output += "\n    </div>\n    ";
;
}
else {
if(runtime.contextOrFrameLookup(context, frame, "filtered_out")) {
output += "\n    <div class=\"empty-state\">\n        <h1>No Floor plans match these filters</h1>\n        <p>You still have plans to swipe. <a href=\"";
output += runtime.suppressValue((lineno = 102, colno = 61, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["deck"])), env.opts.autoescape);
output += "\">Clear the filters</a> or loosen them.</p>\n    </div>\n    ";
;
}
else {
output += "\n    <div class=\"empty-state more-coming\">\n        <h1>More places on the way</h1>\n        <p>You're all caught up. New places are added as they're listed, so check back soon.</p>\n        <div class=\"form-actions\">\n            <a class=\"btn btn-primary\" href=\"";
output += runtime.suppressValue((lineno = 109, colno = 55, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["likes"])), env.opts.autoescape);
output += "\">See your Likes</a>\n            <form method=\"post\" action=\"";
output += runtime.suppressValue((lineno = 110, colno = 50, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["reset_swipes"])), env.opts.autoescape);
output += "\"\n                  onsubmit='return confirm(";
output += runtime.suppressValue(env.getFilter("tojson").call(context, "See the places you passed on again? Your Likes stay."), env.opts.autoescape);
output += ");'>\n                <button class=\"btn btn-quiet\" type=\"submit\">Reset my Passes</button>\n            </form>\n        </div>\n    </div>\n    ";
;
}
;
}
output += "\n</div>\n</div>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_scripts(env, context, frame, runtime, cb) {
var lineno = 120;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "<script src=\"";
output += runtime.suppressValue((lineno = 120, colno = 40, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "asset"), "asset", context, ["js/swipe.js"])), env.opts.autoescape);
output += "\" defer></script>";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_title: b_title,
b_content: b_content,
b_scripts: b_scripts,
root: root
};

})();
})();

(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["likes.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("layouts/base.html", true, "likes.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
output += "\n";
env.getTemplate("macros.html", false, "likes.html", false, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
t_4.getExported(function(t_6,t_4) {
if(t_6) { cb(t_6); return; }
if(Object.prototype.hasOwnProperty.call(t_4, "plan_tile")) {
var t_7 = t_4.plan_tile;
} else {
cb(new Error("cannot import 'plan_tile'")); return;
}
context.setVariable("plan_tile", t_7);
if(Object.prototype.hasOwnProperty.call(t_4, "route_url")) {
var t_8 = t_4.route_url;
} else {
cb(new Error("cannot import 'route_url'")); return;
}
context.setVariable("route_url", t_8);
if(Object.prototype.hasOwnProperty.call(t_4, "sort_switch")) {
var t_9 = t_4.sort_switch;
} else {
cb(new Error("cannot import 'sort_switch'")); return;
}
context.setVariable("sort_switch", t_9);
output += "\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_11,t_10) {
if(t_11) { cb(t_11); return; }
output += t_10;
output += "\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("content"))(env, context, frame, runtime, function(t_13,t_12) {
if(t_13) { cb(t_13); return; }
output += t_12;
output += "\n";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_title(env, context, frame, runtime, cb) {
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "Likes";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 3;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n<div class=\"screen\">\n    <header class=\"screen-head\">\n        <h1>Likes</h1>\n        ";
output += runtime.suppressValue((lineno = 7, colno = 22, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "sort_switch"), "sort_switch", context, ["likes",runtime.contextOrFrameLookup(context, frame, "sort"),(runtime.contextOrFrameLookup(context, frame, "show") == "passed"?{"show": "passed"}:{})])), env.opts.autoescape);
output += "\n    </header>\n    <nav class=\"view-tabs\" aria-label=\"Likes or Passes\">\n        <a href=\"";
output += runtime.suppressValue((lineno = 10, colno = 27, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["likes",((runtime.contextOrFrameLookup(context, frame, "sort") != "cheapest"?{"sort": runtime.contextOrFrameLookup(context, frame, "sort")}:{}))])), env.opts.autoescape);
output += "\"";
if(runtime.contextOrFrameLookup(context, frame, "show") == "liked") {
output += " aria-current=\"page\"";
;
}
output += ">Likes <span class=\"count\">";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "liked"), env.opts.autoescape);
output += "</span></a>\n        <a href=\"";
output += runtime.suppressValue((lineno = 11, colno = 27, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["likes",((runtime.contextOrFrameLookup(context, frame, "sort") != "cheapest"?{"sort": runtime.contextOrFrameLookup(context, frame, "sort")}:{})),runtime.makeKeywordArgs({"show": "passed"})])), env.opts.autoescape);
output += "\"";
if(runtime.contextOrFrameLookup(context, frame, "show") == "passed") {
output += " aria-current=\"page\"";
;
}
output += ">Passed <span class=\"count\">";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "passed"), env.opts.autoescape);
output += "</span></a>\n    </nav>\n    ";
if(runtime.contextOrFrameLookup(context, frame, "plans")) {
output += "\n    <ol class=\"tile-grid\">\n        ";
frame = frame.push();
var t_16 = runtime.contextOrFrameLookup(context, frame, "plans");
if(t_16) {t_16 = runtime.fromIterator(t_16);
var t_15 = t_16.length;
for(var t_14=0; t_14 < t_16.length; t_14++) {
var t_17 = t_16[t_14];
frame.set("p", t_17);
frame.set("loop.index", t_14 + 1);
frame.set("loop.index0", t_14);
frame.set("loop.revindex", t_15 - t_14);
frame.set("loop.revindex0", t_15 - t_14 - 1);
frame.set("loop.first", t_14 === 0);
frame.set("loop.last", t_14 === t_15 - 1);
frame.set("loop.length", t_15);
output += "\n        <li class=\"tile\" data-plan-id=\"";
output += runtime.suppressValue(runtime.memberLookup((t_17),"floor_plan_id"), env.opts.autoescape);
output += "\">\n            ";
output += runtime.suppressValue((lineno = 17, colno = 24, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "plan_tile"), "plan_tile", context, [t_17,runtime.makeKeywordArgs({"came_from": "likes","link_to": ((env.getFilter("distance").call(context, t_17)?(lineno = 17, colno = 65, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "route_url"), "route_url", context, [runtime.memberLookup((t_17),"complex_id"),"likes"])):null))})])), env.opts.autoescape);
output += "\n            <div class=\"tile-actions\">\n                ";
if(runtime.contextOrFrameLookup(context, frame, "show") == "liked") {
output += "\n                <form method=\"post\" action=\"";
output += runtime.suppressValue((lineno = 20, colno = 54, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["likes_pass",runtime.makeKeywordArgs({"floor_plan_id": runtime.memberLookup((t_17),"floor_plan_id")})])), env.opts.autoescape);
output += "\">";
if(runtime.contextOrFrameLookup(context, frame, "sort") != "cheapest") {
output += "<input type=\"hidden\" name=\"sort\" value=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "sort"), env.opts.autoescape);
output += "\">";
;
}
output += "\n                    <button class=\"btn btn-text\" type=\"submit\">Move to Passed</button>\n                </form>\n                ";
;
}
else {
output += "\n                <form method=\"post\" action=\"";
output += runtime.suppressValue((lineno = 24, colno = 54, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["likes_like",runtime.makeKeywordArgs({"floor_plan_id": runtime.memberLookup((t_17),"floor_plan_id")})])), env.opts.autoescape);
output += "\">";
if(runtime.contextOrFrameLookup(context, frame, "sort") != "cheapest") {
output += "<input type=\"hidden\" name=\"sort\" value=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "sort"), env.opts.autoescape);
output += "\">";
;
}
output += "\n                    <button class=\"btn btn-text\" type=\"submit\">Move to Liked</button>\n                </form>\n                ";
;
}
output += "\n                <form method=\"post\" action=\"";
output += runtime.suppressValue((lineno = 28, colno = 54, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["likes_undo",runtime.makeKeywordArgs({"floor_plan_id": runtime.memberLookup((t_17),"floor_plan_id")})])), env.opts.autoescape);
output += "\">";
if(runtime.contextOrFrameLookup(context, frame, "sort") != "cheapest") {
output += "<input type=\"hidden\" name=\"sort\" value=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "sort"), env.opts.autoescape);
output += "\">";
;
}
output += "\n                    <button class=\"btn btn-text\" type=\"submit\">Undo, back to deck</button>\n                </form>\n            </div>\n        </li>\n        ";
;
}
}
frame = frame.pop();
output += "\n    </ol>\n    ";
;
}
else {
if(runtime.contextOrFrameLookup(context, frame, "show") == "liked") {
output += "\n    <div class=\"empty-state\">\n        <h2>You have no Likes yet</h2>\n        <p>Floor plans you Like on the deck land here, sorted by price.</p>\n        <a class=\"btn btn-primary\" href=\"";
output += runtime.suppressValue((lineno = 39, colno = 51, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["deck"])), env.opts.autoescape);
output += "\">Go to the deck</a>\n    </div>\n    ";
;
}
else {
output += "\n    <div class=\"empty-state\">\n        <h2>You haven't passed on anything</h2>\n        <p>Floor plans you Pass on show up here, so you can change your mind.</p>\n    </div>\n    ";
;
}
;
}
output += "\n</div>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_title: b_title,
b_content: b_content,
root: root
};

})();
})();

(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["match.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("layouts/base.html", true, "match.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
output += "\n";
env.getTemplate("macros.html", false, "match.html", false, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
t_4.getExported(function(t_6,t_4) {
if(t_6) { cb(t_6); return; }
if(Object.prototype.hasOwnProperty.call(t_4, "plan_tile")) {
var t_7 = t_4.plan_tile;
} else {
cb(new Error("cannot import 'plan_tile'")); return;
}
context.setVariable("plan_tile", t_7);
if(Object.prototype.hasOwnProperty.call(t_4, "avatar")) {
var t_8 = t_4.avatar;
} else {
cb(new Error("cannot import 'avatar'")); return;
}
context.setVariable("avatar", t_8);
if(Object.prototype.hasOwnProperty.call(t_4, "sort_switch")) {
var t_9 = t_4.sort_switch;
} else {
cb(new Error("cannot import 'sort_switch'")); return;
}
context.setVariable("sort_switch", t_9);
output += "\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_11,t_10) {
if(t_11) { cb(t_11); return; }
output += t_10;
output += "\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("content"))(env, context, frame, runtime, function(t_13,t_12) {
if(t_13) { cb(t_13); return; }
output += t_12;
output += "\n";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_title(env, context, frame, runtime, cb) {
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "Roommate match";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 3;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n<div class=\"screen\">\n    <header class=\"screen-head stacked\">\n        <h1>Roommate match</h1>\n        <p class=\"lede\">The places you and a roommate both Liked: the ones worth touring together.</p>\n    </header>\n    ";
var tasks = [];
tasks.push(
function(callback) {
env.getTemplate("_match_tabs.html", false, "match.html", false, function(t_15,t_14) {
if(t_15) { cb(t_15); return; }
callback(null,t_14);});
});
tasks.push(
function(template, callback){
template.render(context.getVariables(), frame, function(t_17,t_16) {
if(t_17) { cb(t_17); return; }
callback(null,t_16);});
});
tasks.push(
function(result, callback){
output += result;
callback(null);
});
env.waterfall(tasks, function(){
output += "\n    ";
if(runtime.contextOrFrameLookup(context, frame, "others")) {
output += "\n    <ul class=\"roommates\">\n        ";
frame = frame.push();
var t_20 = runtime.contextOrFrameLookup(context, frame, "others");
if(t_20) {t_20 = runtime.fromIterator(t_20);
var t_19 = t_20.length;
for(var t_18=0; t_18 < t_20.length; t_18++) {
var t_21 = t_20[t_18];
frame.set("s", t_21);
frame.set("loop.index", t_18 + 1);
frame.set("loop.index0", t_18);
frame.set("loop.revindex", t_19 - t_18);
frame.set("loop.revindex0", t_19 - t_18 - 1);
frame.set("loop.first", t_18 === 0);
frame.set("loop.last", t_18 === t_19 - 1);
frame.set("loop.length", t_19);
output += "\n        <li><a class=\"roommate\" href=\"";
output += runtime.suppressValue((lineno = 13, colno = 48, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["match",runtime.makeKeywordArgs({"with": runtime.memberLookup((t_21),"student_id")})])), env.opts.autoescape);
output += "\"";
if(runtime.contextOrFrameLookup(context, frame, "other") && runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "other")),"student_id") == runtime.memberLookup((t_21),"student_id")) {
output += " aria-current=\"page\"";
;
}
output += ">\n            ";
output += runtime.suppressValue((lineno = 14, colno = 21, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "avatar"), "avatar", context, [t_21,"large"])), env.opts.autoescape);
output += "\n            <span class=\"roommate-text\">\n                <span class=\"roommate-name\">";
output += runtime.suppressValue(runtime.memberLookup((t_21),"display_name"), env.opts.autoescape);
output += "</span>\n                <span class=\"roommate-meta\">";
if(runtime.memberLookup((t_21),"in_common")) {
output += runtime.suppressValue(runtime.memberLookup((t_21),"in_common"), env.opts.autoescape);
output += " in common · from ";
output += runtime.suppressValue(env.getFilter("money").call(context, runtime.memberLookup((t_21),"from_rent")), env.opts.autoescape);
;
}
else {
output += "Nothing in common yet";
;
}
output += "</span>\n            </span>\n        </a></li>\n        ";
;
}
}
frame = frame.pop();
output += "\n    </ul>\n    ";
;
}
else {
output += "\n    <div class=\"empty-state\">\n        <p>You're the only Student so far. <a href=\"";
output += runtime.suppressValue((lineno = 24, colno = 62, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["student_new"])), env.opts.autoescape);
output += "\">Add a roommate's profile</a> to compare.</p>\n    </div>\n    ";
;
}
output += "\n\n    ";
if(runtime.contextOrFrameLookup(context, frame, "other")) {
output += "\n        ";
if(runtime.contextOrFrameLookup(context, frame, "plans")) {
output += "\n        <section class=\"pair\">\n            <span class=\"pair-faces\" aria-hidden=\"true\">";
output += runtime.suppressValue((lineno = 31, colno = 65, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "avatar"), "avatar", context, [runtime.contextOrFrameLookup(context, frame, "current_student"),"large"])), env.opts.autoescape);
output += runtime.suppressValue((lineno = 31, colno = 103, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "avatar"), "avatar", context, [runtime.contextOrFrameLookup(context, frame, "other"),"large"])), env.opts.autoescape);
output += "</span>\n            <div class=\"pair-text\">\n                <h2>You &amp; ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "other")),"display_name"), env.opts.autoescape);
output += "</h2>\n                <p><span class=\"pair-figure\">";
output += runtime.suppressValue(env.getFilter("length").call(context, runtime.contextOrFrameLookup(context, frame, "plans")), env.opts.autoescape);
output += "</span> place";
output += runtime.suppressValue((env.getFilter("length").call(context, runtime.contextOrFrameLookup(context, frame, "plans")) != 1?"s":""), env.opts.autoescape);
output += " you both Liked · from ";
output += runtime.suppressValue(env.getFilter("money").call(context, runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "plans")),0)),"rent")), env.opts.autoescape);
output += " per person</p>\n            </div>\n        </section>\n        ";
output += runtime.suppressValue((lineno = 37, colno = 22, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "sort_switch"), "sort_switch", context, ["match",runtime.contextOrFrameLookup(context, frame, "sort"),{"with": runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "other")),"student_id")}])), env.opts.autoescape);
output += "\n        <ol class=\"tile-grid\">\n            ";
frame = frame.push();
var t_24 = runtime.contextOrFrameLookup(context, frame, "plans");
if(t_24) {t_24 = runtime.fromIterator(t_24);
var t_23 = t_24.length;
for(var t_22=0; t_22 < t_24.length; t_22++) {
var t_25 = t_24[t_22];
frame.set("p", t_25);
frame.set("loop.index", t_22 + 1);
frame.set("loop.index0", t_22);
frame.set("loop.revindex", t_23 - t_22);
frame.set("loop.revindex0", t_23 - t_22 - 1);
frame.set("loop.first", t_22 === 0);
frame.set("loop.last", t_22 === t_23 - 1);
frame.set("loop.length", t_23);
output += "\n            <li class=\"tile\" data-plan-id=\"";
output += runtime.suppressValue(runtime.memberLookup((t_25),"floor_plan_id"), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue((lineno = 40, colno = 78, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "plan_tile"), "plan_tile", context, [t_25,runtime.makeKeywordArgs({"show_address": true,"came_from": "match"})])), env.opts.autoescape);
output += "</li>\n            ";
;
}
}
frame = frame.pop();
output += "\n        </ol>\n        ";
;
}
else {
output += "\n        <div class=\"empty-state\">\n            <h2>You and ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "other")),"display_name"), env.opts.autoescape);
output += " have no Floor plans in common yet</h2>\n            <p>Both of you keep swiping; plans you both Like show up here.</p>\n            <a class=\"btn btn-primary\" href=\"";
output += runtime.suppressValue((lineno = 47, colno = 55, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["deck"])), env.opts.autoescape);
output += "\">Go to the deck</a>\n        </div>\n        ";
;
}
output += "\n    ";
;
}
else {
if(runtime.contextOrFrameLookup(context, frame, "others")) {
output += "\n    <div class=\"empty-state\">\n        <h2>No matches yet</h2>\n        <p>Once you and a roommate Like the same Floor plan, it shows up here.</p>\n        <a class=\"btn btn-primary\" href=\"";
output += runtime.suppressValue((lineno = 54, colno = 51, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["deck"])), env.opts.autoescape);
output += "\">Go to the deck</a>\n    </div>\n    ";
;
}
;
}
output += "\n</div>\n";
cb(null, output);
});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_title: b_title,
b_content: b_content,
root: root
};

})();
})();

(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["group.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("layouts/base.html", true, "group.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
output += "\n";
env.getTemplate("macros.html", false, "group.html", false, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
t_4.getExported(function(t_6,t_4) {
if(t_6) { cb(t_6); return; }
if(Object.prototype.hasOwnProperty.call(t_4, "plan_tile")) {
var t_7 = t_4.plan_tile;
} else {
cb(new Error("cannot import 'plan_tile'")); return;
}
context.setVariable("plan_tile", t_7);
if(Object.prototype.hasOwnProperty.call(t_4, "avatar")) {
var t_8 = t_4.avatar;
} else {
cb(new Error("cannot import 'avatar'")); return;
}
context.setVariable("avatar", t_8);
output += "\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_10,t_9) {
if(t_10) { cb(t_10); return; }
output += t_9;
output += "\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("content"))(env, context, frame, runtime, function(t_12,t_11) {
if(t_12) { cb(t_12); return; }
output += t_11;
output += "\n";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_title(env, context, frame, runtime, cb) {
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "House hunt";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 3;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n<div class=\"screen\">\n    <header class=\"screen-head stacked\">\n        <h1>House hunt</h1>\n        <p class=\"lede\">Your group's places, ranked by how much you all agree.</p>\n    </header>\n    ";
var tasks = [];
tasks.push(
function(callback) {
env.getTemplate("_match_tabs.html", false, "group.html", false, function(t_14,t_13) {
if(t_14) { cb(t_14); return; }
callback(null,t_13);});
});
tasks.push(
function(template, callback){
template.render(context.getVariables(), frame, function(t_16,t_15) {
if(t_16) { cb(t_16); return; }
callback(null,t_15);});
});
tasks.push(
function(result, callback){
output += result;
callback(null);
});
env.waterfall(tasks, function(){
output += "\n\n    ";
if(runtime.contextOrFrameLookup(context, frame, "hunt")) {
output += "\n    <section class=\"pair hunt-banner\">\n        <span class=\"pair-faces\" aria-hidden=\"true\">";
frame = frame.push();
var t_19 = runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "hunt")),"members");
if(t_19) {t_19 = runtime.fromIterator(t_19);
var t_18 = t_19.length;
for(var t_17=0; t_17 < t_19.length; t_17++) {
var t_20 = t_19[t_17];
frame.set("m", t_20);
frame.set("loop.index", t_17 + 1);
frame.set("loop.index0", t_17);
frame.set("loop.revindex", t_18 - t_17);
frame.set("loop.revindex0", t_18 - t_17 - 1);
frame.set("loop.first", t_17 === 0);
frame.set("loop.last", t_17 === t_18 - 1);
frame.set("loop.length", t_18);
output += runtime.suppressValue((lineno = 13, colno = 88, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "avatar"), "avatar", context, [t_20,"large"])), env.opts.autoescape);
;
}
}
frame = frame.pop();
output += "</span>\n        <div class=\"pair-text\">\n            <h2>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "hunt")),"name"), env.opts.autoescape);
output += "</h2>\n            <p>";
output += runtime.suppressValue(env.getFilter("length").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "hunt")),"members")), env.opts.autoescape);
output += " ";
output += runtime.suppressValue((env.getFilter("length").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "hunt")),"members")) == 1?"person":"people"), env.opts.autoescape);
output += " · looking for ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "fit")),"size"), env.opts.autoescape);
output += "+ bedroom";
output += runtime.suppressValue((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "fit")),"size") != 1?"s":""), env.opts.autoescape);
if(!env.getTest("null").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "fit")),"budget")) === true) {
output += " · within everyone's budget";
;
}
output += "</p>\n        </div>\n        <a class=\"btn btn-primary hunt-cta\" href=\"";
output += runtime.suppressValue((lineno = 18, colno = 60, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["deck",runtime.makeKeywordArgs({"group": 1})])), env.opts.autoescape);
output += "\">Swipe for the group</a>\n    </section>\n\n    ";
frame = frame.push();
var t_23 = runtime.contextOrFrameLookup(context, frame, "holdouts");
if(t_23) {t_23 = runtime.fromIterator(t_23);
var t_21;
if(runtime.isArray(t_23)) {
var t_22 = t_23.length;
for(t_21=0; t_21 < t_23.length; t_21++) {
var t_24 = t_23[t_21][0];
frame.set("[object Object]", t_23[t_21][0]);
var t_25 = t_23[t_21][1];
frame.set("[object Object]", t_23[t_21][1]);
frame.set("loop.index", t_21 + 1);
frame.set("loop.index0", t_21);
frame.set("loop.revindex", t_22 - t_21);
frame.set("loop.revindex0", t_22 - t_21 - 1);
frame.set("loop.first", t_21 === 0);
frame.set("loop.last", t_21 === t_22 - 1);
frame.set("loop.length", t_22);
output += "\n    <p class=\"hunt-nudge\" role=\"note\"><strong>Worth a chat:</strong> ";
output += runtime.suppressValue(t_24, env.opts.autoescape);
output += " passed on ";
output += runtime.suppressValue(t_25, env.opts.autoescape);
output += " places everyone else Liked.</p>\n    ";
;
}
} else {
t_21 = -1;
var t_22 = runtime.keys(t_23).length;
for(var t_26 in t_23) {
t_21++;
var t_27 = t_23[t_26];
frame.set("name", t_26);
frame.set("n", t_27);
frame.set("loop.index", t_21 + 1);
frame.set("loop.index0", t_21);
frame.set("loop.revindex", t_22 - t_21);
frame.set("loop.revindex0", t_22 - t_21 - 1);
frame.set("loop.first", t_21 === 0);
frame.set("loop.last", t_21 === t_22 - 1);
frame.set("loop.length", t_22);
output += "\n    <p class=\"hunt-nudge\" role=\"note\"><strong>Worth a chat:</strong> ";
output += runtime.suppressValue(t_26, env.opts.autoescape);
output += " passed on ";
output += runtime.suppressValue(t_27, env.opts.autoescape);
output += " places everyone else Liked.</p>\n    ";
;
}
}
}
frame = frame.pop();
output += "\n\n    <div class=\"hunt-grid\">\n        <div class=\"hunt-main\">\n            ";
if(runtime.contextOrFrameLookup(context, frame, "shortlist")) {
output += "\n            <ol class=\"tile-grid\">\n                ";
frame = frame.push();
var t_30 = runtime.contextOrFrameLookup(context, frame, "shortlist");
if(t_30) {t_30 = runtime.fromIterator(t_30);
var t_29 = t_30.length;
for(var t_28=0; t_28 < t_30.length; t_28++) {
var t_31 = t_30[t_28];
frame.set("p", t_31);
frame.set("loop.index", t_28 + 1);
frame.set("loop.index0", t_28);
frame.set("loop.revindex", t_29 - t_28);
frame.set("loop.revindex0", t_29 - t_28 - 1);
frame.set("loop.first", t_28 === 0);
frame.set("loop.last", t_28 === t_29 - 1);
frame.set("loop.length", t_29);
output += "\n                <li class=\"tile\" data-plan-id=\"";
output += runtime.suppressValue(runtime.memberLookup((t_31),"floor_plan_id"), env.opts.autoescape);
output += "\">\n                    ";
output += runtime.suppressValue((lineno = 31, colno = 32, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "plan_tile"), "plan_tile", context, [t_31,runtime.makeKeywordArgs({"show_address": true,"came_from": "group"})])), env.opts.autoescape);
output += "\n                    <p class=\"hunt-verdict tone-";
output += runtime.suppressValue(runtime.memberLookup((t_31),"tone"), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(runtime.memberLookup((t_31),"verdict"), env.opts.autoescape);
output += "</p>\n                    <p class=\"hunt-votes\">";
output += runtime.suppressValue(env.getFilter("length").call(context, runtime.memberLookup((t_31),"liked")), env.opts.autoescape);
output += " of ";
output += runtime.suppressValue(env.getFilter("length").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "hunt")),"members")), env.opts.autoescape);
output += " Liked";
if(runtime.memberLookup((t_31),"too_small")) {
output += " · only ";
output += runtime.suppressValue(runtime.memberLookup((t_31),"beds"), env.opts.autoescape);
output += " bedroom";
output += runtime.suppressValue((runtime.memberLookup((t_31),"beds") != 1?"s":""), env.opts.autoescape);
;
}
output += "</p>\n                </li>\n                ";
;
}
}
frame = frame.pop();
output += "\n            </ol>\n            ";
;
}
else {
output += "\n            <div class=\"empty-state\">\n                <h2>Nothing Liked yet</h2>\n                <p>Places anyone in the group Likes show up here, with where everyone stands.</p>\n                <a class=\"btn btn-primary\" href=\"";
output += runtime.suppressValue((lineno = 41, colno = 59, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["deck",runtime.makeKeywordArgs({"group": 1})])), env.opts.autoescape);
output += "\">Swipe for the group</a>\n            </div>\n            ";
;
}
output += "\n        </div>\n\n        <aside class=\"hunt-side\">\n            <section class=\"card\">\n                <h2 class=\"card-title\">My budget</h2>\n                <p class=\"card-note\">Only you see this. The deck uses the lowest budget in the group without showing anyone's number.</p>\n                <form method=\"post\" action=\"";
output += runtime.suppressValue((lineno = 50, colno = 54, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["group_budget"])), env.opts.autoescape);
output += "\" class=\"hunt-budget\">\n                    <label class=\"visually-hidden\" for=\"h-budget\">My max price per month</label>\n                    <div class=\"price-field\">\n                        <span class=\"price-prefix\" aria-hidden=\"true\">$</span>\n                        <input class=\"form-control\" type=\"number\" inputmode=\"numeric\" min=\"1\" step=\"1\" name=\"max_rent\" id=\"h-budget\"\n                               placeholder=\"No limit\" value=\"";
output += runtime.suppressValue((!env.getTest("null").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "mine")),"max_rent")) === true?env.getFilter("int").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "mine")),"max_rent")):""), env.opts.autoescape);
output += "\">\n                    </div>\n                    <button class=\"btn btn-quiet\" type=\"submit\">Save</button>\n                </form>\n            </section>\n\n            <section class=\"card members\">\n                <h2 class=\"card-title\">Members</h2>\n                <ul class=\"member-list\">\n                    ";
frame = frame.push();
var t_34 = runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "hunt")),"members");
if(t_34) {t_34 = runtime.fromIterator(t_34);
var t_33 = t_34.length;
for(var t_32=0; t_32 < t_34.length; t_32++) {
var t_35 = t_34[t_32];
frame.set("m", t_35);
frame.set("loop.index", t_32 + 1);
frame.set("loop.index0", t_32);
frame.set("loop.revindex", t_33 - t_32);
frame.set("loop.revindex0", t_33 - t_32 - 1);
frame.set("loop.first", t_32 === 0);
frame.set("loop.last", t_32 === t_33 - 1);
frame.set("loop.length", t_33);
output += "\n                    <li>";
output += runtime.suppressValue((lineno = 65, colno = 33, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "avatar"), "avatar", context, [t_35])), env.opts.autoescape);
output += "<span class=\"member-name\">";
output += runtime.suppressValue(runtime.memberLookup((t_35),"display_name"), env.opts.autoescape);
if(runtime.memberLookup((t_35),"student_id") == runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "current_student")),"student_id")) {
output += " (you)";
;
}
output += "</span>\n                        <span class=\"member-meta\">";
output += runtime.suppressValue((!env.getTest("null").call(context, runtime.memberLookup((t_35),"max_rent")) === true?"Budget set":"No budget yet"), env.opts.autoescape);
output += "</span>\n                        ";
if(runtime.memberLookup((t_35),"student_id") != runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "current_student")),"student_id")) {
output += "\n                        <form method=\"post\" action=\"";
output += runtime.suppressValue((lineno = 68, colno = 62, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["group_remove"])), env.opts.autoescape);
output += "\" class=\"member-remove\"\n                              onsubmit='return confirm(";
output += runtime.suppressValue(env.getFilter("tojson").call(context, ("Remove " + "" + runtime.memberLookup((t_35),"display_name") + "" + " from " + "" + runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "hunt")),"name") + "" + "? Their Likes stay theirs.")), env.opts.autoescape);
output += ");'>\n                            <input type=\"hidden\" name=\"student_id\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((t_35),"student_id"), env.opts.autoescape);
output += "\">\n                            <button class=\"btn btn-text danger\" type=\"submit\" aria-label=\"Remove ";
output += runtime.suppressValue(runtime.memberLookup((t_35),"display_name"), env.opts.autoescape);
output += "\">Remove</button>\n                        </form>\n                        ";
;
}
output += "</li>\n                    ";
;
}
}
frame = frame.pop();
output += "\n                </ul>\n                ";
if(runtime.contextOrFrameLookup(context, frame, "free")) {
output += "\n                <form method=\"post\" action=\"";
output += runtime.suppressValue((lineno = 77, colno = 54, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["group_add"])), env.opts.autoescape);
output += "\" class=\"hunt-add\">\n                    <label class=\"visually-hidden\" for=\"h-add\">Add a roommate</label>\n                    <select class=\"form-select\" name=\"student_id\" id=\"h-add\">\n                        ";
frame = frame.push();
var t_38 = runtime.contextOrFrameLookup(context, frame, "free");
if(t_38) {t_38 = runtime.fromIterator(t_38);
var t_37 = t_38.length;
for(var t_36=0; t_36 < t_38.length; t_36++) {
var t_39 = t_38[t_36];
frame.set("s", t_39);
frame.set("loop.index", t_36 + 1);
frame.set("loop.index0", t_36);
frame.set("loop.revindex", t_37 - t_36);
frame.set("loop.revindex0", t_37 - t_36 - 1);
frame.set("loop.first", t_36 === 0);
frame.set("loop.last", t_36 === t_37 - 1);
frame.set("loop.length", t_37);
output += "<option value=\"";
output += runtime.suppressValue(runtime.memberLookup((t_39),"student_id"), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(runtime.memberLookup((t_39),"display_name"), env.opts.autoescape);
output += "</option>";
;
}
}
frame = frame.pop();
output += "\n                    </select>\n                    <button class=\"btn btn-quiet\" type=\"submit\">Add</button>\n                </form>\n                ";
;
}
output += "\n                <div class=\"hunt-exit\">\n                    <form method=\"post\" action=\"";
output += runtime.suppressValue((lineno = 86, colno = 58, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["group_leave"])), env.opts.autoescape);
output += "\"\n                          onsubmit='return confirm(";
output += runtime.suppressValue(env.getFilter("tojson").call(context, ("Leave " + "" + runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "hunt")),"name") + "" + "? Your Likes stay yours.")), env.opts.autoescape);
output += ");'>\n                        <button class=\"btn btn-text\" type=\"submit\">Leave ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "hunt")),"name"), env.opts.autoescape);
output += "</button>\n                    </form>\n                    <form method=\"post\" action=\"";
output += runtime.suppressValue((lineno = 90, colno = 58, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["group_delete"])), env.opts.autoescape);
output += "\"\n                          onsubmit='return confirm(";
output += runtime.suppressValue(env.getFilter("tojson").call(context, ("Delete " + "" + runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "hunt")),"name") + "" + " for everyone? Everyone keeps their Likes.")), env.opts.autoescape);
output += ");'>\n                        <button class=\"btn btn-text danger\" type=\"submit\">Delete ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "hunt")),"name"), env.opts.autoescape);
output += "</button>\n                    </form>\n                </div>\n            </section>\n        </aside>\n    </div>\n\n    ";
;
}
else {
output += "\n    <form method=\"post\" action=\"";
output += runtime.suppressValue((lineno = 100, colno = 42, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["group_create"])), env.opts.autoescape);
output += "\" class=\"form-stack hunt-start\">\n        <h2 class=\"card-title\">Start a House hunt</h2>\n        <p class=\"card-note\">Swipe as a group: the deck shows places with a bedroom for everyone, within everyone's budget, and you see where the whole group stands on each one.</p>\n        <label for=\"h-name\">Group name</label>\n        <input class=\"form-control\" type=\"text\" name=\"name\" id=\"h-name\" maxlength=\"50\" placeholder=\"The Hokie house\" required>\n        ";
if(runtime.contextOrFrameLookup(context, frame, "free")) {
output += "\n        <fieldset>\n            <legend>Who's in?</legend>\n            ";
frame = frame.push();
var t_42 = runtime.contextOrFrameLookup(context, frame, "free");
if(t_42) {t_42 = runtime.fromIterator(t_42);
var t_41 = t_42.length;
for(var t_40=0; t_40 < t_42.length; t_40++) {
var t_43 = t_42[t_40];
frame.set("s", t_43);
frame.set("loop.index", t_40 + 1);
frame.set("loop.index0", t_40);
frame.set("loop.revindex", t_41 - t_40);
frame.set("loop.revindex0", t_41 - t_40 - 1);
frame.set("loop.first", t_40 === 0);
frame.set("loop.last", t_40 === t_41 - 1);
frame.set("loop.length", t_41);
output += "\n            <label class=\"check\"><input type=\"checkbox\" name=\"member\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((t_43),"student_id"), env.opts.autoescape);
output += "\" id=\"h-member";
output += runtime.suppressValue(runtime.memberLookup((t_43),"student_id"), env.opts.autoescape);
output += "\"> ";
output += runtime.suppressValue(runtime.memberLookup((t_43),"display_name"), env.opts.autoescape);
output += "</label>\n            ";
;
}
}
frame = frame.pop();
output += "\n        </fieldset>\n        ";
;
}
else {
output += "\n        <p class=\"card-note\">Everyone else is already in a group. You can start one and add people later.</p>\n        ";
;
}
output += "\n        <div class=\"form-actions\"><button class=\"btn btn-primary\" type=\"submit\">Start the House hunt</button></div>\n    </form>\n    ";
;
}
output += "\n</div>\n";
cb(null, output);
});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_title: b_title,
b_content: b_content,
root: root
};

})();
})();

(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["settings.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("layouts/base.html", true, "settings.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
output += "\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
output += t_4;
output += "\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("content"))(env, context, frame, runtime, function(t_7,t_6) {
if(t_7) { cb(t_7); return; }
output += t_6;
output += "\n";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_title(env, context, frame, runtime, cb) {
var lineno = 1;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "Settings";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n<div class=\"screen narrow\">\n    <header class=\"screen-head\"><h1>Settings</h1></header>\n\n    <section class=\"card settings-card\">\n        ";
var tasks = [];
tasks.push(
function(callback) {
env.getTemplate("_student_switcher.html", false, "settings.html", false, function(t_9,t_8) {
if(t_9) { cb(t_9); return; }
callback(null,t_8);});
});
tasks.push(
function(template, callback){
template.render(context.getVariables(), frame, function(t_11,t_10) {
if(t_11) { cb(t_11); return; }
callback(null,t_10);});
});
tasks.push(
function(result, callback){
output += result;
callback(null);
});
env.waterfall(tasks, function(){
output += "\n    </section>\n\n    <section class=\"card settings-card\">\n        <form method=\"post\" action=\"";
output += runtime.suppressValue((lineno = 11, colno = 46, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["settings_appearance"])), env.opts.autoescape);
output += "\">\n            <fieldset>\n                <legend>Appearance</legend>\n                <div class=\"segmented\">\n                    ";
frame = frame.push();
var t_14 = runtime.contextOrFrameLookup(context, frame, "themes");
if(t_14) {t_14 = runtime.fromIterator(t_14);
var t_12;
if(runtime.isArray(t_14)) {
var t_13 = t_14.length;
for(t_12=0; t_12 < t_14.length; t_12++) {
var t_15 = t_14[t_12][0];
frame.set("[object Object]", t_14[t_12][0]);
var t_16 = t_14[t_12][1];
frame.set("[object Object]", t_14[t_12][1]);
frame.set("loop.index", t_12 + 1);
frame.set("loop.index0", t_12);
frame.set("loop.revindex", t_13 - t_12);
frame.set("loop.revindex0", t_13 - t_12 - 1);
frame.set("loop.first", t_12 === 0);
frame.set("loop.last", t_12 === t_13 - 1);
frame.set("loop.length", t_13);
output += "\n                    <input type=\"radio\" name=\"theme\" id=\"theme-";
output += runtime.suppressValue(t_15, env.opts.autoescape);
output += "\" value=\"";
output += runtime.suppressValue(t_15, env.opts.autoescape);
output += "\"";
if(runtime.contextOrFrameLookup(context, frame, "theme") == t_15) {
output += " checked";
;
}
output += " onchange=\"this.form.submit()\">\n                    <label for=\"theme-";
output += runtime.suppressValue(t_15, env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(t_16, env.opts.autoescape);
output += "</label>\n                    ";
;
}
} else {
t_12 = -1;
var t_13 = runtime.keys(t_14).length;
for(var t_17 in t_14) {
t_12++;
var t_18 = t_14[t_17];
frame.set("value", t_17);
frame.set("label", t_18);
frame.set("loop.index", t_12 + 1);
frame.set("loop.index0", t_12);
frame.set("loop.revindex", t_13 - t_12);
frame.set("loop.revindex0", t_13 - t_12 - 1);
frame.set("loop.first", t_12 === 0);
frame.set("loop.last", t_12 === t_13 - 1);
frame.set("loop.length", t_13);
output += "\n                    <input type=\"radio\" name=\"theme\" id=\"theme-";
output += runtime.suppressValue(t_17, env.opts.autoescape);
output += "\" value=\"";
output += runtime.suppressValue(t_17, env.opts.autoescape);
output += "\"";
if(runtime.contextOrFrameLookup(context, frame, "theme") == t_17) {
output += " checked";
;
}
output += " onchange=\"this.form.submit()\">\n                    <label for=\"theme-";
output += runtime.suppressValue(t_17, env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(t_18, env.opts.autoescape);
output += "</label>\n                    ";
;
}
}
}
frame = frame.pop();
output += "\n                </div>\n                <p class=\"card-note\">System matches your phone or laptop.</p>\n            </fieldset>\n            <noscript><button class=\"btn btn-quiet\" type=\"submit\">Save</button></noscript>\n        </form>\n    </section>\n\n    ";
if(runtime.contextOrFrameLookup(context, frame, "current_student")) {
output += "\n    <section class=\"card settings-card\">\n        <form method=\"post\" action=\"";
output += runtime.suppressValue((lineno = 28, colno = 46, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["settings_reset"])), env.opts.autoescape);
output += "\"\n              onsubmit='return confirm(";
output += runtime.suppressValue(env.getFilter("tojson").call(context, ("Clear all of " + "" + runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "current_student")),"display_name") + "" + "’s Likes and Passes? Every Floor plan goes back in the deck.")), env.opts.autoescape);
output += ");'>\n            <fieldset>\n                <legend>Start over</legend>\n                <p class=\"card-note\">Clears all of ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "current_student")),"display_name"), env.opts.autoescape);
output += "'s Likes and Passes, so every Floor plan is back in the deck. Other Students' swipes stay.</p>\n                <div class=\"form-actions\">\n                    <button class=\"btn btn-danger-quiet\" type=\"submit\">Reset my Likes and Passes</button>\n                </div>\n            </fieldset>\n        </form>\n    </section>\n    ";
;
}
output += "\n</div>\n";
cb(null, output);
});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_title: b_title,
b_content: b_content,
root: root
};

})();
})();

(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["students.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("layouts/base.html", true, "students.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
output += "\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
output += t_4;
output += "\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("content"))(env, context, frame, runtime, function(t_7,t_6) {
if(t_7) { cb(t_7); return; }
output += t_6;
output += "\n";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_title(env, context, frame, runtime, cb) {
var lineno = 1;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "Students";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n<div class=\"screen\">\n    <header class=\"screen-head\">\n        <h1>Students</h1>\n        <a class=\"btn btn-primary\" href=\"";
output += runtime.suppressValue((lineno = 6, colno = 51, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["student_new"])), env.opts.autoescape);
output += "\">Add a Student</a>\n    </header>\n    ";
var tasks = [];
tasks.push(
function(callback) {
env.getTemplate("_student_switcher.html", false, "students.html", false, function(t_9,t_8) {
if(t_9) { cb(t_9); return; }
callback(null,t_8);});
});
tasks.push(
function(template, callback){
template.render(context.getVariables(), frame, function(t_11,t_10) {
if(t_11) { cb(t_11); return; }
callback(null,t_10);});
});
tasks.push(
function(result, callback){
output += result;
callback(null);
});
env.waterfall(tasks, function(){
output += "\n    <ul class=\"rows\">\n    ";
frame = frame.push();
var t_14 = runtime.contextOrFrameLookup(context, frame, "students");
if(t_14) {t_14 = runtime.fromIterator(t_14);
var t_13 = t_14.length;
for(var t_12=0; t_12 < t_14.length; t_12++) {
var t_15 = t_14[t_12];
frame.set("s", t_15);
frame.set("loop.index", t_12 + 1);
frame.set("loop.index0", t_12);
frame.set("loop.revindex", t_13 - t_12);
frame.set("loop.revindex0", t_13 - t_12 - 1);
frame.set("loop.first", t_12 === 0);
frame.set("loop.last", t_12 === t_13 - 1);
frame.set("loop.length", t_13);
output += "\n        <li class=\"row-item\">\n            <span class=\"row-main\">\n                <span class=\"row-title\">";
output += runtime.suppressValue(runtime.memberLookup((t_15),"display_name"), env.opts.autoescape);
output += "</span>\n                <span class=\"row-sub\">";
output += runtime.suppressValue(runtime.memberLookup((t_15),"likes") || 0, env.opts.autoescape);
output += " Likes · ";
output += runtime.suppressValue(runtime.memberLookup((t_15),"swipes"), env.opts.autoescape);
output += " Swipes</span>\n            </span>\n            <span class=\"row-meta\">\n                <a class=\"btn btn-quiet btn-sm\" href=\"";
output += runtime.suppressValue((lineno = 17, colno = 64, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["student_edit",runtime.makeKeywordArgs({"student_id": runtime.memberLookup((t_15),"student_id")})])), env.opts.autoescape);
output += "\">Rename</a>\n                <form class=\"inline-form\" method=\"post\" action=\"";
output += runtime.suppressValue((lineno = 18, colno = 74, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["student_delete",runtime.makeKeywordArgs({"student_id": runtime.memberLookup((t_15),"student_id")})])), env.opts.autoescape);
output += "\"\n                      onsubmit='return confirm(";
output += runtime.suppressValue(env.getFilter("tojson").call(context, ("Delete " + "" + runtime.memberLookup((t_15),"display_name") + "" + " and all of their Swipes?")), env.opts.autoescape);
output += ");'>\n                    <button class=\"btn btn-danger-quiet btn-sm\" type=\"submit\">Delete</button>\n                </form>\n            </span>\n        </li>\n    ";
;
}
}
if (!t_13) {
output += "\n        <li class=\"empty\">No Students yet. Add one to start swiping.</li>\n    ";
}
frame = frame.pop();
output += "\n    </ul>\n</div>\n";
cb(null, output);
});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_title: b_title,
b_content: b_content,
root: root
};

})();
})();

(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["student_form.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("layouts/base.html", true, "student_form.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
output += "\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
output += t_4;
output += "\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("content"))(env, context, frame, runtime, function(t_7,t_6) {
if(t_7) { cb(t_7); return; }
output += t_6;
output += "\n";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_title(env, context, frame, runtime, cb) {
var lineno = 1;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "student")?"Rename Student":"Add a Student"), env.opts.autoescape);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n<div class=\"screen narrow\">\n    <header class=\"screen-head\"><h1>";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "student")?"Rename " + "" + runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "student")),"display_name"):"Add a Student"), env.opts.autoescape);
output += "</h1></header>\n    <form method=\"post\" class=\"form-stack\">\n        <label for=\"display_name\">Display name</label>\n        <input type=\"text\" name=\"display_name\" id=\"display_name\" class=\"form-control\" value=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "name"), env.opts.autoescape);
output += "\" autocomplete=\"nickname\">\n        <p class=\"hint\">Required, up to 50 characters, and not already taken.</p>\n        <div class=\"form-actions\">\n            <button type=\"submit\" class=\"btn btn-primary\">Save</button>\n            <a class=\"btn btn-quiet\" href=\"";
output += runtime.suppressValue((lineno = 11, colno = 53, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["students"])), env.opts.autoescape);
output += "\">Cancel</a>\n        </div>\n    </form>\n</div>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_title: b_title,
b_content: b_content,
root: root
};

})();
})();

(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["complexes.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("layouts/base.html", true, "complexes.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
output += "\n";
env.getTemplate("macros.html", false, "complexes.html", false, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
t_4.getExported(function(t_6,t_4) {
if(t_6) { cb(t_6); return; }
if(Object.prototype.hasOwnProperty.call(t_4, "drawing")) {
var t_7 = t_4.drawing;
} else {
cb(new Error("cannot import 'drawing'")); return;
}
context.setVariable("drawing", t_7);
if(Object.prototype.hasOwnProperty.call(t_4, "commute_pill")) {
var t_8 = t_4.commute_pill;
} else {
cb(new Error("cannot import 'commute_pill'")); return;
}
context.setVariable("commute_pill", t_8);
if(Object.prototype.hasOwnProperty.call(t_4, "tint")) {
var t_9 = t_4.tint;
} else {
cb(new Error("cannot import 'tint'")); return;
}
context.setVariable("tint", t_9);
output += "\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_11,t_10) {
if(t_11) { cb(t_11); return; }
output += t_10;
output += "\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("content"))(env, context, frame, runtime, function(t_13,t_12) {
if(t_13) { cb(t_13); return; }
output += t_12;
output += "\n";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_title(env, context, frame, runtime, cb) {
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "Complexes";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 3;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n<div class=\"screen\">\n    <header class=\"screen-head\">\n        <h1>Complexes</h1>\n        \n    </header>\n    \n    <ul class=\"complex-list\">\n    ";
frame = frame.push();
var t_16 = runtime.contextOrFrameLookup(context, frame, "complexes");
if(t_16) {t_16 = runtime.fromIterator(t_16);
var t_15 = t_16.length;
for(var t_14=0; t_14 < t_16.length; t_14++) {
var t_17 = t_16[t_14];
frame.set("c", t_17);
frame.set("loop.index", t_14 + 1);
frame.set("loop.index0", t_14);
frame.set("loop.revindex", t_15 - t_14);
frame.set("loop.revindex0", t_15 - t_14 - 1);
frame.set("loop.first", t_14 === 0);
frame.set("loop.last", t_14 === t_15 - 1);
frame.set("loop.length", t_15);
output += "\n        ";
if(runtime.memberLookup((t_17),"starts_group")) {
output += "<li class=\"group-head\">";
output += runtime.suppressValue(runtime.memberLookup((t_17),"commute"), env.opts.autoescape);
output += "</li>";
;
}
output += "\n        <li class=\"complex-row\">\n            <div class=\"complex-info\">\n            <a class=\"complex-main\" href=\"";
output += runtime.suppressValue((lineno = 15, colno = 52, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["complex_detail",runtime.makeKeywordArgs({"complex_id": runtime.memberLookup((t_17),"complex_id")})])), env.opts.autoescape);
output += "\">\n                <span class=\"complex-name\">";
output += runtime.suppressValue(runtime.memberLookup((t_17),"name"), env.opts.autoescape);
output += "</span>\n                <span class=\"tile-meta\">";
output += runtime.suppressValue(runtime.memberLookup((t_17),"home_type"), env.opts.autoescape);
output += " · ";
output += runtime.suppressValue(runtime.memberLookup((t_17),"address"), env.opts.autoescape);
output += "</span>\n                <span class=\"tile-meta\">";
output += runtime.suppressValue((lineno = 18, colno = 55, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "commute_pill"), "commute_pill", context, [runtime.memberLookup((t_17),"commute")])), env.opts.autoescape);
output += "\n                    <span data-plan-count=\"";
output += runtime.suppressValue(runtime.memberLookup((t_17),"plan_count"), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(runtime.memberLookup((t_17),"plan_count"), env.opts.autoescape);
output += " plans";
if(runtime.memberLookup((t_17),"from_rent")) {
output += " from <span class=\"money small\">";
output += runtime.suppressValue(env.getFilter("money").call(context, runtime.memberLookup((t_17),"from_rent")), env.opts.autoescape);
output += "</span>";
;
}
output += "</span></span>\n            </a>\n            ";
if(env.getFilter("distance").call(context, t_17)) {
output += "<a class=\"to-campus\" href=\"";
output += runtime.suppressValue((lineno = 21, colno = 68, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["map_view",{"from": "complexes"},runtime.makeKeywordArgs({"focus": runtime.memberLookup((t_17),"complex_id")})])), env.opts.autoescape);
output += "\">Directions to campus · ";
output += runtime.suppressValue(env.getFilter("distance").call(context, t_17), env.opts.autoescape);
output += "</a>";
;
}
output += "\n            </div>\n            <a class=\"mini-plans\" href=\"";
output += runtime.suppressValue((lineno = 23, colno = 50, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["complex_detail",runtime.makeKeywordArgs({"complex_id": runtime.memberLookup((t_17),"complex_id")})])), env.opts.autoescape);
output += "\" tabindex=\"-1\" aria-hidden=\"true\">\n                ";
frame = frame.push();
var t_20 = env.getFilter("head").call(context, runtime.memberLookup((t_17),"plans"),4);
if(t_20) {t_20 = runtime.fromIterator(t_20);
var t_19 = t_20.length;
for(var t_18=0; t_18 < t_20.length; t_18++) {
var t_21 = t_20[t_18];
frame.set("p", t_21);
frame.set("loop.index", t_18 + 1);
frame.set("loop.index0", t_18);
frame.set("loop.revindex", t_19 - t_18);
frame.set("loop.revindex0", t_19 - t_18 - 1);
frame.set("loop.first", t_18 === 0);
frame.set("loop.last", t_18 === t_19 - 1);
frame.set("loop.length", t_19);
output += "<span class=\"mini\"><span class=\"plan-art ";
output += runtime.suppressValue((lineno = 24, colno = 94, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "tint"), "tint", context, [runtime.memberLookup((t_17),"commute")])), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue((lineno = 24, colno = 120, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "drawing"), "drawing", context, [t_21])), env.opts.autoescape);
output += "</span><span>";
output += runtime.suppressValue(runtime.memberLookup((t_21),"name"), env.opts.autoescape);
output += "</span></span>";
;
}
}
frame = frame.pop();
output += "\n            </a>\n        </li>\n    ";
;
}
}
if (!t_15) {
output += "\n        <li class=\"empty\">No Complexes yet.</li>\n    ";
}
frame = frame.pop();
output += "\n    </ul>\n</div>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_title: b_title,
b_content: b_content,
root: root
};

})();
})();

(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["complex_detail.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("layouts/base.html", true, "complex_detail.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
output += "\n";
env.getTemplate("macros.html", false, "complex_detail.html", false, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
t_4.getExported(function(t_6,t_4) {
if(t_6) { cb(t_6); return; }
if(Object.prototype.hasOwnProperty.call(t_4, "plan_art")) {
var t_7 = t_4.plan_art;
} else {
cb(new Error("cannot import 'plan_art'")); return;
}
context.setVariable("plan_art", t_7);
if(Object.prototype.hasOwnProperty.call(t_4, "drawing")) {
var t_8 = t_4.drawing;
} else {
cb(new Error("cannot import 'drawing'")); return;
}
context.setVariable("drawing", t_8);
if(Object.prototype.hasOwnProperty.call(t_4, "commute_pill")) {
var t_9 = t_4.commute_pill;
} else {
cb(new Error("cannot import 'commute_pill'")); return;
}
context.setVariable("commute_pill", t_9);
output += "\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_11,t_10) {
if(t_11) { cb(t_11); return; }
output += t_10;
output += "\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("content"))(env, context, frame, runtime, function(t_13,t_12) {
if(t_13) { cb(t_13); return; }
output += t_12;
output += "\n";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_title(env, context, frame, runtime, cb) {
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "complex")),"name"), env.opts.autoescape);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 3;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n<div class=\"screen\">\n    <header class=\"screen-head\">\n        <div>\n            <h1>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "complex")),"name"), env.opts.autoescape);
output += "</h1>\n            <p class=\"lede\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "complex")),"home_type"), env.opts.autoescape);
output += " · ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "complex")),"address"), env.opts.autoescape);
if(env.getFilter("distance").call(context, runtime.contextOrFrameLookup(context, frame, "complex"))) {
output += " · <a class=\"to-campus\" href=\"";
output += runtime.suppressValue((lineno = 8, colno = 140, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["map_view",{"from": "complexes"},runtime.makeKeywordArgs({"focus": runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "complex")),"complex_id")})])), env.opts.autoescape);
output += "\">Directions to campus · ";
output += runtime.suppressValue(env.getFilter("distance").call(context, runtime.contextOrFrameLookup(context, frame, "complex")), env.opts.autoescape);
output += "</a>";
;
}
output += " · ";
output += runtime.suppressValue((lineno = 8, colno = 284, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "commute_pill"), "commute_pill", context, [runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "complex")),"commute")])), env.opts.autoescape);
output += "</p>\n        </div>\n        \n    </header>\n    <div class=\"section-head\"><h2 class=\"label-head flush\"><span>Floor plans · ";
output += runtime.suppressValue(env.getFilter("length").call(context, runtime.contextOrFrameLookup(context, frame, "plans")), env.opts.autoescape);
output += "</span></h2>\n        </div>\n    <ul class=\"tile-grid\">\n    ";
frame = frame.push();
var t_16 = runtime.contextOrFrameLookup(context, frame, "plans");
if(t_16) {t_16 = runtime.fromIterator(t_16);
var t_15 = t_16.length;
for(var t_14=0; t_14 < t_16.length; t_14++) {
var t_17 = t_16[t_14];
frame.set("f", t_17);
frame.set("loop.index", t_14 + 1);
frame.set("loop.index0", t_14);
frame.set("loop.revindex", t_15 - t_14);
frame.set("loop.revindex0", t_15 - t_14 - 1);
frame.set("loop.first", t_14 === 0);
frame.set("loop.last", t_14 === t_15 - 1);
frame.set("loop.length", t_15);
output += "\n        <li class=\"tile\">\n            <div class=\"plan-art ";
output += runtime.suppressValue("tint-" + "" + env.getFilter("replace").call(context, env.getFilter("lower").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "complex")),"commute"))," ","-"), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue((lineno = 17, colno = 100, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "drawing"), "drawing", context, [t_17])), env.opts.autoescape);
output += "</div>\n            <div class=\"tile-head\"><span class=\"tile-name\">";
output += runtime.suppressValue(runtime.memberLookup((t_17),"name"), env.opts.autoescape);
output += "</span><span class=\"money\">";
output += runtime.suppressValue(env.getFilter("money").call(context, runtime.memberLookup((t_17),"rent")), env.opts.autoescape);
output += "</span></div>\n            <p class=\"tile-meta\">";
output += runtime.suppressValue(runtime.memberLookup((t_17),"beds"), env.opts.autoescape);
output += " bed · ";
output += runtime.suppressValue(env.getFilter("baths").call(context, runtime.memberLookup((t_17),"baths")), env.opts.autoescape);
output += " bath</p>\n            <p class=\"tile-desc\">";
output += runtime.suppressValue(runtime.memberLookup((t_17),"description"), env.opts.autoescape);
output += "</p>\n            \n        </li>\n    ";
;
}
}
if (!t_15) {
output += "\n        <li class=\"empty\">No Floor plans yet.</li>\n    ";
}
frame = frame.pop();
output += "\n    </ul>\n    <p><a href=\"";
output += runtime.suppressValue((lineno = 27, colno = 26, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["complexes"])), env.opts.autoescape);
output += "\">All Complexes</a></p>\n</div>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_title: b_title,
b_content: b_content,
root: root
};

})();
})();

(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["floor_plans.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("layouts/base.html", true, "floor_plans.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
output += "\n";
env.getTemplate("macros.html", false, "floor_plans.html", false, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
t_4.getExported(function(t_6,t_4) {
if(t_6) { cb(t_6); return; }
if(Object.prototype.hasOwnProperty.call(t_4, "plan_tile")) {
var t_7 = t_4.plan_tile;
} else {
cb(new Error("cannot import 'plan_tile'")); return;
}
context.setVariable("plan_tile", t_7);
output += "\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_9,t_8) {
if(t_9) { cb(t_9); return; }
output += t_8;
output += "\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("content"))(env, context, frame, runtime, function(t_11,t_10) {
if(t_11) { cb(t_11); return; }
output += t_10;
output += "\n";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_title(env, context, frame, runtime, cb) {
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "Floor plans";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 3;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n<div class=\"screen\">\n    <header class=\"screen-head\">\n        <h1>Floor plans</h1>\n        \n    </header>\n    ";
if(runtime.contextOrFrameLookup(context, frame, "plans")) {
output += "\n    <ul class=\"tile-grid\">\n    ";
frame = frame.push();
var t_14 = runtime.contextOrFrameLookup(context, frame, "plans");
if(t_14) {t_14 = runtime.fromIterator(t_14);
var t_13 = t_14.length;
for(var t_12=0; t_12 < t_14.length; t_12++) {
var t_15 = t_14[t_12];
frame.set("f", t_15);
frame.set("loop.index", t_12 + 1);
frame.set("loop.index0", t_12);
frame.set("loop.revindex", t_13 - t_12);
frame.set("loop.revindex0", t_13 - t_12 - 1);
frame.set("loop.first", t_12 === 0);
frame.set("loop.last", t_12 === t_13 - 1);
frame.set("loop.length", t_13);
output += "\n        <li class=\"tile\">\n            ";
output += runtime.suppressValue((lineno = 13, colno = 24, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "plan_tile"), "plan_tile", context, [t_15,runtime.makeKeywordArgs({"came_from": "floor_plans"})])), env.opts.autoescape);
output += "\n            ";
if(runtime.memberLookup((t_15),"amenities")) {
output += "<p class=\"amenities\">";
frame = frame.push();
var t_18 = (lineno = 14, colno = 82, runtime.callWrap(runtime.memberLookup((runtime.memberLookup((t_15),"amenities")),"split"), "f[\"amenities\"][\"split\"]", context, [", "]));
if(t_18) {t_18 = runtime.fromIterator(t_18);
var t_17 = t_18.length;
for(var t_16=0; t_16 < t_18.length; t_16++) {
var t_19 = t_18[t_16];
frame.set("a", t_19);
frame.set("loop.index", t_16 + 1);
frame.set("loop.index0", t_16);
frame.set("loop.revindex", t_17 - t_16);
frame.set("loop.revindex0", t_17 - t_16 - 1);
frame.set("loop.first", t_16 === 0);
frame.set("loop.last", t_16 === t_17 - 1);
frame.set("loop.length", t_17);
output += "<span class=\"amenity\">";
output += runtime.suppressValue(t_19, env.opts.autoescape);
output += "</span>";
;
}
}
frame = frame.pop();
output += "</p>";
;
}
output += "\n            \n        </li>\n    ";
;
}
}
frame = frame.pop();
output += "\n    </ul>\n    ";
;
}
else {
output += "\n    <p class=\"empty\">No Floor plans yet.</p>\n    ";
;
}
output += "\n</div>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_title: b_title,
b_content: b_content,
root: root
};

})();
})();

(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["map.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("layouts/base.html", true, "map.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
output += "\n";
env.getTemplate("macros.html", false, "map.html", false, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
t_4.getExported(function(t_6,t_4) {
if(t_6) { cb(t_6); return; }
if(Object.prototype.hasOwnProperty.call(t_4, "commute_pill")) {
var t_7 = t_4.commute_pill;
} else {
cb(new Error("cannot import 'commute_pill'")); return;
}
context.setVariable("commute_pill", t_7);
output += "\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_9,t_8) {
if(t_9) { cb(t_9); return; }
output += t_8;
output += "\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("javascripts"))(env, context, frame, runtime, function(t_11,t_10) {
if(t_11) { cb(t_11); return; }
output += t_10;
output += "\n";
var macro_t_12 = runtime.makeMacro(
["p", "mode"], 
[], 
function (l_p, l_mode, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("p", l_p);
frame.set("mode", l_mode);
var t_13 = "";t_13 += "https://www.google.com/maps/dir/?api=1&destination=";
t_13 += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "campus")),"lat"), env.opts.autoescape);
t_13 += ",";
t_13 += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "campus")),"lng"), env.opts.autoescape);
t_13 += "&origin=";
t_13 += runtime.suppressValue(env.getFilter("format").call(context, "%.6f",runtime.memberLookup((l_p),"lat")), env.opts.autoescape);
t_13 += ",";
t_13 += runtime.suppressValue(env.getFilter("format").call(context, "%.6f",runtime.memberLookup((l_p),"lng")), env.opts.autoescape);
t_13 += "&travelmode=";
t_13 += runtime.suppressValue(l_mode, env.opts.autoescape);
;
frame = callerFrame;
return new runtime.SafeString(t_13);
});
context.addExport("gmaps");
context.setVariable("gmaps", macro_t_12);
output += "\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("content"))(env, context, frame, runtime, function(t_15,t_14) {
if(t_15) { cb(t_15); return; }
output += t_14;
output += "\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("scripts"))(env, context, frame, runtime, function(t_17,t_16) {
if(t_17) { cb(t_17); return; }
output += t_16;
output += "\n";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})})})})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_title(env, context, frame, runtime, cb) {
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "focused")?runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "focused")),"name") + "" + " to campus":"Map"), env.opts.autoescape);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_javascripts(env, context, frame, runtime, cb) {
var lineno = 3;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n<link rel=\"stylesheet\" href=\"https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.css\" crossorigin=\"\" />\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 9;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n<div class=\"screen\">\n    <header class=\"screen-head stacked\">\n        ";
if(runtime.contextOrFrameLookup(context, frame, "back")) {
output += "<a class=\"back-link\" href=\"";
output += runtime.suppressValue((lineno = 12, colno = 58, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, [runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "back")),0)])), env.opts.autoescape);
output += "\">&larr; ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "back")),1), env.opts.autoescape);
output += "</a>";
;
}
output += "\n        <h1>";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "focused")?runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "focused")),"name") + "" + " to campus":"Map"), env.opts.autoescape);
output += "</h1>\n        <p class=\"lede\">";
if(runtime.contextOrFrameLookup(context, frame, "focused")) {
output += "The fastest way to ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "campus")),"name"), env.opts.autoescape);
output += ", and the bus stops nearby.";
;
}
else {
output += "Choose a place to see the fastest way to ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "campus")),"name"), env.opts.autoescape);
output += " and the bus stops nearby.";
;
}
output += "</p>\n    </header>\n    <div class=\"map-layout\">\n        <div class=\"map-frame\">\n            <div id=\"map\" class=\"map\" role=\"region\" aria-label=\"Map of places around campus\"></div>\n            <ul class=\"map-key\" aria-label=\"Map key\">\n                <li><span class=\"dot dot-campus\"></span>Campus</li>\n                <li><span class=\"dot dot-place\"></span>Place</li>\n                <li><span class=\"dot dot-stop\"></span>Bus stop</li>\n            </ul>\n        </div>\n\n        <div class=\"map-side\">\n            <section class=\"card trip\" id=\"trip\" aria-live=\"polite\"";
if(!runtime.contextOrFrameLookup(context, frame, "focused")) {
output += " hidden";
;
}
output += ">\n                <h2 class=\"card-title\" id=\"trip-name\">";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "focused")?runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "focused")),"name"):""), env.opts.autoescape);
output += "</h2>\n                <p class=\"card-note\" id=\"trip-crow\">";
if(runtime.contextOrFrameLookup(context, frame, "focused")) {
output += runtime.suppressValue(env.getFilter("format").call(context, "%.1f",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "focused")),"miles")), env.opts.autoescape);
output += " mi from ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "campus")),"name"), env.opts.autoescape);
output += " as the crow flies";
;
}
output += "</p>\n                <ul class=\"trip-modes\">\n                    <li class=\"trip-mode is-fastest\" id=\"mode-driving\"><span class=\"trip-label\">Drive</span><span class=\"trip-time\" data-mode=\"driving\">…</span>\n                        <a href=\"";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "focused")?(lineno = 32, colno = 41, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "gmaps"), "gmaps", context, [runtime.contextOrFrameLookup(context, frame, "focused"),"driving"])):""), env.opts.autoescape);
output += "\" target=\"_blank\" rel=\"noopener\" data-dir=\"driving\">Go</a></li>\n                    <li class=\"trip-mode\" id=\"mode-transit\"><span class=\"trip-label\">Bus</span><span class=\"trip-time\" data-mode=\"transit\">Times in Google Maps</span>\n                        <a href=\"";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "focused")?(lineno = 34, colno = 41, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "gmaps"), "gmaps", context, [runtime.contextOrFrameLookup(context, frame, "focused"),"transit"])):""), env.opts.autoescape);
output += "\" target=\"_blank\" rel=\"noopener\" data-dir=\"transit\">Go</a></li>\n                    <li class=\"trip-mode\" id=\"mode-walking\"><span class=\"trip-label\">Walk</span><span class=\"trip-time\" data-mode=\"walking\">…</span>\n                        <a href=\"";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "focused")?(lineno = 36, colno = 41, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "gmaps"), "gmaps", context, [runtime.contextOrFrameLookup(context, frame, "focused"),"walking"])):""), env.opts.autoescape);
output += "\" target=\"_blank\" rel=\"noopener\" data-dir=\"walking\">Go</a></li>\n                </ul>\n                <h3 class=\"trip-sub\">Nearest bus stops</h3>\n                <ol class=\"stop-list\" id=\"trip-stops\">\n                    ";
if(runtime.contextOrFrameLookup(context, frame, "focused")) {
frame = frame.push();
var t_20 = runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "focused")),"stops");
if(t_20) {t_20 = runtime.fromIterator(t_20);
var t_19 = t_20.length;
for(var t_18=0; t_18 < t_20.length; t_18++) {
var t_21 = t_20[t_18];
frame.set("st", t_21);
frame.set("loop.index", t_18 + 1);
frame.set("loop.index0", t_18);
frame.set("loop.revindex", t_19 - t_18);
frame.set("loop.revindex0", t_19 - t_18 - 1);
frame.set("loop.first", t_18 === 0);
frame.set("loop.last", t_18 === t_19 - 1);
frame.set("loop.length", t_19);
output += "<li><span>";
output += runtime.suppressValue(runtime.memberLookup((t_21),"name"), env.opts.autoescape);
output += "</span><span class=\"stop-walk\">";
output += runtime.suppressValue(runtime.memberLookup((t_21),"minutes"), env.opts.autoescape);
output += " min walk</span></li>";
;
}
}
if (!t_19) {
output += "<li class=\"none\">No bus stop within half a mile</li>";
}
frame = frame.pop();
;
}
output += "\n                </ol>\n            </section>\n\n            <section class=\"card map-list\" aria-label=\"Places, nearest first\">\n                <h2 class=\"card-title\">Nearest first</h2>\n                <ol class=\"near-list\">\n                    ";
frame = frame.push();
var t_24 = runtime.contextOrFrameLookup(context, frame, "mapped");
if(t_24) {t_24 = runtime.fromIterator(t_24);
var t_23 = t_24.length;
for(var t_22=0; t_22 < t_24.length; t_22++) {
var t_25 = t_24[t_22];
frame.set("c", t_25);
frame.set("loop.index", t_22 + 1);
frame.set("loop.index0", t_22);
frame.set("loop.revindex", t_23 - t_22);
frame.set("loop.revindex0", t_23 - t_22 - 1);
frame.set("loop.first", t_22 === 0);
frame.set("loop.last", t_22 === t_23 - 1);
frame.set("loop.length", t_23);
output += "\n                    <li><a href=\"";
output += runtime.suppressValue((lineno = 48, colno = 43, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["map_view",runtime.makeKeywordArgs({"focus": runtime.memberLookup((t_25),"complex_id")})])), env.opts.autoescape);
output += "\" data-id=\"";
output += runtime.suppressValue(runtime.memberLookup((t_25),"complex_id"), env.opts.autoescape);
output += "\"";
if(runtime.contextOrFrameLookup(context, frame, "focus") == runtime.memberLookup((t_25),"complex_id")) {
output += " aria-current=\"true\"";
;
}
output += ">\n                        <span class=\"near-miles\">";
output += runtime.suppressValue(env.getFilter("format").call(context, "%.1f",runtime.memberLookup((t_25),"miles")), env.opts.autoescape);
output += "<small>mi</small></span>\n                        <span class=\"near-text\">\n                            <span class=\"tile-name\">";
output += runtime.suppressValue(runtime.memberLookup((t_25),"name"), env.opts.autoescape);
output += "</span>\n                            <span class=\"tile-meta\">";
output += runtime.suppressValue(runtime.memberLookup((t_25),"home_type"), env.opts.autoescape);
output += " · ";
output += runtime.suppressValue(runtime.memberLookup((t_25),"plan_count"), env.opts.autoescape);
output += " plan";
output += runtime.suppressValue((runtime.memberLookup((t_25),"plan_count") != 1?"s":""), env.opts.autoescape);
if(!env.getTest("null").call(context, runtime.memberLookup((t_25),"from_rent")) === true) {
output += " from ";
output += runtime.suppressValue(env.getFilter("money").call(context, runtime.memberLookup((t_25),"from_rent")), env.opts.autoescape);
;
}
output += "</span>\n                        </span>\n                        ";
output += runtime.suppressValue((lineno = 54, colno = 39, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "commute_pill"), "commute_pill", context, [runtime.memberLookup((t_25),"commute")])), env.opts.autoescape);
output += "\n                    </a></li>\n                    ";
;
}
}
frame = frame.pop();
output += "\n                </ol>\n                ";
if(runtime.contextOrFrameLookup(context, frame, "unmapped")) {
output += "\n                <p class=\"card-note not-mapped\">Not on the map yet: ";
frame = frame.push();
var t_28 = runtime.contextOrFrameLookup(context, frame, "unmapped");
if(t_28) {t_28 = runtime.fromIterator(t_28);
var t_27 = t_28.length;
for(var t_26=0; t_26 < t_28.length; t_26++) {
var t_29 = t_28[t_26];
frame.set("c", t_29);
frame.set("loop.index", t_26 + 1);
frame.set("loop.index0", t_26);
frame.set("loop.revindex", t_27 - t_26);
frame.set("loop.revindex0", t_27 - t_26 - 1);
frame.set("loop.first", t_26 === 0);
frame.set("loop.last", t_26 === t_27 - 1);
frame.set("loop.length", t_27);
output += runtime.suppressValue(runtime.memberLookup((t_29),"name"), env.opts.autoescape);
output += runtime.suppressValue((!runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "loop")),"last")?", ":""), env.opts.autoescape);
;
}
}
frame = frame.pop();
output += ".</p>\n                ";
;
}
output += "\n            </section>\n        </div>\n    </div>\n    <p class=\"map-credit\">Map, routes and bus stops © OpenStreetMap contributors. Drive and walk times from the OSRM routing service; bus times open in Google Maps.</p>\n</div>\n<script type=\"application/json\" id=\"map-data\">";
output += runtime.suppressValue(env.getFilter("tojson").call(context, {"campus": runtime.contextOrFrameLookup(context, frame, "campus"),"points": runtime.contextOrFrameLookup(context, frame, "points"),"focus": runtime.contextOrFrameLookup(context, frame, "focus")}), env.opts.autoescape);
output += "</script>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_scripts(env, context, frame, runtime, cb) {
var lineno = 68;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n<script src=\"https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js\" crossorigin=\"\"></script>\n<script src=\"";
output += runtime.suppressValue((lineno = 70, colno = 21, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "asset"), "asset", context, ["js/map.js"])), env.opts.autoescape);
output += "\"></script>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_title: b_title,
b_javascripts: b_javascripts,
b_content: b_content,
b_scripts: b_scripts,
root: root
};

})();
})();

(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["page-404.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("layouts/base.html", true, "page-404.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
output += "\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
output += t_4;
output += "\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("content"))(env, context, frame, runtime, function(t_7,t_6) {
if(t_7) { cb(t_7); return; }
output += t_6;
output += "\n";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_title(env, context, frame, runtime, cb) {
var lineno = 1;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "Not found";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n<div class=\"screen narrow\">\n    <div class=\"empty-state\">\n        <h1>No such place</h1>\n        <p>That page doesn't exist, or the item was deleted.</p>\n        <a class=\"btn btn-primary\" href=\"";
output += runtime.suppressValue((lineno = 7, colno = 51, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["deck"])), env.opts.autoescape);
output += "\">Back to the deck</a>\n    </div>\n</div>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_title: b_title,
b_content: b_content,
root: root
};

})();
})();
