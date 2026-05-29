// import_bookmarks.js  —  draait via:  osascript -l JavaScript import_bookmarks.js <chrome_dir> <lijst.json>
// Geen Python / Command Line Tools nodig: osascript zit standaard op elke Mac.
// Voegt bladwijzers uit de lijst toe aan Chrome (bladwijzerbalk, of submap via "folder").

//<PURE>  (alles hierbinnen is platte JS en wordt los getest met Node)
function makeUrlNode(name, url, now, guid) {
  return { date_added: now, guid: guid, id: "0", name: name, type: "url", url: url };
}
function makeFolderNode(name, now, guid) {
  return { children: [], date_added: now, date_modified: "0", guid: guid,
           id: "0", name: name, type: "folder" };
}
function collectUrls(node, acc) {
  if (!node) return;
  if (node.type === "url") acc[node.url] = true;
  var ch = node.children || [];
  for (var i = 0; i < ch.length; i++) collectUrls(ch[i], acc);
}
function getOrCreateFolder(parent, name, now, newGuid) {
  var ch = parent.children;
  for (var i = 0; i < ch.length; i++) {
    if (ch[i].type === "folder" && ch[i].name === name) return ch[i];
  }
  var f = makeFolderNode(name, now, newGuid());
  ch.push(f);
  return f;
}
function freshTree(now, newGuid) {
  function root(name, id) {
    return { children: [], type: "folder", name: name, id: id, guid: newGuid(),
             date_added: now, date_modified: "0" };
  }
  return { roots: { bookmark_bar: root("Bookmarks bar", "1"),
                    other: root("Other bookmarks", "2"),
                    synced: root("Mobile bookmarks", "3") }, version: 1 };
}
function mergeBookmarks(data, items, now, newGuid) {
  if (!data) data = freshTree(now, newGuid);
  var roots = data.roots;
  var bar = roots.bookmark_bar;
  var have = {};
  ["bookmark_bar", "other", "synced"].forEach(function (k) {
    if (roots[k]) collectUrls(roots[k], have);
  });
  var added = 0, skipped = 0;
  for (var i = 0; i < items.length; i++) {
    var it = items[i] || {};
    var url = (it.url || "").toString().trim();
    if (!url) continue;
    var name = (it.name || "").toString().trim() || url;
    if (have[url]) { skipped++; continue; }
    var target = bar;
    var folder = (it.folder || "").toString().trim();
    if (folder) target = getOrCreateFolder(bar, folder, now, newGuid);
    target.children.push(makeUrlNode(name, url, now, newGuid()));
    have[url] = true;
    added++;
  }
  delete data.checksum;
  return { data: data, added: added, skipped: skipped };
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
  function newGuid() { return ObjC.unwrap($.NSUUID.alloc.init.UUIDString).toLowerCase(); }
  function nowMicros() {
    var secs = Math.floor($.NSDate.date.timeIntervalSince1970);
    return String(secs + 11644473600) + "000000";
  }
  function pickProfile(chromeDir) {
    var prof = null, ls = readText(chromeDir + "/Local State");
    if (ls) { try { var d = JSON.parse(ls); prof = (d.profile && d.profile.last_used) || null; } catch (e) {} }
    if (prof && exists(chromeDir + "/" + prof)) return prof;
    if (exists(chromeDir + "/Default")) return "Default";
    return prof || "Default";
  }

  try {
    var chromeDir = argv[0], listFile = argv[1];
    var items = JSON.parse(readText(listFile));
    if (!Array.isArray(items)) return "ERROR bookmarks.json moet een lijst [] zijn";

    var profile = pickProfile(chromeDir);
    var bm = chromeDir + "/" + profile + "/Bookmarks";
    var data = exists(bm) ? JSON.parse(readText(bm)) : null;

    var now = nowMicros();
    var res = mergeBookmarks(data, items, now, newGuid);

    var ok = writeText(bm, JSON.stringify(res.data, null, 3));
    if (!ok) return "ERROR kon Bookmarks niet schrijven (" + bm + ")";

    var bak = bm + ".bak";
    if (exists(bak)) fm.removeItemAtPathError($(bak), null);

    return "OK profile=" + profile + " added=" + res.added + " skipped=" + res.skipped;
  } catch (e) {
    return "ERROR " + e;
  }
}
