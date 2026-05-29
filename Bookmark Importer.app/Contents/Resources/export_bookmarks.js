// export_bookmarks.js  —  draait via:  osascript -l JavaScript export_bookmarks.js <chrome_dir> <uitvoer.json>
// Zet huidige Chrome-bladwijzers om naar het Bookmark Importer-formaat. Geen dependencies.

//<PURE>
function collect(node, topFolder, out) {
  if (!node) return;
  if (node.type === "url") {
    var item = { name: node.name || "", url: node.url || "" };
    if (topFolder) item.folder = topFolder;
    out.push(item);
  } else if (node.type === "folder") {
    var ch = node.children || [];
    for (var i = 0; i < ch.length; i++) collect(ch[i], topFolder, out);
  }
}
function exportFromTree(data) {
  var out = [];
  var bar = data.roots.bookmark_bar;
  var ch = (bar && bar.children) || [];
  for (var i = 0; i < ch.length; i++) {
    if (ch[i].type === "url") out.push({ name: ch[i].name || "", url: ch[i].url || "" });
    else if (ch[i].type === "folder") collect(ch[i], ch[i].name || "", out);
  }
  return out;
}
//</PURE>

function run(argv) {
  ObjC.import('Foundation');
  var fm = $.NSFileManager.defaultManager;
  function exists(p) { return fm.fileExistsAtPath($(p)); }
  function readText(p) {
    var s = $.NSString.stringWithContentsOfFileEncodingError($(p), $.NSUTF8StringEncoding, null);
    var js = ObjC.unwrap(s);
    return (js === undefined || js === null) ? null : js;
  }
  function writeText(p, t) {
    return $(t).writeToFileAtomicallyEncodingError($(p), true, $.NSUTF8StringEncoding, null);
  }
  function pickProfile(chromeDir) {
    var prof = null, ls = readText(chromeDir + "/Local State");
    if (ls) { try { var d = JSON.parse(ls); prof = (d.profile && d.profile.last_used) || null; } catch (e) {} }
    if (prof && exists(chromeDir + "/" + prof)) return prof;
    if (exists(chromeDir + "/Default")) return "Default";
    return prof || "Default";
  }

  try {
    var chromeDir = argv[0], outPath = argv[1];
    var profile = pickProfile(chromeDir);
    var bm = chromeDir + "/" + profile + "/Bookmarks";
    if (!exists(bm)) return "ERROR geen Bookmarks gevonden voor profiel '" + profile + "'";
    var data = JSON.parse(readText(bm));
    var out = exportFromTree(data);
    var ok = writeText(outPath, JSON.stringify(out, null, 2));
    if (!ok) return "ERROR kon niet schrijven naar " + outPath;
    return "OK profile=" + profile + " geexporteerd=" + out.length + " -> " + outPath;
  } catch (e) {
    return "ERROR " + e;
  }
}
