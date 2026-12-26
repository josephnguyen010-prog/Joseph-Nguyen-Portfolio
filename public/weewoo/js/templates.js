(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["ackChart.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("layouts/base.html", true, "ackChart.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
output += t_4;
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("javascripts"))(env, context, frame, runtime, function(t_7,t_6) {
if(t_7) { cb(t_7); return; }
output += t_6;
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("content"))(env, context, frame, runtime, function(t_9,t_8) {
if(t_9) { cb(t_9); return; }
output += t_8;
output += "\n";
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
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\nWeeWoo | Acknowledgment Analytics\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_javascripts(env, context, frame, runtime, cb) {
var lineno = 6;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n<script src=\"js/charts.js?v=9e6e9d4ed8\"></script>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 10;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n";
var tasks = [];
tasks.push(
function(callback) {
env.getTemplate("includes/bulletinMenu.html", false, "ackChart.html", false, function(t_11,t_10) {
if(t_11) { cb(t_11); return; }
callback(null,t_10);});
});
tasks.push(
function(template, callback){
template.render(context.getVariables(), frame, function(t_13,t_12) {
if(t_13) { cb(t_13); return; }
callback(null,t_12);});
});
tasks.push(
function(result, callback){
output += result;
callback(null);
});
env.waterfall(tasks, function(){
output += "\n<h1 class=\"h3 mb-3\">Acknowledgment Analytics</h1>\n\n<form method=\"get\" action=\"";
output += runtime.suppressValue((lineno = 14, colno = 37, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["ack_chart"])), env.opts.autoescape);
output += "\" class=\"row g-3 mb-4\">\n    <div class=\"col-md-6\">\n        <label class=\"form-label\" for=\"bulletinselect\">Internal bulletin</label>\n        <select class=\"form-select\" name=\"bulletinid\" id=\"bulletinselect\">\n            ";
frame = frame.push();
var t_16 = runtime.contextOrFrameLookup(context, frame, "bulletins");
if(t_16) {t_16 = runtime.fromIterator(t_16);
var t_15 = t_16.length;
for(var t_14=0; t_14 < t_16.length; t_14++) {
var t_17 = t_16[t_14];
frame.set("b", t_17);
frame.set("loop.index", t_14 + 1);
frame.set("loop.index0", t_14);
frame.set("loop.revindex", t_15 - t_14);
frame.set("loop.revindex0", t_15 - t_14 - 1);
frame.set("loop.first", t_14 === 0);
frame.set("loop.last", t_14 === t_15 - 1);
frame.set("loop.length", t_15);
output += "\n                <option value=\"";
output += runtime.suppressValue(runtime.memberLookup((t_17),"bulletinid"), env.opts.autoescape);
output += "\" ";
if(runtime.contextOrFrameLookup(context, frame, "bulletinid") == env.getFilter("string").call(context, runtime.memberLookup((t_17),"bulletinid"))) {
output += "selected";
;
}
output += ">";
output += runtime.suppressValue(runtime.memberLookup((t_17),"casenumber"), env.opts.autoescape);
output += " - ";
output += runtime.suppressValue(runtime.memberLookup((t_17),"title"), env.opts.autoescape);
output += "</option>\n            ";
;
}
}
frame = frame.pop();
output += "\n        </select>\n    </div>\n    <div class=\"col-12 mt-3\">\n        <button class=\"btn btn-dark me-2\" type=\"submit\">Show Rates</button>\n    </div>\n</form>\n<p class=\"mb-3\">Internal bulletin: ";
frame = frame.push();
var t_20 = runtime.contextOrFrameLookup(context, frame, "bulletins");
if(t_20) {t_20 = runtime.fromIterator(t_20);
var t_19 = t_20.length;
for(var t_18=0; t_18 < t_20.length; t_18++) {
var t_21 = t_20[t_18];
frame.set("b", t_21);
frame.set("loop.index", t_18 + 1);
frame.set("loop.index0", t_18);
frame.set("loop.revindex", t_19 - t_18);
frame.set("loop.revindex0", t_19 - t_18 - 1);
frame.set("loop.first", t_18 === 0);
frame.set("loop.last", t_18 === t_19 - 1);
frame.set("loop.length", t_19);
if(runtime.contextOrFrameLookup(context, frame, "bulletinid") == env.getFilter("string").call(context, runtime.memberLookup((t_21),"bulletinid"))) {
output += runtime.suppressValue(runtime.memberLookup((t_21),"title"), env.opts.autoescape);
;
}
;
}
}
frame = frame.pop();
output += " | Fictional sample data</p>\n\n";
if(runtime.contextOrFrameLookup(context, frame, "rows")) {
output += "\n<div id=\"chart-container\" class=\"mb-3\">FusionCharts XT will load here!</div>\n\n<div class=\"table-responsive\">\n<table class=\"table table-sm\">\n    <thead><tr><th>Agency</th><th>Assigned</th><th>Acknowledged</th><th>Outstanding</th><th>Rate</th></tr></thead>\n    <tbody>\n        ";
frame = frame.push();
var t_24 = runtime.contextOrFrameLookup(context, frame, "rows");
if(t_24) {t_24 = runtime.fromIterator(t_24);
var t_23 = t_24.length;
for(var t_22=0; t_22 < t_24.length; t_22++) {
var t_25 = t_24[t_22];
frame.set("row", t_25);
frame.set("loop.index", t_22 + 1);
frame.set("loop.index0", t_22);
frame.set("loop.revindex", t_23 - t_22);
frame.set("loop.revindex0", t_23 - t_22 - 1);
frame.set("loop.first", t_22 === 0);
frame.set("loop.last", t_22 === t_23 - 1);
frame.set("loop.length", t_23);
output += "\n            <tr><td>";
output += runtime.suppressValue(runtime.memberLookup((t_25),"agency"), env.opts.autoescape);
output += "</td><td>";
output += runtime.suppressValue(runtime.memberLookup((t_25),"assigned"), env.opts.autoescape);
output += "</td><td>";
output += runtime.suppressValue(runtime.memberLookup((t_25),"acknowledged"), env.opts.autoescape);
output += "</td><td>";
output += runtime.suppressValue(runtime.memberLookup((t_25),"outstanding"), env.opts.autoescape);
output += "</td><td>";
output += runtime.suppressValue(runtime.memberLookup((t_25),"rate"), env.opts.autoescape);
output += "%</td></tr>\n        ";
;
}
}
frame = frame.pop();
output += "\n    </tbody>\n</table>\n</div>\n<p class=\"mb-3\">Counts use distinct assigned officers for this bulletin. Partners are excluded.</p>\n\n<script>\n    var importedData = JSON.parse(";
output += runtime.suppressValue(env.getFilter("safe").call(context, env.getFilter("tojson").call(context, runtime.contextOrFrameLookup(context, frame, "chartData"))), env.opts.autoescape);
output += ");\n\n    const chartConfig = {\n        type: 'bar2d',\n        renderAt: 'chart-container',\n        width: '100%',\n        height: '300',\n        dataFormat: 'json',\n        dataSource: {\n            chart: {\n                caption: \"Percent Acknowledged by Agency\",\n                xAxisName: \"Agency\",\n                yAxisName: \"Acknowledged (%)\",\n                numberSuffix: \"%\",\n                yAxisMaxValue: \"100\",\n                paletteColors: \"#dc3545,#ec5a24,#fd7e14\",\n                theme: \"fusion\"\n            },\n            data: importedData\n        }\n    };\n\n    FusionCharts.ready(function () {\n        new FusionCharts(chartConfig).render();\n    });\n</script>\n";
;
}
else {
output += "\n<p>Nobody has been assigned to this bulletin's alert, so there is no acknowledgment data.</p>\n";
;
}
output += "\n";
cb(null, output);
});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_title: b_title,
b_javascripts: b_javascripts,
b_content: b_content,
root: root
};

})();
})();

(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["addMember.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("layouts/base.html", true, "addMember.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
output += t_4;
output += "\n\n";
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
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\nWeeWoo | Add Member\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 6;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n";
var tasks = [];
tasks.push(
function(callback) {
env.getTemplate("includes/memberMenu.html", false, "addMember.html", false, function(t_9,t_8) {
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
output += "\n<h1 class=\"h3 mb-3\">Add Member</h1>\n<p class=\"mb-3\">Coordinator view</p>\n\n<form method=\"post\" action=\"";
output += runtime.suppressValue((lineno = 11, colno = 38, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["add_member_submit"])), env.opts.autoescape);
output += "\" class=\"row g-3 mb-4\">\n    <div class=\"col-md-6\">\n        <label class=\"form-label\" for=\"fullnameinput\">Full name</label>\n        <input class=\"form-control\" type=\"text\" name=\"fullname\" value=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "fullname"), env.opts.autoescape);
output += "\" id=\"fullnameinput\">\n    </div>\n    <div class=\"col-md-6\">\n        <label class=\"form-label\" for=\"emailinput\">Email</label>\n        <input class=\"form-control\" type=\"email\" name=\"email\" value=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "email"), env.opts.autoescape);
output += "\" id=\"emailinput\">\n    </div>\n    <div class=\"col-md-6\">\n        <label class=\"form-label\" for=\"agencyselect\">Agency</label>\n        <select class=\"form-select\" name=\"agencyid\" id=\"agencyselect\">\n            <option value=\"\">No agency (partners)</option>\n            ";
frame = frame.push();
var t_14 = runtime.contextOrFrameLookup(context, frame, "agencies");
if(t_14) {t_14 = runtime.fromIterator(t_14);
var t_13 = t_14.length;
for(var t_12=0; t_12 < t_14.length; t_12++) {
var t_15 = t_14[t_12];
frame.set("a", t_15);
frame.set("loop.index", t_12 + 1);
frame.set("loop.index0", t_12);
frame.set("loop.revindex", t_13 - t_12);
frame.set("loop.revindex0", t_13 - t_12 - 1);
frame.set("loop.first", t_12 === 0);
frame.set("loop.last", t_12 === t_13 - 1);
frame.set("loop.length", t_13);
output += "\n                <option value=\"";
output += runtime.suppressValue(runtime.memberLookup((t_15),"agencyid"), env.opts.autoescape);
output += "\" ";
if(runtime.contextOrFrameLookup(context, frame, "agencyid") == env.getFilter("string").call(context, runtime.memberLookup((t_15),"agencyid"))) {
output += "selected";
;
}
output += ">";
output += runtime.suppressValue(runtime.memberLookup((t_15),"agencyname"), env.opts.autoescape);
output += "</option>\n            ";
;
}
}
frame = frame.pop();
output += "\n        </select>\n    </div>\n    <div class=\"col-md-6\">\n        <label class=\"form-label\" for=\"membertypeselect\">Member type</label>\n        <select class=\"form-select\" name=\"membertype\" id=\"membertypeselect\">\n            <option value=\"Officer\" ";
if(runtime.contextOrFrameLookup(context, frame, "membertype") == "Officer") {
output += "selected";
;
}
output += ">Officer</option>\n            <option value=\"Coordinator\" ";
if(runtime.contextOrFrameLookup(context, frame, "membertype") == "Coordinator") {
output += "selected";
;
}
output += ">Coordinator</option>\n            <option value=\"Partner\" ";
if(runtime.contextOrFrameLookup(context, frame, "membertype") == "Partner") {
output += "selected";
;
}
output += ">Partner</option>\n        </select>\n    </div>\n    <div class=\"col-12 mt-3\">\n        <button class=\"btn btn-dark me-2\" type=\"submit\">Save Member</button>\n        <a class=\"btn btn-outline-dark me-2\" role=\"button\" href=\"";
output += runtime.suppressValue((lineno = 39, colno = 75, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["member_directory"])), env.opts.autoescape);
output += "\">Cancel</a>\n    </div>\n</form>\n<p class=\"mb-3\">All fields are required except agency for partners. New partners begin unverified. New accounts begin Active.</p>\n";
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

(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["bulletinBoard.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("layouts/base.html", true, "bulletinBoard.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
output += t_4;
output += "\n\n";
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
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\nWeeWoo | Bulletin Board\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 6;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n";
var tasks = [];
tasks.push(
function(callback) {
env.getTemplate("includes/bulletinMenu.html", false, "bulletinBoard.html", false, function(t_9,t_8) {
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
output += "\n<h1 class=\"h3 mb-3\">Bulletin Board</h1>\n\n";
if((lineno = 10, colno = 17, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "session")),"get"), "session[\"get\"]", context, ["membertype"])) == "Partner" && !(lineno = 10, colno = 64, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "session")),"get"), "session[\"get\"]", context, ["verified"]))) {
output += "\n<p class=\"mb-3\">Community partner view | Your partner account has not been verified yet, so no bulletins are available.</p>\n";
;
}
else {
output += "\n\n<form method=\"get\" action=\"";
output += runtime.suppressValue((lineno = 14, colno = 37, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["bulletin_board"])), env.opts.autoescape);
output += "\" class=\"row g-3 mb-4\">\n    <div class=\"col-md-6\">\n        <label class=\"form-label\" for=\"keywordinput\">Keyword</label>\n        <input class=\"form-control\" type=\"text\" name=\"keyword\" value=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "keyword"), env.opts.autoescape);
output += "\" id=\"keywordinput\">\n    </div>\n    <div class=\"col-md-6\">\n        <label class=\"form-label\" for=\"alertselect\">Alert</label>\n        <select class=\"form-select\" name=\"alertid\" id=\"alertselect\">\n            <option value=\"\">All alerts</option>\n            ";
frame = frame.push();
var t_14 = runtime.contextOrFrameLookup(context, frame, "alerts");
if(t_14) {t_14 = runtime.fromIterator(t_14);
var t_13 = t_14.length;
for(var t_12=0; t_12 < t_14.length; t_12++) {
var t_15 = t_14[t_12];
frame.set("a", t_15);
frame.set("loop.index", t_12 + 1);
frame.set("loop.index0", t_12);
frame.set("loop.revindex", t_13 - t_12);
frame.set("loop.revindex0", t_13 - t_12 - 1);
frame.set("loop.first", t_12 === 0);
frame.set("loop.last", t_12 === t_13 - 1);
frame.set("loop.length", t_13);
output += "\n                <option value=\"";
output += runtime.suppressValue(runtime.memberLookup((t_15),"alertid"), env.opts.autoescape);
output += "\" ";
if(runtime.contextOrFrameLookup(context, frame, "alertid") == env.getFilter("string").call(context, runtime.memberLookup((t_15),"alertid"))) {
output += "selected";
;
}
output += ">";
output += runtime.suppressValue(runtime.memberLookup((t_15),"casenumber"), env.opts.autoescape);
output += "</option>\n            ";
;
}
}
frame = frame.pop();
output += "\n        </select>\n    </div>\n    <div class=\"col-md-6\">\n        <label class=\"form-label\" for=\"priorityselect\">Priority</label>\n        <select class=\"form-select\" name=\"priority\" id=\"priorityselect\">\n            <option value=\"\">All priorities</option>\n            <option value=\"Normal\" ";
if(runtime.contextOrFrameLookup(context, frame, "priority") == "Normal") {
output += "selected";
;
}
output += ">Normal</option>\n            <option value=\"Urgent\" ";
if(runtime.contextOrFrameLookup(context, frame, "priority") == "Urgent") {
output += "selected";
;
}
output += ">Urgent</option>\n        </select>\n    </div>\n    <div class=\"col-md-6\">\n        <label class=\"form-label\" for=\"statusselect\">Status</label>\n        <select class=\"form-select\" name=\"status\" id=\"statusselect\">\n            <option value=\"\" ";
if(runtime.contextOrFrameLookup(context, frame, "status") == "") {
output += "selected";
;
}
output += ">All statuses</option>\n            <option value=\"Active\" ";
if(runtime.contextOrFrameLookup(context, frame, "status") == "Active") {
output += "selected";
;
}
output += ">Active</option>\n            <option value=\"Archived\" ";
if(runtime.contextOrFrameLookup(context, frame, "status") == "Archived") {
output += "selected";
;
}
output += ">Archived</option>\n        </select>\n    </div>\n    <div class=\"col-12 mt-3\">\n        <button class=\"btn btn-dark me-2\" type=\"submit\">Search</button>\n        <a class=\"btn btn-outline-dark me-2\" role=\"button\" href=\"";
output += runtime.suppressValue((lineno = 46, colno = 75, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["bulletin_board"])), env.opts.autoescape);
output += "\">Clear</a>\n        ";
if((lineno = 47, colno = 25, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "session")),"get"), "session[\"get\"]", context, ["membertype"])) == "Coordinator") {
output += "<a class=\"btn btn-outline-dark me-2\" role=\"button\" href=\"";
output += runtime.suppressValue((lineno = 47, colno = 126, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["new_bulletin"])), env.opts.autoescape);
output += "\">New Bulletin</a>";
;
}
output += "\n    </div>\n</form>\n\n<h2 class=\"h5 mt-4 mb-3\">\n    ";
if((lineno = 52, colno = 21, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "session")),"get"), "session[\"get\"]", context, ["membertype"])) == "Coordinator") {
output += "Coordinator view — all bulletins\n    ";
;
}
else {
if((lineno = 53, colno = 23, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "session")),"get"), "session[\"get\"]", context, ["membertype"])) == "Officer") {
output += "Assigned officer view — ";
output += runtime.suppressValue((lineno = 53, colno = 91, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "session")),"get"), "session[\"get\"]", context, ["fullname"])), env.opts.autoescape);
output += "\n    ";
;
}
else {
output += "Community partner view — Community bulletins only";
;
}
;
}
output += "\n</h2>\n\n";
frame = frame.push();
var t_18 = runtime.contextOrFrameLookup(context, frame, "bulletins");
if(t_18) {t_18 = runtime.fromIterator(t_18);
var t_17 = t_18.length;
for(var t_16=0; t_16 < t_18.length; t_16++) {
var t_19 = t_18[t_16];
frame.set("b", t_19);
frame.set("loop.index", t_16 + 1);
frame.set("loop.index0", t_16);
frame.set("loop.revindex", t_17 - t_16);
frame.set("loop.revindex0", t_17 - t_16 - 1);
frame.set("loop.first", t_16 === 0);
frame.set("loop.last", t_16 === t_17 - 1);
frame.set("loop.length", t_17);
output += "\n    <div class=\"border rounded p-3 mb-3";
if(runtime.memberLookup((t_19),"priority") == "Urgent" && runtime.memberLookup((t_19),"bulletinstatus") == "Active") {
output += " urgent";
;
}
output += "\">\n        <h2 class=\"h5 mb-3\">";
if(runtime.memberLookup((t_19),"priority") == "Urgent" && runtime.memberLookup((t_19),"bulletinstatus") == "Active") {
output += "<i class=\"bi bi-exclamation-triangle-fill text-danger me-1\"></i>";
;
}
output += runtime.suppressValue(runtime.memberLookup((t_19),"title"), env.opts.autoescape);
output += "</h2>\n        <p class=\"mb-3\">";
output += runtime.suppressValue(runtime.memberLookup((t_19),"casenumber"), env.opts.autoescape);
output += " |\n            ";
if(runtime.memberLookup((t_19),"audience") == "Internal") {
output += "<span class=\"badge text-bg-dark\">Internal</span>";
;
}
else {
output += "<span class=\"badge text-bg-secondary\">Community</span>";
;
}
output += "\n            ";
if(runtime.memberLookup((t_19),"priority") == "Urgent") {
output += "<span class=\"badge text-bg-danger\">Urgent</span>";
;
}
else {
output += "<span class=\"badge text-bg-light border\">Normal</span>";
;
}
output += "\n            ";
if(runtime.memberLookup((t_19),"bulletinstatus") == "Active") {
output += "<span class=\"badge text-bg-success\">Active</span>";
;
}
else {
output += "<span class=\"badge text-bg-secondary\">Archived</span>";
;
}
output += "\n            | ";
output += runtime.suppressValue(runtime.memberLookup((t_19),"postedat"), env.opts.autoescape);
output += "</p>\n        <p class=\"mb-3\">";
output += runtime.suppressValue(runtime.memberLookup((t_19),"details"), env.opts.autoescape);
output += "</p>\n\n        ";
if((lineno = 67, colno = 25, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "session")),"get"), "session[\"get\"]", context, ["membertype"])) == "Officer" && runtime.memberLookup((t_19),"audience") == "Internal") {
output += "\n            ";
if(runtime.memberLookup((t_19),"myack")) {
output += "\n                <p class=\"mb-0 text-success\"><i class=\"bi bi-check-circle-fill me-1\"></i>Acknowledged by ";
output += runtime.suppressValue((lineno = 69, colno = 119, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "session")),"get"), "session[\"get\"]", context, ["fullname"])), env.opts.autoescape);
output += " — ";
output += runtime.suppressValue(runtime.memberLookup((t_19),"myack"), env.opts.autoescape);
output += "</p>\n            ";
;
}
else {
if(runtime.memberLookup((t_19),"bulletinstatus") == "Active" && runtime.memberLookup((t_19),"assigned") > 0) {
output += "\n                <form method=\"post\" action=\"";
output += runtime.suppressValue((lineno = 71, colno = 54, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["acknowledge_bulletin"])), env.opts.autoescape);
output += "\">\n                    <input type=\"hidden\" name=\"bulletinid\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((t_19),"bulletinid"), env.opts.autoescape);
output += "\">\n                    <button class=\"btn btn-ww me-2 fw-semibold\" type=\"submit\"><i class=\"bi bi-hand-thumbs-up me-1\"></i>Acknowledge</button>\n                </form>\n            ";
;
}
;
}
output += "\n        ";
;
}
output += "\n\n        ";
if((lineno = 78, colno = 25, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "session")),"get"), "session[\"get\"]", context, ["membertype"])) == "Coordinator") {
output += "\n            ";
if(runtime.memberLookup((t_19),"audience") == "Internal") {
output += "<p class=\"mb-3\">";
output += runtime.suppressValue(runtime.memberLookup((t_19),"ackcount"), env.opts.autoescape);
output += " acknowledgment(s)</p>";
;
}
output += "\n            ";
if(runtime.memberLookup((t_19),"bulletinstatus") == "Active") {
output += "\n                <a class=\"btn btn-outline-dark me-2\" role=\"button\" href=\"";
output += runtime.suppressValue((lineno = 81, colno = 83, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["edit_bulletin",runtime.makeKeywordArgs({"bulletinid": runtime.memberLookup((t_19),"bulletinid")})])), env.opts.autoescape);
output += "\">Edit</a>\n                <button class=\"btn btn-dark me-2\" type=\"button\" data-bs-toggle=\"modal\" data-bs-target=\"#archiveBulletin";
output += runtime.suppressValue(runtime.memberLookup((t_19),"bulletinid"), env.opts.autoescape);
output += "\">Archive</button>\n                <div class=\"modal fade\" role=\"dialog\" tabindex=\"-1\" id=\"archiveBulletin";
output += runtime.suppressValue(runtime.memberLookup((t_19),"bulletinid"), env.opts.autoescape);
output += "\">\n                    <div class=\"modal-dialog modal-dialog-centered\" role=\"document\">\n                        <div class=\"modal-content\">\n                            <div class=\"modal-header\">\n                                <h2 class=\"h5 modal-title\">Archive bulletin</h2>\n                                <button class=\"btn-close\" type=\"button\" aria-label=\"Close\" data-bs-dismiss=\"modal\"></button>\n                            </div>\n                            <div class=\"modal-body\">\n                                <p class=\"mb-3\">Remove \"";
output += runtime.suppressValue(runtime.memberLookup((t_19),"title"), env.opts.autoescape);
output += "\" from the active board? The archived record remains available to authorized users.</p>\n                            </div>\n                            <div class=\"modal-footer\">\n                                <button class=\"btn btn-outline-secondary\" type=\"button\" data-bs-dismiss=\"modal\">Cancel</button>\n                                <form method=\"post\" action=\"";
output += runtime.suppressValue((lineno = 95, colno = 70, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["archive_bulletin"])), env.opts.autoescape);
output += "\">\n                                    <input type=\"hidden\" name=\"bulletinid\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((t_19),"bulletinid"), env.opts.autoescape);
output += "\">\n                                    <button class=\"btn btn-dark\" type=\"submit\">Confirm</button>\n                                </form>\n                            </div>\n                        </div>\n                    </div>\n                </div>\n            ";
;
}
output += "\n        ";
;
}
output += "\n    </div>\n";
;
}
}
if (!t_17) {
output += "\n    <p class=\"mb-3\">No bulletins found.</p>\n";
}
frame = frame.pop();
output += "\n";
;
}
output += "\n";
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

(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["conversation.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("layouts/base.html", true, "conversation.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
output += t_4;
output += "\n\n";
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
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\nWeeWoo | Group Conversation\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 6;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n";
var tasks = [];
tasks.push(
function(callback) {
env.getTemplate("includes/messageMenu.html", false, "conversation.html", false, function(t_9,t_8) {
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
output += "\n<h1 class=\"h3 mb-3\">Group Conversation</h1>\n<p class=\"mb-3\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "group")),"groupname"), env.opts.autoescape);
output += " | ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "group")),"casenumber"), env.opts.autoescape);
output += " | ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "group")),"groupstatus"), env.opts.autoescape);
output += " | Signed in: ";
output += runtime.suppressValue((lineno = 9, colno = 116, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "session")),"get"), "session[\"get\"]", context, ["fullname"])), env.opts.autoescape);
output += "\n    ";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "group")),"groupstatus") == "Active") {
output += "<span class=\"badge text-bg-danger ms-2\"><i class=\"bi bi-circle-fill me-1\"></i>Live</span>";
;
}
output += "</p>\n\n";
if(runtime.contextOrFrameLookup(context, frame, "total") > runtime.contextOrFrameLookup(context, frame, "show")) {
output += "\n<a class=\"btn btn-dark me-2 mb-3\" role=\"button\" href=\"";
output += runtime.suppressValue((lineno = 13, colno = 64, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["conversation",runtime.makeKeywordArgs({"groupid": runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "group")),"groupid"),"show": runtime.contextOrFrameLookup(context, frame, "show") + 20})])), env.opts.autoescape);
output += "\">Load Older Messages</a>\n";
;
}
output += "\n\n<div id=\"placeholder\">\n    ";
var tasks = [];
tasks.push(
function(callback) {
env.getTemplate("includes/messageList.html", false, "conversation.html", false, function(t_13,t_12) {
if(t_13) { cb(t_13); return; }
callback(null,t_12);});
});
tasks.push(
function(template, callback){
template.render(context.getVariables(), frame, function(t_15,t_14) {
if(t_15) { cb(t_15); return; }
callback(null,t_14);});
});
tasks.push(
function(result, callback){
output += result;
callback(null);
});
env.waterfall(tasks, function(){
output += "\n</div>\n\n";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "group")),"groupstatus") == "Active") {
output += "\n<form method=\"post\" action=\"";
output += runtime.suppressValue((lineno = 21, colno = 38, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["send_message"])), env.opts.autoescape);
output += "\" class=\"row g-3 mb-4 mt-2\">\n    <input type=\"hidden\" name=\"groupid\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "group")),"groupid"), env.opts.autoescape);
output += "\">\n    <div class=\"col-12\">\n        <label class=\"form-label\" for=\"bodyinput\">Message</label>\n        <textarea class=\"form-control\" name=\"body\" id=\"bodyinput\" rows=\"4\"></textarea>\n    </div>\n    <div class=\"col-12 mt-3\">\n        <button class=\"btn btn-dark me-2\" type=\"submit\">Send</button>\n    </div>\n</form>\n<p class=\"mb-3\">Only assigned officers may view this conversation. New messages appear automatically. Archived groups are read-only.</p>\n\n<script>\n    window.addEventListener(\"load\", init);\n    function init(){\n        setInterval(loadMessages, 3000);\n    }\n\n    function loadMessages(){\n        if (document.getElementsByClassName(\"modal show\").length > 0) {\n            return;\n        }\n        WeeWooApp.fetch('/ajaxmessages?groupid=";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "group")),"groupid"), env.opts.autoescape);
output += "&show=";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "show"), env.opts.autoescape);
output += "')\n            .then(response => response.text())\n            .then(data => {\n                document.getElementById('placeholder').innerHTML = data;\n            })\n            .catch(error => console.error(error));\n    }\n</script>\n";
;
}
else {
output += "\n<p class=\"mb-3 mt-4\">This group is archived. Its messages are read-only and new messages cannot be sent.</p>\n";
;
}
output += "\n";
cb(null, output);
})});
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

(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["editBulletin.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("layouts/base.html", true, "editBulletin.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
output += t_4;
output += "\n\n";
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
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\nWeeWoo | Edit Bulletin\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 6;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n";
var tasks = [];
tasks.push(
function(callback) {
env.getTemplate("includes/bulletinMenu.html", false, "editBulletin.html", false, function(t_9,t_8) {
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
output += "\n<h1 class=\"h3 mb-3\">Edit Bulletin</h1>\n<p class=\"mb-3\">Coordinator view | Active bulletin</p>\n\n<form method=\"post\" action=\"";
output += runtime.suppressValue((lineno = 11, colno = 38, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["edit_bulletin_submit"])), env.opts.autoescape);
output += "\" class=\"row g-3 mb-4\">\n    <input type=\"hidden\" name=\"bulletinid\" value=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "bulletinid"), env.opts.autoescape);
output += "\">\n    ";
var tasks = [];
tasks.push(
function(callback) {
env.getTemplate("includes/bulletinForm.html", false, "editBulletin.html", false, function(t_13,t_12) {
if(t_13) { cb(t_13); return; }
callback(null,t_12);});
});
tasks.push(
function(template, callback){
template.render(context.getVariables(), frame, function(t_15,t_14) {
if(t_15) { cb(t_15); return; }
callback(null,t_14);});
});
tasks.push(
function(result, callback){
output += result;
callback(null);
});
env.waterfall(tasks, function(){
output += "\n    <div class=\"col-12 mt-3\">\n        <button class=\"btn btn-dark me-2\" type=\"submit\">Save Changes</button>\n        <a class=\"btn btn-outline-dark me-2\" role=\"button\" href=\"";
output += runtime.suppressValue((lineno = 16, colno = 75, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["bulletin_board"])), env.opts.autoescape);
output += "\">Cancel</a>\n    </div>\n</form>\n<p class=\"mb-3\">Archived bulletins cannot be edited.</p>\n";
cb(null, output);
})});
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

(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["editMember.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("layouts/base.html", true, "editMember.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
output += t_4;
output += "\n\n";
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
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\nWeeWoo | Edit Member\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 6;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n";
var tasks = [];
tasks.push(
function(callback) {
env.getTemplate("includes/memberMenu.html", false, "editMember.html", false, function(t_9,t_8) {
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
output += "\n<h1 class=\"h3 mb-3\">Edit Member</h1>\n<p class=\"mb-3\">Coordinator view | Account: ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "member")),"accountstatus"), env.opts.autoescape);
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "member")),"membertype") == "Partner") {
output += " | ";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "member")),"verified")) {
output += "Verified";
;
}
else {
output += "Unverified";
;
}
;
}
output += "</p>\n\n<form method=\"post\" action=\"";
output += runtime.suppressValue((lineno = 11, colno = 38, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["edit_member_submit"])), env.opts.autoescape);
output += "\" class=\"row g-3 mb-4\">\n    <input type=\"hidden\" name=\"memberid\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "member")),"memberid"), env.opts.autoescape);
output += "\">\n    <div class=\"col-md-6\">\n        <label class=\"form-label\" for=\"fullnameinput\">Full name</label>\n        <input class=\"form-control\" type=\"text\" name=\"fullname\" value=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "fullname"), env.opts.autoescape);
output += "\" id=\"fullnameinput\">\n    </div>\n    <div class=\"col-md-6\">\n        <label class=\"form-label\" for=\"emailinput\">Email</label>\n        <input class=\"form-control\" type=\"email\" name=\"email\" value=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "email"), env.opts.autoescape);
output += "\" id=\"emailinput\">\n    </div>\n    <div class=\"col-md-6\">\n        <label class=\"form-label\" for=\"agencyselect\">Agency</label>\n        <select class=\"form-select\" name=\"agencyid\" id=\"agencyselect\">\n            <option value=\"\">No agency (partners)</option>\n            ";
frame = frame.push();
var t_14 = runtime.contextOrFrameLookup(context, frame, "agencies");
if(t_14) {t_14 = runtime.fromIterator(t_14);
var t_13 = t_14.length;
for(var t_12=0; t_12 < t_14.length; t_12++) {
var t_15 = t_14[t_12];
frame.set("a", t_15);
frame.set("loop.index", t_12 + 1);
frame.set("loop.index0", t_12);
frame.set("loop.revindex", t_13 - t_12);
frame.set("loop.revindex0", t_13 - t_12 - 1);
frame.set("loop.first", t_12 === 0);
frame.set("loop.last", t_12 === t_13 - 1);
frame.set("loop.length", t_13);
output += "\n                <option value=\"";
output += runtime.suppressValue(runtime.memberLookup((t_15),"agencyid"), env.opts.autoescape);
output += "\" ";
if(runtime.contextOrFrameLookup(context, frame, "agencyid") == env.getFilter("string").call(context, runtime.memberLookup((t_15),"agencyid"))) {
output += "selected";
;
}
output += ">";
output += runtime.suppressValue(runtime.memberLookup((t_15),"agencyname"), env.opts.autoescape);
output += "</option>\n            ";
;
}
}
frame = frame.pop();
output += "\n        </select>\n    </div>\n    <div class=\"col-md-6\">\n        <label class=\"form-label\" for=\"membertypeselect\">Member type</label>\n        <select class=\"form-select\" name=\"membertype\" id=\"membertypeselect\">\n            <option value=\"Officer\" ";
if(runtime.contextOrFrameLookup(context, frame, "membertype") == "Officer") {
output += "selected";
;
}
output += ">Officer</option>\n            <option value=\"Coordinator\" ";
if(runtime.contextOrFrameLookup(context, frame, "membertype") == "Coordinator") {
output += "selected";
;
}
output += ">Coordinator</option>\n            <option value=\"Partner\" ";
if(runtime.contextOrFrameLookup(context, frame, "membertype") == "Partner") {
output += "selected";
;
}
output += ">Partner</option>\n        </select>\n    </div>\n    <div class=\"col-12 mt-3\">\n        <button class=\"btn btn-dark me-2\" type=\"submit\">Save Changes</button>\n        <a class=\"btn btn-outline-dark me-2\" role=\"button\" href=\"";
output += runtime.suppressValue((lineno = 40, colno = 75, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["member_directory"])), env.opts.autoescape);
output += "\">Cancel</a>\n    </div>\n</form>\n<p class=\"mb-3\">Changing someone to Partner removes their agency and requires verification again.</p>\n";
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

(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["editMessage.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("layouts/base.html", true, "editMessage.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
output += t_4;
output += "\n\n";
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
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\nWeeWoo | Edit Message\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 6;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n";
var tasks = [];
tasks.push(
function(callback) {
env.getTemplate("includes/messageMenu.html", false, "editMessage.html", false, function(t_9,t_8) {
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
output += "\n<h1 class=\"h3 mb-3\">Edit Message</h1>\n<p class=\"mb-3\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "message")),"groupname"), env.opts.autoescape);
output += " | ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "message")),"sendername"), env.opts.autoescape);
output += " | ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "message")),"sentat"), env.opts.autoescape);
output += "</p>\n\n<form method=\"post\" action=\"";
output += runtime.suppressValue((lineno = 11, colno = 38, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["edit_message_submit"])), env.opts.autoescape);
output += "\" class=\"row g-3 mb-4\">\n    <input type=\"hidden\" name=\"messageid\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "message")),"messageid"), env.opts.autoescape);
output += "\">\n    <div class=\"col-12\">\n        <label class=\"form-label\" for=\"bodyinput\">Message</label>\n        <textarea class=\"form-control\" name=\"body\" id=\"bodyinput\" rows=\"4\">";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "body"), env.opts.autoescape);
output += "</textarea>\n    </div>\n    <div class=\"col-12 mt-3\">\n        <button class=\"btn btn-dark me-2\" type=\"submit\">Save Changes</button>\n        <a class=\"btn btn-outline-dark me-2\" role=\"button\" href=\"";
output += runtime.suppressValue((lineno = 19, colno = 75, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["conversation",runtime.makeKeywordArgs({"groupid": runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "message")),"groupid")})])), env.opts.autoescape);
output += "\">Cancel</a>\n    </div>\n</form>\n<p class=\"mb-3\">You may edit only your own messages. Revised messages display an Edited label.</p>\n";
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

(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["groupChart.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("layouts/base.html", true, "groupChart.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
output += t_4;
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("javascripts"))(env, context, frame, runtime, function(t_7,t_6) {
if(t_7) { cb(t_7); return; }
output += t_6;
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("content"))(env, context, frame, runtime, function(t_9,t_8) {
if(t_9) { cb(t_9); return; }
output += t_8;
output += "\n";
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
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\nWeeWoo | Group Analytics\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_javascripts(env, context, frame, runtime, cb) {
var lineno = 6;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n<script src=\"js/charts.js?v=9e6e9d4ed8\"></script>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 10;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n";
var tasks = [];
tasks.push(
function(callback) {
env.getTemplate("includes/groupMenu.html", false, "groupChart.html", false, function(t_11,t_10) {
if(t_11) { cb(t_11); return; }
callback(null,t_10);});
});
tasks.push(
function(template, callback){
template.render(context.getVariables(), frame, function(t_13,t_12) {
if(t_13) { cb(t_13); return; }
callback(null,t_12);});
});
tasks.push(
function(result, callback){
output += result;
callback(null);
});
env.waterfall(tasks, function(){
output += "\n<h1 class=\"h3 mb-3\">Group Analytics</h1>\n<p class=\"mb-3\">Groups by county and status | Fictional sample data</p>\n\n";
if(runtime.contextOrFrameLookup(context, frame, "rows")) {
output += "\n<div id=\"chart-container\" class=\"mb-3\">FusionCharts XT will load here!</div>\n\n<div class=\"table-responsive\">\n<table class=\"table table-sm\">\n    <thead><tr><th>County</th><th>Active</th><th>Archived</th></tr></thead>\n    <tbody>\n        ";
frame = frame.push();
var t_16 = runtime.contextOrFrameLookup(context, frame, "rows");
if(t_16) {t_16 = runtime.fromIterator(t_16);
var t_15 = t_16.length;
for(var t_14=0; t_14 < t_16.length; t_14++) {
var t_17 = t_16[t_14];
frame.set("row", t_17);
frame.set("loop.index", t_14 + 1);
frame.set("loop.index0", t_14);
frame.set("loop.revindex", t_15 - t_14);
frame.set("loop.revindex0", t_15 - t_14 - 1);
frame.set("loop.first", t_14 === 0);
frame.set("loop.last", t_14 === t_15 - 1);
frame.set("loop.length", t_15);
output += "\n            <tr><td>";
output += runtime.suppressValue(runtime.memberLookup((t_17),"county"), env.opts.autoescape);
output += "</td><td>";
output += runtime.suppressValue(runtime.memberLookup((t_17),"active"), env.opts.autoescape);
output += "</td><td>";
output += runtime.suppressValue(runtime.memberLookup((t_17),"archived"), env.opts.autoescape);
output += "</td></tr>\n        ";
;
}
}
frame = frame.pop();
output += "\n    </tbody>\n</table>\n</div>\n\n<script>\n    var categoryData = JSON.parse(";
output += runtime.suppressValue(env.getFilter("safe").call(context, env.getFilter("tojson").call(context, runtime.contextOrFrameLookup(context, frame, "categoryData"))), env.opts.autoescape);
output += ");\n    var activeData = JSON.parse(";
output += runtime.suppressValue(env.getFilter("safe").call(context, env.getFilter("tojson").call(context, runtime.contextOrFrameLookup(context, frame, "activeData"))), env.opts.autoescape);
output += ");\n    var archivedData = JSON.parse(";
output += runtime.suppressValue(env.getFilter("safe").call(context, env.getFilter("tojson").call(context, runtime.contextOrFrameLookup(context, frame, "archivedData"))), env.opts.autoescape);
output += ");\n\n    const chartConfig = {\n        type: 'stackedcolumn2d',\n        renderAt: 'chart-container',\n        width: '100%',\n        height: '300',\n        dataFormat: 'json',\n        dataSource: {\n            chart: {\n                caption: \"Response Groups by County\",\n                xAxisName: \"County\",\n                yAxisName: \"Groups\",\n                paletteColors: \"#dc3545,#adb5bd\",\n                theme: \"fusion\"\n            },\n            categories: [ { category: categoryData } ],\n            dataset: [\n                { seriesname: \"Active\", data: activeData },\n                { seriesname: \"Archived\", data: archivedData }\n            ]\n        }\n    };\n\n    FusionCharts.ready(function () {\n        new FusionCharts(chartConfig).render();\n    });\n</script>\n";
;
}
else {
output += "\n<p>There are no response groups yet, so there is nothing to chart.</p>\n";
;
}
output += "\n";
cb(null, output);
});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_title: b_title,
b_javascripts: b_javascripts,
b_content: b_content,
root: root
};

})();
})();

(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["groupDetails.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("layouts/base.html", true, "groupDetails.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
output += t_4;
output += "\n\n";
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
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\nWeeWoo | Group Details\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 6;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n";
var tasks = [];
tasks.push(
function(callback) {
env.getTemplate("includes/groupMenu.html", false, "groupDetails.html", false, function(t_9,t_8) {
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
output += "\n";
if((lineno = 8, colno = 17, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "session")),"get"), "session[\"get\"]", context, ["membertype"])) == "Coordinator" && runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "group")),"groupstatus") == "Active") {
output += "\n<h1 class=\"h3 mb-3\">Group Details and Edit</h1>\n";
;
}
else {
output += "\n<h1 class=\"h3 mb-3\">Group Details</h1>\n";
;
}
output += "\n<p class=\"mb-3\">";
output += runtime.suppressValue((lineno = 13, colno = 30, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "session")),"get"), "session[\"get\"]", context, ["membertype"])), env.opts.autoescape);
output += " view | ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "group")),"casenumber"), env.opts.autoescape);
output += " | ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "group")),"county"), env.opts.autoescape);
output += " County | ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "group")),"groupstatus"), env.opts.autoescape);
output += " | Created by ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "group")),"createdbyname"), env.opts.autoescape);
output += "</p>\n\n";
if((lineno = 15, colno = 17, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "session")),"get"), "session[\"get\"]", context, ["membertype"])) == "Coordinator" && runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "group")),"groupstatus") == "Active") {
output += "\n<form method=\"post\" action=\"";
output += runtime.suppressValue((lineno = 16, colno = 38, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["edit_group_submit"])), env.opts.autoescape);
output += "\" class=\"row g-3 mb-4\">\n    <input type=\"hidden\" name=\"groupid\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "group")),"groupid"), env.opts.autoescape);
output += "\">\n    <div class=\"col-12\">\n        <label class=\"form-label\" for=\"groupnameinput\">Group name</label>\n        <input class=\"form-control\" type=\"text\" name=\"groupname\" value=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "groupname"), env.opts.autoescape);
output += "\" id=\"groupnameinput\">\n    </div>\n    <div class=\"col-12\">\n        <label class=\"form-label\" for=\"descriptioninput\">Description</label>\n        <textarea class=\"form-control\" name=\"description\" id=\"descriptioninput\" rows=\"4\">";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "description") || "", env.opts.autoescape);
output += "</textarea>\n    </div>\n    <div class=\"col-12 mt-3\">\n        <button class=\"btn btn-dark me-2\" type=\"submit\">Save Changes</button>\n        <a class=\"btn btn-outline-dark me-2\" role=\"button\" href=\"";
output += runtime.suppressValue((lineno = 28, colno = 75, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["group_search"])), env.opts.autoescape);
output += "\">Cancel</a>\n        <a class=\"btn btn-outline-dark me-2\" role=\"button\" href=\"";
output += runtime.suppressValue((lineno = 29, colno = 75, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["conversation",runtime.makeKeywordArgs({"groupid": runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "group")),"groupid")})])), env.opts.autoescape);
output += "\">Open Conversation</a>\n        <button class=\"btn btn-dark me-2\" type=\"button\" data-bs-toggle=\"modal\" data-bs-target=\"#archiveGroup\">Archive Group</button>\n    </div>\n</form>\n";
;
}
else {
output += "\n<h2 class=\"h5 mb-3\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "group")),"groupname"), env.opts.autoescape);
output += "</h2>\n<p class=\"mb-3\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "group")),"description") || "No description.", env.opts.autoescape);
output += "</p>\n<p class=\"mb-3\"><a class=\"btn btn-outline-dark me-2\" role=\"button\" href=\"";
output += runtime.suppressValue((lineno = 36, colno = 83, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["conversation",runtime.makeKeywordArgs({"groupid": runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "group")),"groupid")})])), env.opts.autoescape);
output += "\">Open Conversation</a></p>\n";
;
}
output += "\n\n<h2 class=\"h5 mt-4 mb-3\">Assigned officers</h2>\n<div class=\"table-responsive\">\n    <table class=\"table table-sm\">\n        <thead>\n            <tr><th>Officer</th><th>Agency</th><th>Joined</th>";
if((lineno = 43, colno = 79, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "session")),"get"), "session[\"get\"]", context, ["membertype"])) == "Coordinator" && runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "group")),"groupstatus") == "Active") {
output += "<th>Actions</th>";
;
}
output += "</tr>\n        </thead>\n        <tbody>\n            ";
frame = frame.push();
var t_14 = runtime.contextOrFrameLookup(context, frame, "officers");
if(t_14) {t_14 = runtime.fromIterator(t_14);
var t_13 = t_14.length;
for(var t_12=0; t_12 < t_14.length; t_12++) {
var t_15 = t_14[t_12];
frame.set("o", t_15);
frame.set("loop.index", t_12 + 1);
frame.set("loop.index0", t_12);
frame.set("loop.revindex", t_13 - t_12);
frame.set("loop.revindex0", t_13 - t_12 - 1);
frame.set("loop.first", t_12 === 0);
frame.set("loop.last", t_12 === t_13 - 1);
frame.set("loop.length", t_13);
output += "\n                <tr>\n                    <td>";
output += runtime.suppressValue(runtime.memberLookup((t_15),"fullname"), env.opts.autoescape);
output += "</td>\n                    <td>";
output += runtime.suppressValue(runtime.memberLookup((t_15),"agencyname"), env.opts.autoescape);
output += "</td>\n                    <td>";
output += runtime.suppressValue(runtime.memberLookup((t_15),"joinedat"), env.opts.autoescape);
output += "</td>\n                    ";
if((lineno = 51, colno = 37, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "session")),"get"), "session[\"get\"]", context, ["membertype"])) == "Coordinator" && runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "group")),"groupstatus") == "Active") {
output += "\n                    <td>\n                        <form method=\"post\" action=\"";
output += runtime.suppressValue((lineno = 53, colno = 62, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["remove_group_officer"])), env.opts.autoescape);
output += "\" class=\"d-inline\">\n                            <input type=\"hidden\" name=\"groupid\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "group")),"groupid"), env.opts.autoescape);
output += "\">\n                            <input type=\"hidden\" name=\"memberid\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((t_15),"memberid"), env.opts.autoescape);
output += "\">\n                            <button class=\"btn btn-link btn-sm p-0\" type=\"submit\">Remove</button>\n                        </form>\n                    </td>\n                    ";
;
}
output += "\n                </tr>\n            ";
;
}
}
if (!t_13) {
output += "\n                <tr><td colspan=\"4\">No officers assigned yet.</td></tr>\n            ";
}
frame = frame.pop();
output += "\n        </tbody>\n    </table>\n</div>\n\n";
if((lineno = 68, colno = 17, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "session")),"get"), "session[\"get\"]", context, ["membertype"])) == "Coordinator" && runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "group")),"groupstatus") == "Active") {
output += "\n<form method=\"post\" action=\"";
output += runtime.suppressValue((lineno = 69, colno = 38, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["add_group_officer"])), env.opts.autoescape);
output += "\" class=\"row g-3 mb-4\">\n    <input type=\"hidden\" name=\"groupid\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "group")),"groupid"), env.opts.autoescape);
output += "\">\n    <div class=\"col-md-6\">\n        <label class=\"form-label\" for=\"officerselect\">Add active officer</label>\n        <select class=\"form-select\" name=\"memberid\" id=\"officerselect\">\n            <option value=\"\">Select an officer</option>\n            ";
frame = frame.push();
var t_18 = runtime.contextOrFrameLookup(context, frame, "eligible");
if(t_18) {t_18 = runtime.fromIterator(t_18);
var t_17 = t_18.length;
for(var t_16=0; t_16 < t_18.length; t_16++) {
var t_19 = t_18[t_16];
frame.set("o", t_19);
frame.set("loop.index", t_16 + 1);
frame.set("loop.index0", t_16);
frame.set("loop.revindex", t_17 - t_16);
frame.set("loop.revindex0", t_17 - t_16 - 1);
frame.set("loop.first", t_16 === 0);
frame.set("loop.last", t_16 === t_17 - 1);
frame.set("loop.length", t_17);
output += "\n                <option value=\"";
output += runtime.suppressValue(runtime.memberLookup((t_19),"memberid"), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(runtime.memberLookup((t_19),"fullname"), env.opts.autoescape);
output += " (";
output += runtime.suppressValue(runtime.memberLookup((t_19),"agencyname"), env.opts.autoescape);
output += ")</option>\n            ";
;
}
}
frame = frame.pop();
output += "\n        </select>\n    </div>\n    <div class=\"col-12 mt-3\">\n        <button class=\"btn btn-dark me-2\" type=\"submit\">Add Officer</button>\n    </div>\n</form>\n\n<div class=\"modal fade\" role=\"dialog\" tabindex=\"-1\" id=\"archiveGroup\">\n    <div class=\"modal-dialog modal-dialog-centered\" role=\"document\">\n        <div class=\"modal-content\">\n            <div class=\"modal-header\">\n                <h2 class=\"h5 modal-title\">Archive response group</h2>\n                <button class=\"btn-close\" type=\"button\" aria-label=\"Close\" data-bs-dismiss=\"modal\"></button>\n            </div>\n            <div class=\"modal-body\">\n                <p class=\"mb-3\">Archive ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "group")),"groupname"), env.opts.autoescape);
output += " (";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "group")),"casenumber"), env.opts.autoescape);
output += ")? Existing messages remain available as read-only history. New messages will be disabled.</p>\n            </div>\n            <div class=\"modal-footer\">\n                <button class=\"btn btn-outline-secondary\" type=\"button\" data-bs-dismiss=\"modal\">Cancel</button>\n                <form method=\"post\" action=\"";
output += runtime.suppressValue((lineno = 97, colno = 54, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["archive_group"])), env.opts.autoescape);
output += "\">\n                    <input type=\"hidden\" name=\"groupid\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "group")),"groupid"), env.opts.autoescape);
output += "\">\n                    <button class=\"btn btn-dark\" type=\"submit\">Confirm</button>\n                </form>\n            </div>\n        </div>\n    </div>\n</div>\n";
;
}
output += "\n<p class=\"mb-3\">Duplicate assignments are rejected. Archived groups are read-only.</p>\n";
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

(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["groupSearch.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("layouts/base.html", true, "groupSearch.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
output += t_4;
output += "\n\n";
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
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\nWeeWoo | Group Search\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 6;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n";
var tasks = [];
tasks.push(
function(callback) {
env.getTemplate("includes/groupMenu.html", false, "groupSearch.html", false, function(t_9,t_8) {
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
output += "\n<h1 class=\"h3 mb-3\">Group Search</h1>\n<p class=\"mb-3\">";
if((lineno = 9, colno = 33, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "session")),"get"), "session[\"get\"]", context, ["membertype"])) == "Officer") {
output += "Officer view | Only the groups you are assigned to";
;
}
else {
output += "Coordinator view";
;
}
output += "</p>\n\n<form method=\"get\" action=\"";
output += runtime.suppressValue((lineno = 11, colno = 37, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["ajax_group_search"])), env.opts.autoescape);
output += "\" class=\"row g-3 mb-4\">\n    <div class=\"col-md-6\">\n        <label class=\"form-label\" for=\"nameinput\">Group name</label>\n        <input class=\"form-control\" type=\"text\" name=\"name\" id=\"nameinput\">\n    </div>\n    <div class=\"col-md-6\">\n        <label class=\"form-label\" for=\"alertselect\">Alert</label>\n        <select class=\"form-select\" name=\"alertid\" id=\"alertselect\">\n            <option value=\"\">All alerts</option>\n            ";
frame = frame.push();
var t_14 = runtime.contextOrFrameLookup(context, frame, "alerts");
if(t_14) {t_14 = runtime.fromIterator(t_14);
var t_13 = t_14.length;
for(var t_12=0; t_12 < t_14.length; t_12++) {
var t_15 = t_14[t_12];
frame.set("a", t_15);
frame.set("loop.index", t_12 + 1);
frame.set("loop.index0", t_12);
frame.set("loop.revindex", t_13 - t_12);
frame.set("loop.revindex0", t_13 - t_12 - 1);
frame.set("loop.first", t_12 === 0);
frame.set("loop.last", t_12 === t_13 - 1);
frame.set("loop.length", t_13);
output += "\n                <option value=\"";
output += runtime.suppressValue(runtime.memberLookup((t_15),"alertid"), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(runtime.memberLookup((t_15),"casenumber"), env.opts.autoescape);
output += "</option>\n            ";
;
}
}
frame = frame.pop();
output += "\n        </select>\n    </div>\n    <div class=\"col-md-6\">\n        <label class=\"form-label\" for=\"countyselect\">County</label>\n        <select class=\"form-select\" name=\"county\" id=\"countyselect\">\n            <option value=\"\">All counties</option>\n            <option value=\"North\">North</option>\n            <option value=\"River\">River</option>\n            <option value=\"Lake\">Lake</option>\n        </select>\n    </div>\n    <div class=\"col-md-6\">\n        <label class=\"form-label\" for=\"statusselect\">Status</label>\n        <select class=\"form-select\" name=\"status\" id=\"statusselect\">\n            <option value=\"\">All statuses</option>\n            <option value=\"Active\">Active</option>\n            <option value=\"Archived\">Archived</option>\n        </select>\n    </div>\n    <div class=\"col-12 mt-3\">\n        <button class=\"btn btn-dark me-2\" type=\"submit\">Search</button>\n        <a class=\"btn btn-outline-dark me-2\" role=\"button\" href=\"";
output += runtime.suppressValue((lineno = 44, colno = 75, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["group_search"])), env.opts.autoescape);
output += "\">Clear</a>\n        ";
if((lineno = 45, colno = 25, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "session")),"get"), "session[\"get\"]", context, ["membertype"])) == "Coordinator") {
output += "<a class=\"btn btn-outline-dark me-2\" role=\"button\" href=\"";
output += runtime.suppressValue((lineno = 45, colno = 126, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["new_group"])), env.opts.autoescape);
output += "\">New Group</a>";
;
}
output += "\n    </div>\n</form>\n\n<div id=\"placeholder\">\n    ";
var tasks = [];
tasks.push(
function(callback) {
env.getTemplate("includes/groupTable.html", false, "groupSearch.html", false, function(t_17,t_16) {
if(t_17) { cb(t_17); return; }
callback(null,t_16);});
});
tasks.push(
function(template, callback){
template.render(context.getVariables(), frame, function(t_19,t_18) {
if(t_19) { cb(t_19); return; }
callback(null,t_18);});
});
tasks.push(
function(result, callback){
output += result;
callback(null);
});
env.waterfall(tasks, function(){
output += "\n</div>\n\n<script>\n    window.addEventListener(\"load\", init);\n    function init(){\n        let targetform = document.forms[0];\n        targetform.addEventListener(\"submit\", loadTable);\n    }\n\n    function loadTable(event){\n        event.preventDefault();\n        let form = document.forms[0];\n        WeeWooApp.fetch('/ajaxgroupsearch?name=' + encodeURIComponent(form.name.value)\n              + '&alertid=' + form.alertid.value\n              + '&county=' + form.county.value\n              + '&status=' + form.status.value)\n            .then(response => response.text())\n            .then(data => {\n                document.getElementById('placeholder').innerHTML = data;\n            })\n            .catch(error => console.error(error));\n    }\n</script>\n";
cb(null, output);
})});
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
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
output += t_4;
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("javascripts"))(env, context, frame, runtime, function(t_7,t_6) {
if(t_7) { cb(t_7); return; }
output += t_6;
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("content"))(env, context, frame, runtime, function(t_9,t_8) {
if(t_9) { cb(t_9); return; }
output += t_8;
output += "\n";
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
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\nWeeWoo | Home\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_javascripts(env, context, frame, runtime, cb) {
var lineno = 6;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n";
if((lineno = 7, colno = 17, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "session")),"get"), "session[\"get\"]", context, ["membertype"])) == "Coordinator") {
output += "\n<script src=\"js/charts.js?v=9e6e9d4ed8\"></script>\n";
;
}
output += "\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 12;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n<h1 class=\"h3 mb-3\">Welcome, ";
output += runtime.suppressValue((lineno = 13, colno = 43, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "session")),"get"), "session[\"get\"]", context, ["fullname"])), env.opts.autoescape);
output += "</h1>\n<p class=\"mb-3\">";
output += runtime.suppressValue((lineno = 14, colno = 30, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "session")),"get"), "session[\"get\"]", context, ["membertype"])), env.opts.autoescape);
output += " view</p>\n\n";
frame = frame.push();
var t_12 = runtime.contextOrFrameLookup(context, frame, "alerts");
if(t_12) {t_12 = runtime.fromIterator(t_12);
var t_11 = t_12.length;
for(var t_10=0; t_10 < t_12.length; t_10++) {
var t_13 = t_12[t_10];
frame.set("a", t_13);
frame.set("loop.index", t_10 + 1);
frame.set("loop.index0", t_10);
frame.set("loop.revindex", t_11 - t_10);
frame.set("loop.revindex0", t_11 - t_10 - 1);
frame.set("loop.first", t_10 === 0);
frame.set("loop.last", t_10 === t_11 - 1);
frame.set("loop.length", t_11);
output += "\n<div class=\"alert ww-banner d-flex flex-wrap align-items-center gap-3 mb-2\" role=\"alert\">\n    <span class=\"badge fs-6\"><i class=\"bi bi-broadcast me-1\"></i>ACTIVE AMBER ALERT</span>\n    <span class=\"fw-semibold\">";
output += runtime.suppressValue(runtime.memberLookup((t_13),"casenumber"), env.opts.autoescape);
output += "</span>\n    <span>";
output += runtime.suppressValue(runtime.memberLookup((t_13),"county"), env.opts.autoescape);
output += " County</span>\n    <span>";
output += runtime.suppressValue(runtime.memberLookup((t_13),"groupcount"), env.opts.autoescape);
output += " active group(s)</span>\n    <span class=\"ms-auto\">Elapsed: <span class=\"fw-semibold font-monospace elapsed\">";
output += runtime.suppressValue(runtime.memberLookup((t_13),"startedat"), env.opts.autoescape);
output += "</span></span>\n</div>\n<input type=\"hidden\" class=\"alertstart\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((t_13),"startedat"), env.opts.autoescape);
output += "\">\n";
;
}
}
frame = frame.pop();
output += "\n\n";
if((lineno = 27, colno = 17, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "session")),"get"), "session[\"get\"]", context, ["membertype"])) == "Coordinator") {
output += "\n<div class=\"row g-3 mt-2 mb-4\">\n    <div class=\"col-md-3\"><div class=\"stat border rounded p-3 h-100\"><p class=\"h3 mb-1\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "stats")),"alerts"), env.opts.autoescape);
output += "</p><p class=\"mb-0\">Active alerts</p></div></div>\n    <div class=\"col-md-3\"><div class=\"stat border rounded p-3 h-100\"><p class=\"h3 mb-1\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "stats")),"groups"), env.opts.autoescape);
output += "</p><p class=\"mb-0\">Active response groups</p></div></div>\n    <div class=\"col-md-3\"><div class=\"stat border rounded p-3 h-100\"><p class=\"h3 mb-1\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "stats")),"bulletins"), env.opts.autoescape);
output += "</p><p class=\"mb-0\">Active bulletins</p></div></div>\n    <div class=\"col-md-3\"><div class=\"stat border rounded p-3 h-100\"><p class=\"h3 mb-1\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "stats")),"unverified"), env.opts.autoescape);
output += "</p><p class=\"mb-0\"><a href=\"";
output += runtime.suppressValue((lineno = 32, colno = 149, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["member_directory"])), env.opts.autoescape);
output += "\">Partners awaiting verification</a></p></div></div>\n</div>\n\n<div class=\"row g-3 mb-4\">\n    <div class=\"col-lg-7\"><div class=\"border rounded p-2\"><div id=\"groupchart\">FusionCharts XT will load here!</div></div></div>\n    <div class=\"col-lg-5\"><div class=\"border rounded p-2\"><div id=\"officerchart\">FusionCharts XT will load here!</div></div></div>\n</div>\n\n<div class=\"row g-3\">\n    <div class=\"col-md-3\">\n        <div class=\"border rounded bg-light p-3 h-100\">\n            <h2 class=\"h5 mb-3\">Members</h2>\n            <a class=\"d-block mb-1\" href=\"";
output += runtime.suppressValue((lineno = 44, colno = 52, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["add_member"])), env.opts.autoescape);
output += "\">Add Member</a>\n            <a class=\"d-block mb-1\" href=\"";
output += runtime.suppressValue((lineno = 45, colno = 52, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["member_directory"])), env.opts.autoescape);
output += "\">Member Directory</a>\n            <a class=\"d-block\" href=\"";
output += runtime.suppressValue((lineno = 46, colno = 47, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["member_chart"])), env.opts.autoescape);
output += "\">Member Analytics</a>\n        </div>\n    </div>\n    <div class=\"col-md-3\">\n        <div class=\"border rounded bg-light p-3 h-100\">\n            <h2 class=\"h5 mb-3\">Alerts and Groups</h2>\n            <a class=\"d-block mb-1\" href=\"";
output += runtime.suppressValue((lineno = 52, colno = 52, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["new_group"])), env.opts.autoescape);
output += "\">New Response Group</a>\n            <a class=\"d-block mb-1\" href=\"";
output += runtime.suppressValue((lineno = 53, colno = 52, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["group_search"])), env.opts.autoescape);
output += "\">Group Search</a>\n            <a class=\"d-block\" href=\"";
output += runtime.suppressValue((lineno = 54, colno = 47, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["group_chart"])), env.opts.autoescape);
output += "\">Group Analytics</a>\n        </div>\n    </div>\n    <div class=\"col-md-3\">\n        <div class=\"border rounded bg-light p-3 h-100\">\n            <h2 class=\"h5 mb-3\">Messages</h2>\n            <a class=\"d-block mb-1\" href=\"";
output += runtime.suppressValue((lineno = 60, colno = 52, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["message_search"])), env.opts.autoescape);
output += "\">Message Search</a>\n            <a class=\"d-block\" href=\"";
output += runtime.suppressValue((lineno = 61, colno = 47, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["message_chart"])), env.opts.autoescape);
output += "\">Message Analytics</a>\n        </div>\n    </div>\n    <div class=\"col-md-3\">\n        <div class=\"border rounded bg-light p-3 h-100\">\n            <h2 class=\"h5 mb-3\">Bulletins</h2>\n            <a class=\"d-block mb-1\" href=\"";
output += runtime.suppressValue((lineno = 67, colno = 52, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["new_bulletin"])), env.opts.autoescape);
output += "\">New Bulletin</a>\n            <a class=\"d-block mb-1\" href=\"";
output += runtime.suppressValue((lineno = 68, colno = 52, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["bulletin_board"])), env.opts.autoescape);
output += "\">Bulletin Board</a>\n            <a class=\"d-block\" href=\"";
output += runtime.suppressValue((lineno = 69, colno = 47, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["ack_chart"])), env.opts.autoescape);
output += "\">Acknowledgment Analytics</a>\n        </div>\n    </div>\n</div>\n\n<script>\n    var groupData = JSON.parse(";
output += runtime.suppressValue(env.getFilter("safe").call(context, env.getFilter("tojson").call(context, runtime.contextOrFrameLookup(context, frame, "groupData"))), env.opts.autoescape);
output += ");\n    var officerData = JSON.parse(";
output += runtime.suppressValue(env.getFilter("safe").call(context, env.getFilter("tojson").call(context, runtime.contextOrFrameLookup(context, frame, "officerData"))), env.opts.autoescape);
output += ");\n\n    const groupConfig = {\n        type: 'column2d',\n        renderAt: 'groupchart',\n        width: '100%',\n        height: '300',\n        dataFormat: 'json',\n        dataSource: {\n            chart: {\n                caption: \"Messages by Active Response Group\",\n                xAxisName: \"Group\",\n                yAxisName: \"Messages\",\n                paletteColors: \"#dc3545,#e4472d,#ec5a24,#f56c1c,#fd7e14\",\n                theme: \"fusion\"\n            },\n            data: groupData\n        }\n    };\n    const officerConfig = {\n        type: 'bar2d',\n        renderAt: 'officerchart',\n        width: '100%',\n        height: '300',\n        dataFormat: 'json',\n        dataSource: {\n            chart: {\n                caption: \"Officers Assigned per Active Alert\",\n                xAxisName: \"Alert\",\n                yAxisName: \"Officers\",\n                paletteColors: \"#dc3545,#ec5a24,#fd7e14\",\n                theme: \"fusion\"\n            },\n            data: officerData\n        }\n    };\n\n    FusionCharts.ready(function () {\n        new FusionCharts(groupConfig).render();\n        new FusionCharts(officerConfig).render();\n    });\n</script>\n";
;
}
output += "\n\n";
if((lineno = 120, colno = 17, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "session")),"get"), "session[\"get\"]", context, ["membertype"])) == "Officer") {
output += "\n    ";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "stats")),"unread") > 0) {
output += "\n    <div class=\"ww-highlight rounded p-3 mt-3\">\n        You have ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "stats")),"unread"), env.opts.autoescape);
output += " internal bulletin(s) waiting for your acknowledgment.\n        <a href=\"";
output += runtime.suppressValue((lineno = 124, colno = 27, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["bulletin_board"])), env.opts.autoescape);
output += "\">Open the Bulletin Board</a>\n    </div>\n    ";
;
}
output += "\n    <h2 class=\"h5 mt-4 mb-3\">My Response Groups</h2>\n    <div class=\"table-responsive\">\n        <table class=\"table table-sm\">\n            <thead><tr><th>Group</th><th>Alert</th><th>County</th><th>Status</th><th>Actions</th></tr></thead>\n            <tbody>\n            ";
frame = frame.push();
var t_16 = runtime.contextOrFrameLookup(context, frame, "groups");
if(t_16) {t_16 = runtime.fromIterator(t_16);
var t_15 = t_16.length;
for(var t_14=0; t_14 < t_16.length; t_14++) {
var t_17 = t_16[t_14];
frame.set("g", t_17);
frame.set("loop.index", t_14 + 1);
frame.set("loop.index0", t_14);
frame.set("loop.revindex", t_15 - t_14);
frame.set("loop.revindex0", t_15 - t_14 - 1);
frame.set("loop.first", t_14 === 0);
frame.set("loop.last", t_14 === t_15 - 1);
frame.set("loop.length", t_15);
output += "\n                <tr>\n                    <td>";
output += runtime.suppressValue(runtime.memberLookup((t_17),"groupname"), env.opts.autoescape);
output += "</td>\n                    <td>";
output += runtime.suppressValue(runtime.memberLookup((t_17),"casenumber"), env.opts.autoescape);
output += "</td>\n                    <td>";
output += runtime.suppressValue(runtime.memberLookup((t_17),"county"), env.opts.autoescape);
output += "</td>\n                    <td>";
output += runtime.suppressValue(runtime.memberLookup((t_17),"groupstatus"), env.opts.autoescape);
output += "</td>\n                    <td><a class=\"me-3\" href=\"";
output += runtime.suppressValue((lineno = 138, colno = 56, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["conversation",runtime.makeKeywordArgs({"groupid": runtime.memberLookup((t_17),"groupid")})])), env.opts.autoescape);
output += "\">Open Conversation</a></td>\n                </tr>\n            ";
;
}
}
if (!t_15) {
output += "\n                <tr><td colspan=\"5\">You are not assigned to any response group yet.</td></tr>\n            ";
}
frame = frame.pop();
output += "\n            </tbody>\n        </table>\n    </div>\n";
;
}
output += "\n\n";
if((lineno = 148, colno = 17, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "session")),"get"), "session[\"get\"]", context, ["membertype"])) == "Partner") {
output += "\n    ";
if((lineno = 149, colno = 21, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "session")),"get"), "session[\"get\"]", context, ["verified"]))) {
output += "\n    <p class=\"mb-3\">Your partner account is verified. You can read bulletins that coordinators mark for Community sharing.</p>\n    <a class=\"btn btn-dark me-2\" role=\"button\" href=\"";
output += runtime.suppressValue((lineno = 151, colno = 63, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["bulletin_board"])), env.opts.autoescape);
output += "\">View Community Bulletins</a>\n    ";
;
}
else {
output += "\n    <p class=\"mb-3\">Your partner account is waiting for a coordinator to verify it.</p>\n    ";
;
}
output += "\n";
;
}
output += "\n\n<script>\n    document.addEventListener(\"DOMContentLoaded\", init);\n\n    function init(){\n        elapsedClock();\n        setInterval(elapsedClock, 1000);\n    }\n\n    function getTimeDiff(date1, date2){\n        if (date1 > date2) {\n            return (date1 - date2)/1000;\n        }\n        return (date2 - date1)/1000;\n    }\n\n    function elapsedClock(){\n        let starts = document.getElementsByClassName(\"alertstart\");\n        let displays = document.getElementsByClassName(\"elapsed\");\n        for (let i = 0; i < starts.length; i++) {\n            let currentTime = new Date();\n            let startTime = new Date(starts[i].value);\n\n            let timeDiff = Math.floor(getTimeDiff(currentTime, startTime));\n            let days = Math.floor(timeDiff / (24*60*60));\n            timeDiff -= days * (24*60*60);\n            let hours = Math.floor(timeDiff / (60*60));\n            timeDiff -= hours * (60*60);\n            let minutes = Math.floor(timeDiff / 60);\n            timeDiff -= minutes * 60;\n            let seconds = timeDiff;\n\n            if (hours < 10) hours = \"0\" + hours;\n            if (minutes < 10) minutes = \"0\" + minutes;\n            if (seconds < 10) seconds = \"0\" + seconds;\n\n            displays[i].innerHTML = days + \"d \" + hours + \":\" + minutes + \":\" + seconds;\n        }\n    }\n</script>\n";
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
root: root
};

})();
})();

(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["login.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("layouts/base.html", true, "login.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
output += t_4;
output += "\n\n";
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
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\nWeeWoo | Try the Demo\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 6;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n";
if(!runtime.contextOrFrameLookup(context, frame, "storage")) {
output += "\n<div class=\"alert alert-danger\" role=\"alert\">This demo keeps you signed in with browser storage, which is turned off here. Allow site data or leave private browsing, then reload.</div>\n";
;
}
output += "\n<div class=\"row g-4\">\n    <div class=\"col-lg-7\">\n        <h1 class=\"h3 mb-3\">Try WeeWoo</h1>\n        <p class=\"mb-3\">WeeWoo is a messaging system for police teams responding to an AMBER Alert. Choose a role to look around. No password is needed, and what you change stays in this browser.</p>\n        <div class=\"list-group mb-3\">\n        ";
frame = frame.push();
var t_10 = runtime.contextOrFrameLookup(context, frame, "roles");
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
output += "\n            <form method=\"post\" action=\"";
output += runtime.suppressValue((lineno = 16, colno = 50, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["login_submit"])), env.opts.autoescape);
output += "\">\n                <input type=\"hidden\" name=\"memberid\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((t_11),"memberid"), env.opts.autoescape);
output += "\">\n                <button class=\"list-group-item list-group-item-action py-3\" type=\"submit\"><span class=\"fw-semibold d-block\">";
output += runtime.suppressValue(runtime.memberLookup((t_11),"role"), env.opts.autoescape);
output += "</span><span class=\"small text-muted d-block\">";
output += runtime.suppressValue(runtime.memberLookup((t_11),"fullname"), env.opts.autoescape);
output += ". ";
output += runtime.suppressValue(runtime.memberLookup((t_11),"about"), env.opts.autoescape);
output += "</span></button>\n            </form>\n        ";
;
}
}
frame = frame.pop();
output += "\n        </div>\n        <form method=\"post\" action=\"";
output += runtime.suppressValue((lineno = 22, colno = 46, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["login_submit"])), env.opts.autoescape);
output += "\" class=\"row g-2 align-items-end mb-3\">\n            <div class=\"col-sm-8\">\n                <label class=\"form-label\" for=\"memberselect\">Or sign in as any member</label>\n                <select class=\"form-select\" name=\"memberid\" id=\"memberselect\">\n                    ";
frame = frame.push();
var t_14 = runtime.contextOrFrameLookup(context, frame, "members");
if(t_14) {t_14 = runtime.fromIterator(t_14);
var t_13 = t_14.length;
for(var t_12=0; t_12 < t_14.length; t_12++) {
var t_15 = t_14[t_12];
frame.set("m", t_15);
frame.set("loop.index", t_12 + 1);
frame.set("loop.index0", t_12);
frame.set("loop.revindex", t_13 - t_12);
frame.set("loop.revindex0", t_13 - t_12 - 1);
frame.set("loop.first", t_12 === 0);
frame.set("loop.last", t_12 === t_13 - 1);
frame.set("loop.length", t_13);
output += "\n                    <option value=\"";
output += runtime.suppressValue(runtime.memberLookup((t_15),"memberid"), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(runtime.memberLookup((t_15),"fullname"), env.opts.autoescape);
output += " (";
output += runtime.suppressValue(runtime.memberLookup((t_15),"membertype"), env.opts.autoescape);
if(runtime.memberLookup((t_15),"accountstatus") != "Active") {
output += ", inactive";
;
}
output += ")</option>\n                    ";
;
}
}
frame = frame.pop();
output += "\n                </select>\n            </div>\n            <div class=\"col-sm-4\"><button class=\"btn btn-dark\" type=\"submit\">Sign In</button></div>\n        </form>\n        <p class=\"small text-muted mb-0\">Open a second tab as someone else in the same group to see messages arrive as they are sent.</p>\n    </div>\n    <div class=\"col-lg-5\">\n        <section class=\"card mb-3\">\n            <div class=\"card-header bg-white\"><h2 class=\"h6 mb-0\">Who built it</h2></div>\n            <div class=\"card-body\">\n                <p class=\"mb-2\">A team project for BIT 4444 at Virginia Tech, with one module each:</p>\n                <ul class=\"mb-0\">\n                    <li>Ben McCracken: agency and member management</li>\n                    <li>Joseph Nguyen: alert and response group management</li>\n                    <li>Austin Mitchell: group messaging</li>\n                    <li>Justin Trostle: bulletins and acknowledgments</li>\n                </ul>\n            </div>\n        </section>\n        <p class=\"small text-muted\">The original runs on Flask and MySQL. This copy uses the same pages and rules, with a small sample database kept in your browser.</p>\n        <form method=\"post\" action=\"";
output += runtime.suppressValue((lineno = 49, colno = 46, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["reset_demo"])), env.opts.autoescape);
output += "\">\n            <button class=\"btn btn-outline-dark btn-sm\" type=\"submit\">Reset the sample data</button>\n        </form>\n    </div>\n</div>\n";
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

(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["memberChart.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("layouts/base.html", true, "memberChart.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
output += t_4;
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("javascripts"))(env, context, frame, runtime, function(t_7,t_6) {
if(t_7) { cb(t_7); return; }
output += t_6;
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("content"))(env, context, frame, runtime, function(t_9,t_8) {
if(t_9) { cb(t_9); return; }
output += t_8;
output += "\n";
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
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\nWeeWoo | Member Analytics\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_javascripts(env, context, frame, runtime, cb) {
var lineno = 6;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n<script src=\"js/charts.js?v=9e6e9d4ed8\"></script>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 10;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n";
var tasks = [];
tasks.push(
function(callback) {
env.getTemplate("includes/memberMenu.html", false, "memberChart.html", false, function(t_11,t_10) {
if(t_11) { cb(t_11); return; }
callback(null,t_10);});
});
tasks.push(
function(template, callback){
template.render(context.getVariables(), frame, function(t_13,t_12) {
if(t_13) { cb(t_13); return; }
callback(null,t_12);});
});
tasks.push(
function(result, callback){
output += result;
callback(null);
});
env.waterfall(tasks, function(){
output += "\n<h1 class=\"h3 mb-3\">Member Analytics</h1>\n<p class=\"mb-3\">Active officers by agency | Fictional sample data</p>\n\n";
if(runtime.contextOrFrameLookup(context, frame, "rows")) {
output += "\n<div id=\"chart-container\" class=\"mb-3\">FusionCharts XT will load here!</div>\n\n<div class=\"table-responsive\">\n<table class=\"table table-sm\">\n    <thead><tr><th>Agency</th><th>Active officers</th></tr></thead>\n    <tbody>\n        ";
frame = frame.push();
var t_16 = runtime.contextOrFrameLookup(context, frame, "rows");
if(t_16) {t_16 = runtime.fromIterator(t_16);
var t_15 = t_16.length;
for(var t_14=0; t_14 < t_16.length; t_14++) {
var t_17 = t_16[t_14];
frame.set("row", t_17);
frame.set("loop.index", t_14 + 1);
frame.set("loop.index0", t_14);
frame.set("loop.revindex", t_15 - t_14);
frame.set("loop.revindex0", t_15 - t_14 - 1);
frame.set("loop.first", t_14 === 0);
frame.set("loop.last", t_14 === t_15 - 1);
frame.set("loop.length", t_15);
output += "\n            <tr><td>";
output += runtime.suppressValue(runtime.memberLookup((t_17),"label"), env.opts.autoescape);
output += "</td><td>";
output += runtime.suppressValue(runtime.memberLookup((t_17),"value"), env.opts.autoescape);
output += "</td></tr>\n        ";
;
}
}
frame = frame.pop();
output += "\n    </tbody>\n</table>\n</div>\n\n<script>\n    var importedData = JSON.parse(";
output += runtime.suppressValue(env.getFilter("safe").call(context, env.getFilter("tojson").call(context, runtime.contextOrFrameLookup(context, frame, "chartData"))), env.opts.autoescape);
output += ");\n\n    const chartConfig = {\n        type: 'bar2d',\n        renderAt: 'chart-container',\n        width: '100%',\n        height: '300',\n        dataFormat: 'json',\n        dataSource: {\n            chart: {\n                caption: \"Active Officers by Agency\",\n                xAxisName: \"Agency\",\n                yAxisName: \"Active Officers\",\n                paletteColors: \"#dc3545,#ec5a24,#fd7e14\",\n                theme: \"fusion\"\n            },\n            data: importedData\n        }\n    };\n\n    FusionCharts.ready(function () {\n        new FusionCharts(chartConfig).render();\n    });\n</script>\n";
;
}
else {
output += "\n<p>There are no active officers yet, so there is nothing to chart.</p>\n";
;
}
output += "\n";
cb(null, output);
});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_title: b_title,
b_javascripts: b_javascripts,
b_content: b_content,
root: root
};

})();
})();

(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["memberDirectory.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("layouts/base.html", true, "memberDirectory.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
output += t_4;
output += "\n\n";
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
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\nWeeWoo | Member Directory\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 6;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n";
var tasks = [];
tasks.push(
function(callback) {
env.getTemplate("includes/memberMenu.html", false, "memberDirectory.html", false, function(t_9,t_8) {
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
output += "\n<div class=\"d-flex justify-content-between align-items-center mb-3\">\n    <h1 class=\"h3 mb-0\">Member Directory</h1>\n    <a class=\"btn btn-dark btn-sm\" role=\"button\" href=\"";
output += runtime.suppressValue((lineno = 10, colno = 65, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["add_member"])), env.opts.autoescape);
output += "\"><i class=\"bi bi-person-plus me-1\"></i>Add Member</a>\n</div>\n\n<section class=\"card mb-3\">\n    <div class=\"card-body\">\n        <form method=\"get\" action=\"";
output += runtime.suppressValue((lineno = 15, colno = 45, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["ajax_member_search"])), env.opts.autoescape);
output += "\" class=\"row g-3\">\n            <div class=\"col-md-4\">\n                <label class=\"form-label\" for=\"searchText\">Name or Email</label>\n                <input class=\"form-control\" type=\"text\" name=\"keyword\" id=\"searchText\" placeholder=\"Jordan Lee or jordan.lee@example.com\">\n            </div>\n            <div class=\"col-md-3\">\n                <label class=\"form-label\" for=\"agencyFilter\">Agency</label>\n                <select class=\"form-select\" name=\"agencyid\" id=\"agencyFilter\">\n                    <option value=\"\">All agencies</option>\n                    ";
frame = frame.push();
var t_14 = runtime.contextOrFrameLookup(context, frame, "agencies");
if(t_14) {t_14 = runtime.fromIterator(t_14);
var t_13 = t_14.length;
for(var t_12=0; t_12 < t_14.length; t_12++) {
var t_15 = t_14[t_12];
frame.set("a", t_15);
frame.set("loop.index", t_12 + 1);
frame.set("loop.index0", t_12);
frame.set("loop.revindex", t_13 - t_12);
frame.set("loop.revindex0", t_13 - t_12 - 1);
frame.set("loop.first", t_12 === 0);
frame.set("loop.last", t_12 === t_13 - 1);
frame.set("loop.length", t_13);
output += "\n                        <option value=\"";
output += runtime.suppressValue(runtime.memberLookup((t_15),"agencyid"), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(runtime.memberLookup((t_15),"agencyname"), env.opts.autoescape);
output += "</option>\n                    ";
;
}
}
frame = frame.pop();
output += "\n                </select>\n            </div>\n            <div class=\"col-md-2\">\n                <label class=\"form-label\" for=\"typeFilter\">Member Type</label>\n                <select class=\"form-select\" name=\"membertype\" id=\"typeFilter\">\n                    <option value=\"\">All types</option>\n                    <option value=\"Coordinator\">Coordinator</option>\n                    <option value=\"Officer\">Officer</option>\n                    <option value=\"Partner\">Partner</option>\n                </select>\n            </div>\n            <div class=\"col-md-3\">\n                <label class=\"form-label\" for=\"statusFilter\">Account Status</label>\n                <select class=\"form-select\" name=\"status\" id=\"statusFilter\">\n                    <option value=\"\">All statuses</option>\n                    <option value=\"Active\">Active</option>\n                    <option value=\"Inactive\">Inactive</option>\n                </select>\n            </div>\n            <div class=\"col-12 d-flex gap-2\">\n                <button class=\"btn btn-dark\" type=\"submit\">Search</button>\n                <button class=\"btn btn-outline-secondary\" type=\"reset\">Clear</button>\n            </div>\n        </form>\n    </div>\n</section>\n\n<section class=\"card\">\n    <div class=\"card-header bg-white\">\n        <h2 class=\"h6 mb-0\">Fictional Sample Records</h2>\n    </div>\n    <div id=\"placeholder\">\n        ";
var tasks = [];
tasks.push(
function(callback) {
env.getTemplate("includes/memberTable.html", false, "memberDirectory.html", false, function(t_17,t_16) {
if(t_17) { cb(t_17); return; }
callback(null,t_16);});
});
tasks.push(
function(template, callback){
template.render(context.getVariables(), frame, function(t_19,t_18) {
if(t_19) { cb(t_19); return; }
callback(null,t_18);});
});
tasks.push(
function(result, callback){
output += result;
callback(null);
});
env.waterfall(tasks, function(){
output += "\n    </div>\n</section>\n\n<script>\n    window.addEventListener(\"load\", init);\n    function init(){\n        let targetform = document.forms[0];\n        targetform.addEventListener(\"submit\", loadTable);\n    }\n\n    function loadTable(event){\n        event.preventDefault();\n        let form = document.forms[0];\n        WeeWooApp.fetch('/ajaxmembersearch?keyword=' + encodeURIComponent(form.keyword.value)\n              + '&agencyid=' + form.agencyid.value\n              + '&membertype=' + form.membertype.value\n              + '&status=' + form.status.value)\n            .then(response => response.text())\n            .then(data => {\n                document.getElementById('placeholder').innerHTML = data;\n            })\n            .catch(error => console.error(error));\n    }\n</script>\n";
cb(null, output);
})});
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

(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["messageChart.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("layouts/base.html", true, "messageChart.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
output += t_4;
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("javascripts"))(env, context, frame, runtime, function(t_7,t_6) {
if(t_7) { cb(t_7); return; }
output += t_6;
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("content"))(env, context, frame, runtime, function(t_9,t_8) {
if(t_9) { cb(t_9); return; }
output += t_8;
output += "\n";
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
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\nWeeWoo | Message Analytics\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_javascripts(env, context, frame, runtime, cb) {
var lineno = 6;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n<script src=\"js/charts.js?v=9e6e9d4ed8\"></script>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 10;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n";
var tasks = [];
tasks.push(
function(callback) {
env.getTemplate("includes/messageMenu.html", false, "messageChart.html", false, function(t_11,t_10) {
if(t_11) { cb(t_11); return; }
callback(null,t_10);});
});
tasks.push(
function(template, callback){
template.render(context.getVariables(), frame, function(t_13,t_12) {
if(t_13) { cb(t_13); return; }
callback(null,t_12);});
});
tasks.push(
function(result, callback){
output += result;
callback(null);
});
env.waterfall(tasks, function(){
output += "\n<h1 class=\"h3 mb-3\">Message Analytics</h1>\n\n<form method=\"get\" action=\"";
output += runtime.suppressValue((lineno = 14, colno = 37, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["message_chart"])), env.opts.autoescape);
output += "\" class=\"row g-3 mb-4\">\n    <div class=\"col-md-6\">\n        <label class=\"form-label\" for=\"alertselect\">Alert</label>\n        <select class=\"form-select\" name=\"alertid\" id=\"alertselect\">\n            ";
frame = frame.push();
var t_16 = runtime.contextOrFrameLookup(context, frame, "alerts");
if(t_16) {t_16 = runtime.fromIterator(t_16);
var t_15 = t_16.length;
for(var t_14=0; t_14 < t_16.length; t_14++) {
var t_17 = t_16[t_14];
frame.set("a", t_17);
frame.set("loop.index", t_14 + 1);
frame.set("loop.index0", t_14);
frame.set("loop.revindex", t_15 - t_14);
frame.set("loop.revindex0", t_15 - t_14 - 1);
frame.set("loop.first", t_14 === 0);
frame.set("loop.last", t_14 === t_15 - 1);
frame.set("loop.length", t_15);
output += "\n                <option value=\"";
output += runtime.suppressValue(runtime.memberLookup((t_17),"alertid"), env.opts.autoescape);
output += "\" ";
if(runtime.contextOrFrameLookup(context, frame, "alertid") == env.getFilter("string").call(context, runtime.memberLookup((t_17),"alertid"))) {
output += "selected";
;
}
output += ">";
output += runtime.suppressValue(runtime.memberLookup((t_17),"casenumber"), env.opts.autoescape);
output += " (";
output += runtime.suppressValue(runtime.memberLookup((t_17),"county"), env.opts.autoescape);
output += ")</option>\n            ";
;
}
}
frame = frame.pop();
output += "\n        </select>\n    </div>\n    <div class=\"col-12 mt-3\">\n        <button class=\"btn btn-dark me-2\" type=\"submit\">Show Activity</button>\n    </div>\n</form>\n<p class=\"mb-3\">Daily message volume | Fictional sample data</p>\n\n";
if(runtime.contextOrFrameLookup(context, frame, "rows")) {
output += "\n<div id=\"chart-container\" class=\"mb-3\">FusionCharts XT will load here!</div>\n\n<div class=\"table-responsive\">\n<table class=\"table table-sm\">\n    <thead><tr><th>Date</th><th>Messages</th></tr></thead>\n    <tbody>\n        ";
frame = frame.push();
var t_20 = runtime.contextOrFrameLookup(context, frame, "rows");
if(t_20) {t_20 = runtime.fromIterator(t_20);
var t_19 = t_20.length;
for(var t_18=0; t_18 < t_20.length; t_18++) {
var t_21 = t_20[t_18];
frame.set("row", t_21);
frame.set("loop.index", t_18 + 1);
frame.set("loop.index0", t_18);
frame.set("loop.revindex", t_19 - t_18);
frame.set("loop.revindex0", t_19 - t_18 - 1);
frame.set("loop.first", t_18 === 0);
frame.set("loop.last", t_18 === t_19 - 1);
frame.set("loop.length", t_19);
output += "\n            <tr><td>";
output += runtime.suppressValue(runtime.memberLookup((t_21),"label"), env.opts.autoescape);
output += "</td><td>";
output += runtime.suppressValue(runtime.memberLookup((t_21),"value"), env.opts.autoescape);
output += "</td></tr>\n        ";
;
}
}
frame = frame.pop();
output += "\n    </tbody>\n</table>\n</div>\n\n<script>\n    var importedData = JSON.parse(";
output += runtime.suppressValue(env.getFilter("safe").call(context, env.getFilter("tojson").call(context, runtime.contextOrFrameLookup(context, frame, "chartData"))), env.opts.autoescape);
output += ");\n\n    const chartConfig = {\n        type: 'line',\n        renderAt: 'chart-container',\n        width: '100%',\n        height: '300',\n        dataFormat: 'json',\n        dataSource: {\n            chart: {\n                caption: \"Daily Message Count\",\n                xAxisName: \"Date\",\n                yAxisName: \"Messages\",\n                paletteColors: \"#dc3545,#ec5a24,#fd7e14\",\n                theme: \"fusion\"\n            },\n            data: importedData\n        }\n    };\n\n    FusionCharts.ready(function () {\n        new FusionCharts(chartConfig).render();\n    });\n</script>\n";
;
}
else {
output += "\n<p>The selected alert has no messages, so no chart data is available.</p>\n";
;
}
output += "\n";
cb(null, output);
});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_title: b_title,
b_javascripts: b_javascripts,
b_content: b_content,
root: root
};

})();
})();

(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["messageSearch.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("layouts/base.html", true, "messageSearch.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
output += t_4;
output += "\n\n";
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
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\nWeeWoo | Message Search\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 6;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n";
var tasks = [];
tasks.push(
function(callback) {
env.getTemplate("includes/messageMenu.html", false, "messageSearch.html", false, function(t_9,t_8) {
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
output += "\n<h1 class=\"h3 mb-3\">Message Search</h1>\n<p class=\"mb-3\">Signed in: ";
output += runtime.suppressValue((lineno = 9, colno = 41, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "session")),"get"), "session[\"get\"]", context, ["fullname"])), env.opts.autoescape);
output += " | ";
if((lineno = 9, colno = 76, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "session")),"get"), "session[\"get\"]", context, ["membertype"])) == "Officer") {
output += "Searches only your assigned groups";
;
}
else {
output += "Coordinator view";
;
}
output += "</p>\n\n<form method=\"get\" action=\"";
output += runtime.suppressValue((lineno = 11, colno = 37, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["message_search"])), env.opts.autoescape);
output += "\" class=\"row g-3 mb-4\">\n    <div class=\"col-md-6\">\n        <label class=\"form-label\" for=\"keywordinput\">Keyword</label>\n        <input class=\"form-control\" type=\"text\" name=\"keyword\" value=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "keyword") || "", env.opts.autoescape);
output += "\" id=\"keywordinput\">\n    </div>\n    <div class=\"col-md-6\">\n        <label class=\"form-label\" for=\"groupselect\">";
if((lineno = 17, colno = 69, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "session")),"get"), "session[\"get\"]", context, ["membertype"])) == "Officer") {
output += "Assigned group";
;
}
else {
output += "Group";
;
}
output += "</label>\n        <select class=\"form-select\" name=\"groupid\" id=\"groupselect\">\n            <option value=\"\">All groups</option>\n            ";
frame = frame.push();
var t_14 = runtime.contextOrFrameLookup(context, frame, "groups");
if(t_14) {t_14 = runtime.fromIterator(t_14);
var t_13 = t_14.length;
for(var t_12=0; t_12 < t_14.length; t_12++) {
var t_15 = t_14[t_12];
frame.set("g", t_15);
frame.set("loop.index", t_12 + 1);
frame.set("loop.index0", t_12);
frame.set("loop.revindex", t_13 - t_12);
frame.set("loop.revindex0", t_13 - t_12 - 1);
frame.set("loop.first", t_12 === 0);
frame.set("loop.last", t_12 === t_13 - 1);
frame.set("loop.length", t_13);
output += "\n                <option value=\"";
output += runtime.suppressValue(runtime.memberLookup((t_15),"groupid"), env.opts.autoescape);
output += "\" ";
if(runtime.contextOrFrameLookup(context, frame, "groupid") == env.getFilter("string").call(context, runtime.memberLookup((t_15),"groupid"))) {
output += "selected";
;
}
output += ">";
output += runtime.suppressValue(runtime.memberLookup((t_15),"groupname"), env.opts.autoescape);
output += "</option>\n            ";
;
}
}
frame = frame.pop();
output += "\n        </select>\n    </div>\n    <div class=\"col-md-6\">\n        <label class=\"form-label\" for=\"startinput\">Start date</label>\n        <input class=\"form-control\" type=\"date\" name=\"startdate\" value=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "startdate"), env.opts.autoescape);
output += "\" id=\"startinput\">\n    </div>\n    <div class=\"col-md-6\">\n        <label class=\"form-label\" for=\"endinput\">End date</label>\n        <input class=\"form-control\" type=\"date\" name=\"enddate\" value=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "enddate"), env.opts.autoescape);
output += "\" id=\"endinput\">\n    </div>\n    <div class=\"col-12 mt-3\">\n        <button class=\"btn btn-dark me-2\" type=\"submit\">Search</button>\n        <a class=\"btn btn-outline-dark me-2\" role=\"button\" href=\"";
output += runtime.suppressValue((lineno = 35, colno = 75, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["message_search"])), env.opts.autoescape);
output += "\">Clear</a>\n    </div>\n</form>\n\n";
if(runtime.contextOrFrameLookup(context, frame, "searched")) {
output += "\n<div class=\"table-responsive\">\n    <table class=\"table table-sm\">\n        <thead>\n            <tr><th>Message</th><th>Sender</th><th>Group / time</th><th>Actions</th></tr>\n        </thead>\n        <tbody>\n            ";
frame = frame.push();
var t_18 = runtime.contextOrFrameLookup(context, frame, "results");
if(t_18) {t_18 = runtime.fromIterator(t_18);
var t_17 = t_18.length;
for(var t_16=0; t_16 < t_18.length; t_16++) {
var t_19 = t_18[t_16];
frame.set("msg", t_19);
frame.set("loop.index", t_16 + 1);
frame.set("loop.index0", t_16);
frame.set("loop.revindex", t_17 - t_16);
frame.set("loop.revindex0", t_17 - t_16 - 1);
frame.set("loop.first", t_16 === 0);
frame.set("loop.last", t_16 === t_17 - 1);
frame.set("loop.length", t_17);
output += "\n                <tr>\n                    <td>";
output += runtime.suppressValue(runtime.memberLookup((t_19),"body"), env.opts.autoescape);
if(runtime.memberLookup((t_19),"editedat")) {
output += " <span class=\"text-muted\">(Edited)</span>";
;
}
output += "</td>\n                    <td>";
output += runtime.suppressValue(runtime.memberLookup((t_19),"sendername"), env.opts.autoescape);
output += "</td>\n                    <td>";
output += runtime.suppressValue(runtime.memberLookup((t_19),"groupname"), env.opts.autoescape);
output += " / ";
output += runtime.suppressValue(runtime.memberLookup((t_19),"sentat"), env.opts.autoescape);
output += "</td>\n                    <td>\n                        <a class=\"me-3\" href=\"";
output += runtime.suppressValue((lineno = 52, colno = 56, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["conversation",runtime.makeKeywordArgs({"groupid": runtime.memberLookup((t_19),"groupid")})])), env.opts.autoescape);
output += "\">Open</a>\n                        ";
if(runtime.memberLookup((t_19),"senderid") == (lineno = 53, colno = 57, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "session")),"get"), "session[\"get\"]", context, ["memberid"])) && runtime.memberLookup((t_19),"groupstatus") == "Active") {
output += "\n                        <a class=\"me-3\" href=\"";
output += runtime.suppressValue((lineno = 54, colno = 56, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["edit_message",runtime.makeKeywordArgs({"messageid": runtime.memberLookup((t_19),"messageid")})])), env.opts.autoescape);
output += "\">Edit</a>\n                        <button class=\"btn btn-dark me-2\" type=\"button\" data-bs-toggle=\"modal\" data-bs-target=\"#deleteMessage";
output += runtime.suppressValue(runtime.memberLookup((t_19),"messageid"), env.opts.autoescape);
output += "\">Delete</button>\n                        ";
var tasks = [];
tasks.push(
function(callback) {
env.getTemplate("includes/deleteMessageModal.html", false, "messageSearch.html", false, function(t_21,t_20) {
if(t_21) { cb(t_21); return; }
callback(null,t_20);});
});
tasks.push(
function(template, callback){
template.render(context.getVariables(), frame, function(t_23,t_22) {
if(t_23) { cb(t_23); return; }
callback(null,t_22);});
});
tasks.push(
function(result, callback){
output += result;
callback(null);
});
env.waterfall(tasks, function(){
output += "\n                        ";
});
}
output += "\n                    </td>\n                </tr>\n            ";
;
}
}
if (!t_17) {
output += "\n                <tr><td colspan=\"4\">No messages found.</td></tr>\n            ";
}
frame = frame.pop();
output += "\n        </tbody>\n    </table>\n</div>\n<p class=\"mb-3\">Deleted messages are excluded from search. In the conversation, removed content appears as \"Message removed.\"</p>\n";
;
}
else {
output += "\n<p class=\"mb-3\">Enter a keyword, or press Search to list every message you can see.</p>\n";
;
}
output += "\n";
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

(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["newBulletin.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("layouts/base.html", true, "newBulletin.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
output += t_4;
output += "\n\n";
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
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\nWeeWoo | New Bulletin\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 6;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n";
var tasks = [];
tasks.push(
function(callback) {
env.getTemplate("includes/bulletinMenu.html", false, "newBulletin.html", false, function(t_9,t_8) {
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
output += "\n<h1 class=\"h3 mb-3\">New Bulletin</h1>\n<p class=\"mb-3\">Coordinator view</p>\n\n<form method=\"post\" action=\"";
output += runtime.suppressValue((lineno = 11, colno = 38, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["new_bulletin_submit"])), env.opts.autoescape);
output += "\" class=\"row g-3 mb-4\">\n    ";
var tasks = [];
tasks.push(
function(callback) {
env.getTemplate("includes/bulletinForm.html", false, "newBulletin.html", false, function(t_13,t_12) {
if(t_13) { cb(t_13); return; }
callback(null,t_12);});
});
tasks.push(
function(template, callback){
template.render(context.getVariables(), frame, function(t_15,t_14) {
if(t_15) { cb(t_15); return; }
callback(null,t_14);});
});
tasks.push(
function(result, callback){
output += result;
callback(null);
});
env.waterfall(tasks, function(){
output += "\n    <div class=\"col-12 mt-3\">\n        <button class=\"btn btn-dark me-2\" type=\"submit\">Post Bulletin</button>\n        <a class=\"btn btn-outline-dark me-2\" role=\"button\" href=\"";
output += runtime.suppressValue((lineno = 15, colno = 75, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["bulletin_board"])), env.opts.autoescape);
output += "\">Cancel</a>\n    </div>\n</form>\n<p class=\"mb-3\">Assigned officers acknowledge Internal bulletins. Verified partners can view Community bulletins; no acknowledgment is required.</p>\n";
cb(null, output);
})});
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

(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["newGroup.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("layouts/base.html", true, "newGroup.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
output += t_4;
output += "\n\n";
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
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\nWeeWoo | New Response Group\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 6;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n";
var tasks = [];
tasks.push(
function(callback) {
env.getTemplate("includes/groupMenu.html", false, "newGroup.html", false, function(t_9,t_8) {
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
output += "\n<h1 class=\"h3 mb-3\">New Response Group</h1>\n<p class=\"mb-3\">Coordinator view</p>\n\n<form method=\"post\" action=\"";
output += runtime.suppressValue((lineno = 11, colno = 38, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["new_group_submit"])), env.opts.autoescape);
output += "\" class=\"row g-3 mb-4\">\n    <div class=\"col-md-6\">\n        <label class=\"form-label\" for=\"alertselect\">Existing alert</label>\n        <select class=\"form-select\" name=\"alertid\" id=\"alertselect\">\n            <option value=\"\">Choose an alert</option>\n            <option value=\"new\" ";
if(runtime.contextOrFrameLookup(context, frame, "alertid") == "new") {
output += "selected";
;
}
output += ">Create a new alert</option>\n            ";
frame = frame.push();
var t_14 = runtime.contextOrFrameLookup(context, frame, "alerts");
if(t_14) {t_14 = runtime.fromIterator(t_14);
var t_13 = t_14.length;
for(var t_12=0; t_12 < t_14.length; t_12++) {
var t_15 = t_14[t_12];
frame.set("a", t_15);
frame.set("loop.index", t_12 + 1);
frame.set("loop.index0", t_12);
frame.set("loop.revindex", t_13 - t_12);
frame.set("loop.revindex0", t_13 - t_12 - 1);
frame.set("loop.first", t_12 === 0);
frame.set("loop.last", t_12 === t_13 - 1);
frame.set("loop.length", t_13);
output += "\n                <option value=\"";
output += runtime.suppressValue(runtime.memberLookup((t_15),"alertid"), env.opts.autoescape);
output += "\" ";
if(runtime.contextOrFrameLookup(context, frame, "alertid") == env.getFilter("string").call(context, runtime.memberLookup((t_15),"alertid"))) {
output += "selected";
;
}
output += ">";
output += runtime.suppressValue(runtime.memberLookup((t_15),"casenumber"), env.opts.autoescape);
output += " (";
output += runtime.suppressValue(runtime.memberLookup((t_15),"county"), env.opts.autoescape);
output += ", ";
output += runtime.suppressValue(runtime.memberLookup((t_15),"alertstatus"), env.opts.autoescape);
output += ")</option>\n            ";
;
}
}
frame = frame.pop();
output += "\n        </select>\n    </div>\n    <div class=\"col-md-6\">\n        <label class=\"form-label\" for=\"casenumberinput\">New alert case number</label>\n        <input class=\"form-control\" type=\"text\" name=\"casenumber\" value=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "casenumber"), env.opts.autoescape);
output += "\" id=\"casenumberinput\" placeholder=\"DEMO-2026-006\">\n    </div>\n    <div class=\"col-md-6\">\n        <label class=\"form-label\" for=\"countyselect\">New alert county</label>\n        <select class=\"form-select\" name=\"county\" id=\"countyselect\">\n            <option value=\"\">Choose a county</option>\n            <option value=\"North\" ";
if(runtime.contextOrFrameLookup(context, frame, "county") == "North") {
output += "selected";
;
}
output += ">North</option>\n            <option value=\"River\" ";
if(runtime.contextOrFrameLookup(context, frame, "county") == "River") {
output += "selected";
;
}
output += ">River</option>\n            <option value=\"Lake\" ";
if(runtime.contextOrFrameLookup(context, frame, "county") == "Lake") {
output += "selected";
;
}
output += ">Lake</option>\n        </select>\n    </div>\n    <div class=\"col-md-6\">\n        <label class=\"form-label\" for=\"startedatinput\">New alert start time</label>\n        <input class=\"form-control\" type=\"datetime-local\" name=\"startedat\" value=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "startedat"), env.opts.autoescape);
output += "\" id=\"startedatinput\">\n    </div>\n    <div class=\"col-12\">\n        <label class=\"form-label\" for=\"groupnameinput\">Group name</label>\n        <input class=\"form-control\" type=\"text\" name=\"groupname\" value=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "groupname"), env.opts.autoescape);
output += "\" id=\"groupnameinput\">\n    </div>\n    <div class=\"col-12\">\n        <label class=\"form-label\" for=\"descriptioninput\">Description</label>\n        <textarea class=\"form-control\" name=\"description\" id=\"descriptioninput\" rows=\"4\">";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "description"), env.opts.autoescape);
output += "</textarea>\n    </div>\n    <div class=\"col-12 mt-3\">\n        <button class=\"btn btn-dark me-2\" type=\"submit\">Create Group</button>\n        <a class=\"btn btn-outline-dark me-2\" role=\"button\" href=\"";
output += runtime.suppressValue((lineno = 49, colno = 75, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["group_search"])), env.opts.autoescape);
output += "\">Cancel</a>\n    </div>\n</form>\n<p class=\"mb-3\">Complete new-alert fields only when creating an alert. A new group begins Active.</p>\n";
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

(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["page-403.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("layouts/base.html", true, "page-403.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
output += t_4;
output += "\n\n";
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
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\nWeeWoo | Not Allowed\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 6;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n<h1 class=\"h3 mb-3\">Not Allowed</h1>\n<p class=\"mb-3\">Error 403 | Your account does not have access to this page.</p>\n<a class=\"btn btn-dark me-2\" role=\"button\" href=\"";
output += runtime.suppressValue((lineno = 9, colno = 59, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["index"])), env.opts.autoescape);
output += "\">Back to Home</a>\n";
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
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
output += t_4;
output += "\n\n";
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
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\nWeeWoo | Not Found\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 6;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n<h1 class=\"h3 mb-3\">Not Found</h1>\n<p class=\"mb-3\">Error 404 | That page or record does not exist.</p>\n<a class=\"btn btn-dark me-2\" role=\"button\" href=\"";
output += runtime.suppressValue((lineno = 9, colno = 59, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["index"])), env.opts.autoescape);
output += "\">Back to Home</a>\n";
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

(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["page-500.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("layouts/base.html", true, "page-500.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
output += "\n\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
output += t_4;
output += "\n\n";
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
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\nWeeWoo | Server Error\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 6;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "\n<h1 class=\"h3 mb-3\">Server Error</h1>\n<p class=\"mb-3\">Error 500 | Something went wrong. Check that the amberalert database is running.</p>\n<a class=\"btn btn-dark me-2\" role=\"button\" href=\"";
output += runtime.suppressValue((lineno = 9, colno = 59, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["index"])), env.opts.autoescape);
output += "\">Back to Home</a>\n";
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

(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["includes/bulletinForm.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
output += "<div class=\"col-md-6\">\n    <label class=\"form-label\" for=\"alertselect\">Alert</label>\n    <select name=\"alertid\" class=\"form-select\" id=\"alertselect\">\n        <option value=\"\">Choose an alert</option>\n        ";
frame = frame.push();
var t_3 = runtime.contextOrFrameLookup(context, frame, "alerts");
if(t_3) {t_3 = runtime.fromIterator(t_3);
var t_2 = t_3.length;
for(var t_1=0; t_1 < t_3.length; t_1++) {
var t_4 = t_3[t_1];
frame.set("a", t_4);
frame.set("loop.index", t_1 + 1);
frame.set("loop.index0", t_1);
frame.set("loop.revindex", t_2 - t_1);
frame.set("loop.revindex0", t_2 - t_1 - 1);
frame.set("loop.first", t_1 === 0);
frame.set("loop.last", t_1 === t_2 - 1);
frame.set("loop.length", t_2);
output += "\n            <option value=\"";
output += runtime.suppressValue(runtime.memberLookup((t_4),"alertid"), env.opts.autoescape);
output += "\" ";
if(runtime.contextOrFrameLookup(context, frame, "alertid") == env.getFilter("string").call(context, runtime.memberLookup((t_4),"alertid"))) {
output += "selected";
;
}
output += ">";
output += runtime.suppressValue(runtime.memberLookup((t_4),"casenumber"), env.opts.autoescape);
output += " (";
output += runtime.suppressValue(runtime.memberLookup((t_4),"county"), env.opts.autoescape);
output += ")</option>\n        ";
;
}
}
frame = frame.pop();
output += "\n    </select>\n</div>\n<div class=\"col-md-6\">\n    <label class=\"form-label\" for=\"titleinput\">Title</label>\n    <input type=\"text\" name=\"title\" value=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "title"), env.opts.autoescape);
output += "\" class=\"form-control\" id=\"titleinput\">\n</div>\n<div class=\"col-md-6\">\n    <label class=\"form-label\" for=\"priorityselect\">Priority</label>\n    <select name=\"priority\" class=\"form-select\" id=\"priorityselect\">\n        <option value=\"Normal\" ";
if(runtime.contextOrFrameLookup(context, frame, "priority") == "Normal") {
output += "selected";
;
}
output += ">Normal</option>\n        <option value=\"Urgent\" ";
if(runtime.contextOrFrameLookup(context, frame, "priority") == "Urgent") {
output += "selected";
;
}
output += ">Urgent</option>\n    </select>\n</div>\n<div class=\"col-md-6\">\n    <label class=\"form-label\" for=\"audienceselect\">Audience</label>\n    <select name=\"audience\" class=\"form-select\" id=\"audienceselect\">\n        <option value=\"Internal\" ";
if(runtime.contextOrFrameLookup(context, frame, "audience") == "Internal") {
output += "selected";
;
}
output += ">Internal</option>\n        <option value=\"Community\" ";
if(runtime.contextOrFrameLookup(context, frame, "audience") == "Community") {
output += "selected";
;
}
output += ">Community</option>\n    </select>\n</div>\n<div class=\"col-12\">\n    <label class=\"form-label\" for=\"detailsinput\">Bulletin text</label>\n    <textarea name=\"details\" class=\"form-control\" id=\"detailsinput\" rows=\"4\">";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "details"), env.opts.autoescape);
output += "</textarea>\n</div>\n";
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

(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["includes/bulletinMenu.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
output += "<div class=\"submenu border rounded bg-light p-2 mb-3\">\n    ";
if((lineno = 1, colno = 21, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "session")),"get"), "session[\"get\"]", context, ["membertype"])) == "Coordinator") {
output += "<a class=\"me-3\" href=\"";
output += runtime.suppressValue((lineno = 1, colno = 87, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["new_bulletin"])), env.opts.autoescape);
output += "\">New Bulletin</a>";
;
}
output += "\n    <a class=\"me-3\" href=\"";
output += runtime.suppressValue((lineno = 2, colno = 36, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["bulletin_board"])), env.opts.autoescape);
output += "\">Bulletin Board</a>\n    ";
if((lineno = 3, colno = 21, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "session")),"get"), "session[\"get\"]", context, ["membertype"])) == "Coordinator") {
output += "<a class=\"me-3\" href=\"";
output += runtime.suppressValue((lineno = 3, colno = 87, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["edit_bulletin"])), env.opts.autoescape);
output += "\">Edit Bulletin</a>\n    <a class=\"me-3\" href=\"";
output += runtime.suppressValue((lineno = 4, colno = 36, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["ack_chart"])), env.opts.autoescape);
output += "\">Acknowledgment Analytics</a>";
;
}
output += "\n</div>\n";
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

(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["includes/deleteMessageModal.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
output += "<div class=\"modal fade\" role=\"dialog\" tabindex=\"-1\" id=\"deleteMessage";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "msg")),"messageid"), env.opts.autoescape);
output += "\">\n    <div class=\"modal-dialog modal-dialog-centered\" role=\"document\">\n        <div class=\"modal-content\">\n            <div class=\"modal-header\">\n                <h2 class=\"h5 modal-title\">Delete your message</h2>\n                <button class=\"btn-close\" type=\"button\" aria-label=\"Close\" data-bs-dismiss=\"modal\"></button>\n            </div>\n            <div class=\"modal-body\">\n                <p class=\"mb-3\">Remove this message from the conversation? Its text will no longer be displayed.</p>\n            </div>\n            <div class=\"modal-footer\">\n                <button class=\"btn btn-outline-secondary\" type=\"button\" data-bs-dismiss=\"modal\">Cancel</button>\n                <form method=\"post\" action=\"";
output += runtime.suppressValue((lineno = 12, colno = 54, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["delete_message"])), env.opts.autoescape);
output += "\">\n                    <input type=\"hidden\" name=\"messageid\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "msg")),"messageid"), env.opts.autoescape);
output += "\">\n                    <button class=\"btn btn-dark\" type=\"submit\">Confirm</button>\n                </form>\n            </div>\n        </div>\n    </div>\n</div>\n";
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

(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["includes/groupMenu.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
output += "<div class=\"submenu border rounded bg-light p-2 mb-3\">\n    ";
if((lineno = 1, colno = 21, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "session")),"get"), "session[\"get\"]", context, ["membertype"])) == "Coordinator") {
output += "<a class=\"me-3\" href=\"";
output += runtime.suppressValue((lineno = 1, colno = 87, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["new_group"])), env.opts.autoescape);
output += "\">New Response Group</a>";
;
}
output += "\n    <a class=\"me-3\" href=\"";
output += runtime.suppressValue((lineno = 2, colno = 36, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["group_search"])), env.opts.autoescape);
output += "\">Group Search</a>\n    <a class=\"me-3\" href=\"";
output += runtime.suppressValue((lineno = 3, colno = 36, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["group_details"])), env.opts.autoescape);
output += "\">Group Details";
if((lineno = 3, colno = 88, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "session")),"get"), "session[\"get\"]", context, ["membertype"])) == "Coordinator") {
output += " and Edit";
;
}
output += "</a>\n    ";
if((lineno = 4, colno = 21, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "session")),"get"), "session[\"get\"]", context, ["membertype"])) == "Coordinator") {
output += "<a class=\"me-3\" href=\"";
output += runtime.suppressValue((lineno = 4, colno = 87, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["group_chart"])), env.opts.autoescape);
output += "\">Group Analytics</a>";
;
}
output += "\n</div>\n";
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

(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["includes/groupTable.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
output += "<div class=\"table-responsive\">\n    <table class=\"table table-sm\">\n        <thead>\n            <tr>\n                <th>Group</th>\n                <th>Alert</th>\n                <th>County</th>\n                <th>Status</th>\n                <th>Actions</th>\n            </tr>\n        </thead>\n        <tbody>\n            ";
frame = frame.push();
var t_3 = runtime.contextOrFrameLookup(context, frame, "groups");
if(t_3) {t_3 = runtime.fromIterator(t_3);
var t_2 = t_3.length;
for(var t_1=0; t_1 < t_3.length; t_1++) {
var t_4 = t_3[t_1];
frame.set("g", t_4);
frame.set("loop.index", t_1 + 1);
frame.set("loop.index0", t_1);
frame.set("loop.revindex", t_2 - t_1);
frame.set("loop.revindex0", t_2 - t_1 - 1);
frame.set("loop.first", t_1 === 0);
frame.set("loop.last", t_1 === t_2 - 1);
frame.set("loop.length", t_2);
output += "\n                <tr>\n                    <td>";
output += runtime.suppressValue(runtime.memberLookup((t_4),"groupname"), env.opts.autoescape);
output += "</td>\n                    <td>";
output += runtime.suppressValue(runtime.memberLookup((t_4),"casenumber"), env.opts.autoescape);
output += "</td>\n                    <td>";
output += runtime.suppressValue(runtime.memberLookup((t_4),"county"), env.opts.autoescape);
output += "</td>\n                    <td>";
output += runtime.suppressValue(runtime.memberLookup((t_4),"groupstatus"), env.opts.autoescape);
output += "</td>\n                    <td>\n                        <a class=\"me-3\" href=\"";
output += runtime.suppressValue((lineno = 19, colno = 56, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["group_details",runtime.makeKeywordArgs({"groupid": runtime.memberLookup((t_4),"groupid")})])), env.opts.autoescape);
output += "\">";
if(runtime.memberLookup((t_4),"groupstatus") == "Active" && (lineno = 19, colno = 144, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "session")),"get"), "session[\"get\"]", context, ["membertype"])) == "Coordinator") {
output += "Open / Edit";
;
}
else {
output += "View";
;
}
output += "</a>\n                        <a class=\"me-3\" href=\"";
output += runtime.suppressValue((lineno = 20, colno = 56, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["conversation",runtime.makeKeywordArgs({"groupid": runtime.memberLookup((t_4),"groupid")})])), env.opts.autoescape);
output += "\">Conversation</a>\n                        ";
if(runtime.memberLookup((t_4),"groupstatus") == "Active" && (lineno = 21, colno = 71, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "session")),"get"), "session[\"get\"]", context, ["membertype"])) == "Coordinator") {
output += "\n                        <button class=\"btn btn-dark me-2\" type=\"button\" data-bs-toggle=\"modal\" data-bs-target=\"#archiveGroup";
output += runtime.suppressValue(runtime.memberLookup((t_4),"groupid"), env.opts.autoescape);
output += "\">Archive</button>\n                        <div class=\"modal fade\" role=\"dialog\" tabindex=\"-1\" id=\"archiveGroup";
output += runtime.suppressValue(runtime.memberLookup((t_4),"groupid"), env.opts.autoescape);
output += "\">\n                            <div class=\"modal-dialog modal-dialog-centered\" role=\"document\">\n                                <div class=\"modal-content\">\n                                    <div class=\"modal-header\">\n                                        <h2 class=\"h5 modal-title\">Archive response group</h2>\n                                        <button class=\"btn-close\" type=\"button\" aria-label=\"Close\" data-bs-dismiss=\"modal\"></button>\n                                    </div>\n                                    <div class=\"modal-body\">\n                                        <p class=\"mb-3\">Archive ";
output += runtime.suppressValue(runtime.memberLookup((t_4),"groupname"), env.opts.autoescape);
output += " (";
output += runtime.suppressValue(runtime.memberLookup((t_4),"casenumber"), env.opts.autoescape);
output += ")? Existing messages remain available as read-only history. New messages will be disabled.</p>\n                                    </div>\n                                    <div class=\"modal-footer\">\n                                        <button class=\"btn btn-outline-secondary\" type=\"button\" data-bs-dismiss=\"modal\">Cancel</button>\n                                        <form method=\"post\" action=\"";
output += runtime.suppressValue((lineno = 35, colno = 78, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["archive_group"])), env.opts.autoescape);
output += "\">\n                                            <input type=\"hidden\" name=\"groupid\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((t_4),"groupid"), env.opts.autoescape);
output += "\">\n                                            <button class=\"btn btn-dark\" type=\"submit\">Confirm</button>\n                                        </form>\n                                    </div>\n                                </div>\n                            </div>\n                        </div>\n                        ";
;
}
output += "\n                    </td>\n                </tr>\n            ";
;
}
}
if (!t_2) {
output += "\n                <tr><td colspan=\"5\">No groups found.</td></tr>\n            ";
}
frame = frame.pop();
output += "\n        </tbody>\n    </table>\n</div>\n";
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

(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["includes/memberMenu.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
output += "<div class=\"submenu border rounded bg-light p-2 mb-3\">\n    <a class=\"me-3\" href=\"";
output += runtime.suppressValue((lineno = 1, colno = 36, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["add_member"])), env.opts.autoescape);
output += "\">Add Member</a>\n    <a class=\"me-3\" href=\"";
output += runtime.suppressValue((lineno = 2, colno = 36, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["member_directory"])), env.opts.autoescape);
output += "\">Member Directory</a>\n    <a class=\"me-3\" href=\"";
output += runtime.suppressValue((lineno = 3, colno = 36, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["edit_member"])), env.opts.autoescape);
output += "\">Edit Member</a>\n    <a class=\"me-3\" href=\"";
output += runtime.suppressValue((lineno = 4, colno = 36, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["member_chart"])), env.opts.autoescape);
output += "\">Member Analytics</a>\n</div>\n";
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

(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["includes/memberTable.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
output += "<div class=\"table-responsive\">\n    <table class=\"table table-sm mb-0\">\n        <thead>\n            <tr>\n                <th>Name</th>\n                <th>Email</th>\n                <th>Agency</th>\n                <th>Type</th>\n                <th>Verification</th>\n                <th>Account</th>\n                <th class=\"text-end\">Actions</th>\n            </tr>\n        </thead>\n        <tbody>\n            ";
frame = frame.push();
var t_3 = runtime.contextOrFrameLookup(context, frame, "members");
if(t_3) {t_3 = runtime.fromIterator(t_3);
var t_2 = t_3.length;
for(var t_1=0; t_1 < t_3.length; t_1++) {
var t_4 = t_3[t_1];
frame.set("m", t_4);
frame.set("loop.index", t_1 + 1);
frame.set("loop.index0", t_1);
frame.set("loop.revindex", t_2 - t_1);
frame.set("loop.revindex0", t_2 - t_1 - 1);
frame.set("loop.first", t_1 === 0);
frame.set("loop.last", t_1 === t_2 - 1);
frame.set("loop.length", t_2);
output += "\n                <tr";
if(runtime.memberLookup((t_4),"membertype") == "Partner" && !runtime.memberLookup((t_4),"verified") && runtime.memberLookup((t_4),"accountstatus") == "Active") {
output += " class=\"ww-highlight\"";
;
}
output += ">\n                    <td>";
output += runtime.suppressValue(runtime.memberLookup((t_4),"fullname"), env.opts.autoescape);
output += "</td>\n                    <td>";
output += runtime.suppressValue(runtime.memberLookup((t_4),"email"), env.opts.autoescape);
output += "</td>\n                    <td>";
output += runtime.suppressValue(runtime.memberLookup((t_4),"agencyname") || "-", env.opts.autoescape);
output += "</td>\n                    <td>";
output += runtime.suppressValue(runtime.memberLookup((t_4),"membertype"), env.opts.autoescape);
output += "</td>\n                    <td>";
if(runtime.memberLookup((t_4),"verified")) {
output += "<span class=\"badge text-bg-success\">Verified</span>";
;
}
else {
output += "<span class=\"badge badge-ww\">Unverified</span>";
;
}
output += "</td>\n                    <td>";
if(runtime.memberLookup((t_4),"accountstatus") == "Active") {
output += "<span class=\"badge text-bg-success\">Active</span>";
;
}
else {
output += "<span class=\"badge text-bg-secondary\">Inactive</span>";
;
}
output += "</td>\n                    <td class=\"text-end\">\n                        <a class=\"btn btn-link btn-sm\" role=\"button\" href=\"";
output += runtime.suppressValue((lineno = 23, colno = 85, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["edit_member",runtime.makeKeywordArgs({"memberid": runtime.memberLookup((t_4),"memberid")})])), env.opts.autoescape);
output += "\">Edit</a>\n                        ";
if(runtime.memberLookup((t_4),"membertype") == "Partner" && !runtime.memberLookup((t_4),"verified")) {
output += "\n                        <form method=\"post\" action=\"";
output += runtime.suppressValue((lineno = 25, colno = 62, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["verify_partner"])), env.opts.autoescape);
output += "\" class=\"d-inline\">\n                            <input type=\"hidden\" name=\"memberid\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((t_4),"memberid"), env.opts.autoescape);
output += "\">\n                            <button class=\"btn btn-outline-dark btn-sm\" type=\"submit\">Verify</button>\n                        </form>\n                        ";
;
}
output += "\n                        ";
if(runtime.memberLookup((t_4),"accountstatus") == "Active" && runtime.memberLookup((t_4),"memberid") != (lineno = 30, colno = 87, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "session")),"get"), "session[\"get\"]", context, ["memberid"]))) {
output += "\n                        <button class=\"btn btn-outline-danger btn-sm\" type=\"button\" data-bs-toggle=\"modal\" data-bs-target=\"#deactivateModal";
output += runtime.suppressValue(runtime.memberLookup((t_4),"memberid"), env.opts.autoescape);
output += "\">Deactivate</button>\n                        <div class=\"modal fade text-start\" role=\"dialog\" tabindex=\"-1\" id=\"deactivateModal";
output += runtime.suppressValue(runtime.memberLookup((t_4),"memberid"), env.opts.autoescape);
output += "\">\n                            <div class=\"modal-dialog modal-dialog-centered\" role=\"document\">\n                                <div class=\"modal-content\">\n                                    <div class=\"modal-header\">\n                                        <h2 class=\"h5 modal-title\">Confirm Deactivation</h2>\n                                        <button class=\"btn-close\" type=\"button\" aria-label=\"Close\" data-bs-dismiss=\"modal\"></button>\n                                    </div>\n                                    <div class=\"modal-body\">\n                                        <p class=\"mb-0\">Deactivate ";
output += runtime.suppressValue(runtime.memberLookup((t_4),"fullname"), env.opts.autoescape);
output += "? The member will keep historical records but cannot sign in while inactive.</p>\n                                    </div>\n                                    <div class=\"modal-footer\">\n                                        <button class=\"btn btn-outline-secondary\" type=\"button\" data-bs-dismiss=\"modal\">Cancel</button>\n                                        <form method=\"post\" action=\"";
output += runtime.suppressValue((lineno = 44, colno = 78, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["deactivate_member"])), env.opts.autoescape);
output += "\">\n                                            <input type=\"hidden\" name=\"memberid\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((t_4),"memberid"), env.opts.autoescape);
output += "\">\n                                            <button class=\"btn btn-dark\" type=\"submit\">Confirm</button>\n                                        </form>\n                                    </div>\n                                </div>\n                            </div>\n                        </div>\n                        ";
;
}
output += "\n                    </td>\n                </tr>\n            ";
;
}
}
if (!t_2) {
output += "\n                <tr><td colspan=\"7\">No members found.</td></tr>\n            ";
}
frame = frame.pop();
output += "\n        </tbody>\n    </table>\n</div>\n";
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

(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["includes/messageList.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
frame = frame.push();
var t_3 = runtime.contextOrFrameLookup(context, frame, "messages");
if(t_3) {t_3 = runtime.fromIterator(t_3);
var t_2 = t_3.length;
for(var t_1=0; t_1 < t_3.length; t_1++) {
var t_4 = t_3[t_1];
frame.set("msg", t_4);
frame.set("loop.index", t_1 + 1);
frame.set("loop.index0", t_1);
frame.set("loop.revindex", t_2 - t_1);
frame.set("loop.revindex0", t_2 - t_1 - 1);
frame.set("loop.first", t_1 === 0);
frame.set("loop.last", t_1 === t_2 - 1);
frame.set("loop.length", t_2);
output += "\n    <div class=\"d-flex mb-2 ";
if(runtime.memberLookup((t_4),"senderid") == (lineno = 1, colno = 61, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "session")),"get"), "session[\"get\"]", context, ["memberid"]))) {
output += "justify-content-end";
;
}
output += "\">\n        <div class=\"bubble rounded-3 p-2 px-3 ";
if(runtime.memberLookup((t_4),"senderid") == (lineno = 2, colno = 79, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "session")),"get"), "session[\"get\"]", context, ["memberid"]))) {
output += "bubble-mine";
;
}
else {
output += "bubble-other";
;
}
output += "\">\n            <p class=\"small text-muted mb-1\">\n                <span class=\"fw-semibold text-dark\">";
output += runtime.suppressValue(runtime.memberLookup((t_4),"sendername"), env.opts.autoescape);
output += "</span>";
if(runtime.memberLookup((t_4),"sendertype") == "Coordinator") {
output += " <span class=\"badge text-bg-dark\">Coordinator</span>";
;
}
output += "\n                | ";
output += runtime.suppressValue(runtime.memberLookup((t_4),"sentat"), env.opts.autoescape);
if(runtime.memberLookup((t_4),"editedat") && runtime.memberLookup((t_4),"messagestatus") != "Deleted") {
output += " | Edited";
;
}
output += "\n            </p>\n            ";
if(runtime.memberLookup((t_4),"messagestatus") == "Deleted") {
output += "\n                <p class=\"mb-0 fst-italic text-muted\">Message removed.</p>\n            ";
;
}
else {
output += "\n                <p class=\"mb-0\">";
output += runtime.suppressValue(runtime.memberLookup((t_4),"body"), env.opts.autoescape);
output += "</p>\n                ";
if(runtime.memberLookup((t_4),"senderid") == (lineno = 11, colno = 49, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "session")),"get"), "session[\"get\"]", context, ["memberid"])) && runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "group")),"groupstatus") == "Active") {
output += "\n                    <div class=\"small mt-1\">\n                        <a class=\"me-3\" href=\"";
output += runtime.suppressValue((lineno = 13, colno = 56, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["edit_message",runtime.makeKeywordArgs({"messageid": runtime.memberLookup((t_4),"messageid")})])), env.opts.autoescape);
output += "\">Edit</a>\n                        <button class=\"btn btn-link btn-sm p-0 align-baseline\" type=\"button\" data-bs-toggle=\"modal\" data-bs-target=\"#deleteMessage";
output += runtime.suppressValue(runtime.memberLookup((t_4),"messageid"), env.opts.autoescape);
output += "\">Delete</button>\n                    </div>\n                    ";
var tasks = [];
tasks.push(
function(callback) {
env.getTemplate("includes/deleteMessageModal.html", false, "includes/messageList.html", false, function(t_6,t_5) {
if(t_6) { cb(t_6); return; }
callback(null,t_5);});
});
tasks.push(
function(template, callback){
template.render(context.getVariables(), frame, function(t_8,t_7) {
if(t_8) { cb(t_8); return; }
callback(null,t_7);});
});
tasks.push(
function(result, callback){
output += result;
callback(null);
});
env.waterfall(tasks, function(){
output += "\n                ";
});
}
output += "\n            ";
;
}
output += "\n        </div>\n    </div>\n";
;
}
}
if (!t_2) {
output += "\n    <p class=\"mb-3\">No messages yet.</p>\n";
}
frame = frame.pop();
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

(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["includes/messageMenu.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
output += "<div class=\"submenu border rounded bg-light p-2 mb-3\">\n    <a class=\"me-3\" href=\"";
output += runtime.suppressValue((lineno = 1, colno = 36, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["conversation"])), env.opts.autoescape);
output += "\">Group Conversation</a>\n    <a class=\"me-3\" href=\"";
output += runtime.suppressValue((lineno = 2, colno = 36, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["edit_message"])), env.opts.autoescape);
output += "\">Edit Message</a>\n    <a class=\"me-3\" href=\"";
output += runtime.suppressValue((lineno = 3, colno = 36, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["message_search"])), env.opts.autoescape);
output += "\">Message Search</a>\n    ";
if((lineno = 4, colno = 21, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "session")),"get"), "session[\"get\"]", context, ["membertype"])) == "Coordinator") {
output += "<a class=\"me-3\" href=\"";
output += runtime.suppressValue((lineno = 4, colno = 87, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["message_chart"])), env.opts.autoescape);
output += "\">Message Analytics</a>";
;
}
output += "\n</div>\n";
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

(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["layouts/base.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
output += "<!DOCTYPE html>\n<html data-bs-theme=\"light\" lang=\"en\">\n<head>\n    <meta charset=\"utf-8\">\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0, shrink-to-fit=no\">\n    <meta name=\"description\" content=\"WeeWoo - AMBER Alert Response Messaging - BIT 4444 class project\">\n    <meta name=\"author\" content=\"Ben McCracken, Austin Mitchell, Justin Trostle, Joseph Nguyen\">\n    <title>";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_2,t_1) {
if(t_2) { cb(t_2); return; }
output += t_1;
output += "</title>\n    <link rel=\"icon\" type=\"image/x-icon\" href=\"favicon.ico\">\n    <link rel=\"stylesheet\" href=\"https://cdn.jsdelivr.net/npm/bootstrap@5.2.3/dist/css/bootstrap.min.css\">\n    <link rel=\"stylesheet\" href=\"https://cdn.jsdelivr.net/npm/bootstrap-icons@1.10.5/font/bootstrap-icons.css\">\n    <link rel=\"stylesheet\" href=\"css/styles.css?v=9e6e9d4ed8\">\n\n    ";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("javascripts"))(env, context, frame, runtime, function(t_4,t_3) {
if(t_4) { cb(t_4); return; }
output += t_3;
output += "\n</head>\n<body class=\"d-flex flex-column min-vh-100\">\n    <div class=\"bg-dark text-white text-center small py-2 px-3\" id=\"prototype-notice\" role=\"note\"><strong>This is not a real AMBER Alert.</strong> Class prototype. Every alert, person and message here is fictional.</div>\n    <div class=\"ww-stripe\"></div>\n    <header class=\"border-bottom bg-white\">\n        <nav class=\"navbar navbar-expand-lg\">\n            <div class=\"container\">\n                <a class=\"navbar-brand d-flex align-items-center gap-2\" href=\"";
output += runtime.suppressValue((lineno = 21, colno = 88, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["index"])), env.opts.autoescape);
output += "\"><img src=\"img/logo.png\" width=\"40\" height=\"40\" alt=\"WeeWoo siren logo\"><span class=\"lh-sm\"><span class=\"fw-semibold fs-4 d-block\">WeeWoo</span><span class=\"small text-muted\">AMBER Alert Response Messaging</span></span></a>\n                <button class=\"navbar-toggler\" type=\"button\" data-bs-toggle=\"collapse\" data-bs-target=\"#mainNav\" aria-controls=\"mainNav\" aria-expanded=\"false\" aria-label=\"Toggle navigation\"><span class=\"navbar-toggler-icon\"></span></button>\n                <div class=\"collapse navbar-collapse\" id=\"mainNav\">\n                    <ul class=\"navbar-nav ms-auto\">\n                        ";
if((lineno = 25, colno = 41, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "session")),"get"), "session[\"get\"]", context, ["memberid"]))) {
output += "\n                            ";
if((lineno = 26, colno = 45, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "session")),"get"), "session[\"get\"]", context, ["membertype"])) != "Partner") {
output += "\n                            <li class=\"nav-item\"><a class=\"nav-link\" href=\"";
output += runtime.suppressValue((lineno = 27, colno = 85, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["group_search"])), env.opts.autoescape);
output += "\">Groups</a></li>\n                            <li class=\"nav-item\"><a class=\"nav-link\" href=\"";
output += runtime.suppressValue((lineno = 28, colno = 85, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["message_search"])), env.opts.autoescape);
output += "\">Messages</a></li>\n                            ";
;
}
output += "\n                            <li class=\"nav-item\"><a class=\"nav-link\" href=\"";
output += runtime.suppressValue((lineno = 30, colno = 85, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["bulletin_board"])), env.opts.autoescape);
output += "\">Bulletins";
if((lineno = 30, colno = 134, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "session")),"get"), "session[\"get\"]", context, ["membertype"])) == "Officer" && (lineno = 30, colno = 177, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "session")),"get"), "session[\"get\"]", context, ["navcount"]))) {
output += " <span class=\"badge rounded-pill text-bg-danger\" title=\"Bulletins waiting for your acknowledgment\">";
output += runtime.suppressValue((lineno = 30, colno = 305, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "session")),"get"), "session[\"get\"]", context, ["navcount"])), env.opts.autoescape);
output += "</span>";
;
}
output += "</a></li>\n                            ";
if((lineno = 31, colno = 45, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "session")),"get"), "session[\"get\"]", context, ["membertype"])) == "Coordinator") {
output += "\n                            <li class=\"nav-item\"><a class=\"nav-link\" href=\"";
output += runtime.suppressValue((lineno = 32, colno = 85, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["member_directory"])), env.opts.autoescape);
output += "\">Members";
if((lineno = 32, colno = 134, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "session")),"get"), "session[\"get\"]", context, ["navcount"]))) {
output += " <span class=\"badge rounded-pill text-bg-danger\" title=\"Partners waiting for verification\">";
output += runtime.suppressValue((lineno = 32, colno = 254, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "session")),"get"), "session[\"get\"]", context, ["navcount"])), env.opts.autoescape);
output += "</span>";
;
}
output += "</a></li>\n                            <li class=\"nav-item\"><a class=\"nav-link\" href=\"";
output += runtime.suppressValue((lineno = 33, colno = 85, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["member_chart"])), env.opts.autoescape);
output += "\">Analytics</a></li>\n                            ";
;
}
output += "\n                            <li class=\"nav-item\"><a class=\"nav-link\" href=\"";
output += runtime.suppressValue((lineno = 35, colno = 85, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["logout"])), env.opts.autoescape);
output += "\">Sign Out</a></li>\n                        ";
;
}
else {
output += "\n                            <li class=\"nav-item\"><a class=\"nav-link\" href=\"";
output += runtime.suppressValue((lineno = 37, colno = 85, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_for"), "url_for", context, ["login"])), env.opts.autoescape);
output += "\">Sign In</a></li>\n                        ";
;
}
output += "\n                    </ul>\n                </div>\n            </div>\n        </nav>\n    </header>\n    <main class=\"flex-grow-1 py-4\">\n        <div class=\"container\">\n\n            ";
var t_5;
t_5 = (lineno = 47, colno = 49, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "get_flashed_messages"), "get_flashed_messages", context, []));
frame.set("flashed", t_5, true);
if(frame.topLevel) {
context.setVariable("flashed", t_5);
}
if(frame.topLevel) {
context.addExport("flashed", t_5);
}
output += "\n                ";
if(runtime.contextOrFrameLookup(context, frame, "flashed")) {
output += "\n                <div class=\"alert ";
if(runtime.contextOrFrameLookup(context, frame, "error")) {
output += "alert-danger";
;
}
else {
output += "alert-success";
;
}
output += " alert-dismissible fade show\" role=\"alert\">\n                    <ul class=\"mb-0\">\n                    ";
frame = frame.push();
var t_8 = runtime.contextOrFrameLookup(context, frame, "flashed");
if(t_8) {t_8 = runtime.fromIterator(t_8);
var t_7 = t_8.length;
for(var t_6=0; t_6 < t_8.length; t_6++) {
var t_9 = t_8[t_6];
frame.set("message", t_9);
frame.set("loop.index", t_6 + 1);
frame.set("loop.index0", t_6);
frame.set("loop.revindex", t_7 - t_6);
frame.set("loop.revindex0", t_7 - t_6 - 1);
frame.set("loop.first", t_6 === 0);
frame.set("loop.last", t_6 === t_7 - 1);
frame.set("loop.length", t_7);
output += "\n                        <li>";
output += runtime.suppressValue(t_9, env.opts.autoescape);
output += "</li>\n                    ";
;
}
}
frame = frame.pop();
output += "\n                    </ul>\n                    <button type=\"button\" class=\"btn-close\" data-bs-dismiss=\"alert\" aria-label=\"Close\"></button>\n                </div>\n                ";
;
}
output += "\n            \n\n            ";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("content"))(env, context, frame, runtime, function(t_11,t_10) {
if(t_11) { cb(t_11); return; }
output += t_10;
output += "\n\n        </div>\n    </main>\n    <footer class=\"border-top py-3 mt-auto\">\n        <div class=\"container small text-muted\"><span>WeeWoo | AMBER Alert Response Messaging | Class prototype | Fictional data.";
if((lineno = 65, colno = 146, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "session")),"get"), "session[\"get\"]", context, ["memberid"]))) {
output += " | Signed in: ";
output += runtime.suppressValue((lineno = 65, colno = 189, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "session")),"get"), "session[\"get\"]", context, ["fullname"])), env.opts.autoescape);
output += " (";
output += runtime.suppressValue((lineno = 65, colno = 220, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "session")),"get"), "session[\"get\"]", context, ["membertype"])), env.opts.autoescape);
output += ")";
;
}
output += "</span>\n            <span class=\"d-block\" id=\"credits\">Built by Ben McCracken, Austin Mitchell, Justin Trostle and Joseph Nguyen.</span></div>\n    </footer>\n    <script src=\"https://cdn.jsdelivr.net/npm/bootstrap@5.2.3/dist/js/bootstrap.bundle.min.js\"></script>\n</body>\n</html>\n";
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
var lineno = 7;
var colno = 14;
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
var lineno = 13;
var colno = 7;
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
var lineno = 60;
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
return {
b_title: b_title,
b_javascripts: b_javascripts,
b_content: b_content,
root: root
};

})();
})();
