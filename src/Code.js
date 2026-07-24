/**
 * Code.js — server side (runs in Google Apps Script).
 *
 * Responsibilities:
 *   - add the "AI Check" menu and open the sidebar
 *   - hand the checklist content + any saved selections to the sidebar
 *   - save the teacher's selections onto the document (so a copied doc keeps them)
 *   - write the generated agreement into the document
 *
 * The checklist wording lives in Content.js. UI lives in Sidebar.html.
 */

var MENU_NAME = 'AI Check';
var SIDEBAR_TITLE = 'AI Check';
var PROP_SELECTIONS = 'aiCheckSelections'; // stored on the document
var PROP_ASSIGNMENT = 'aiCheckAssignment';

// Marks the block we insert, so a re-generate can replace it instead of stacking.
var MARK_START = '⁣AI-CHECK-START⁣';
var MARK_END = '⁣AI-CHECK-END⁣';

/**
 * Runs when the document is opened. Adds the menu.
 */
function onOpen(e) {
  DocumentApp.getUi()
    .createAddonMenu()
    .addItem('Open checklist', 'showSidebar')
    .addToUi();
}

/**
 * Runs when the add-on is installed for a user.
 */
function onInstall(e) {
  onOpen(e);
}

/**
 * Opens the sidebar.
 */
function showSidebar() {
  var html = HtmlService.createTemplateFromFile('Sidebar')
    .evaluate()
    .setTitle(SIDEBAR_TITLE);
  DocumentApp.getUi().showSidebar(html);
}

/**
 * Lets an HTML file pull in another (CSS/JS) via <?!= include('Name') ?>.
 */
function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}

/**
 * Everything the sidebar needs on load: the checklist, plus any selections
 * already saved on this document.
 */
function getInitialData() {
  var props = PropertiesService.getDocumentProperties();
  var savedRaw = props.getProperty(PROP_SELECTIONS);
  var saved = {};
  if (savedRaw) {
    try {
      saved = JSON.parse(savedRaw);
    } catch (err) {
      saved = {};
    }
  }
  return {
    content: CHECKLIST,
    selections: saved,
    assignment: props.getProperty(PROP_ASSIGNMENT) || ''
  };
}

/**
 * Saves selections onto the document so they travel with a "Make a copy".
 * @param {Object} payload {selections: {id: 'allowed'|'not'|'skip'}, assignment: string}
 */
function saveSelections(payload) {
  var props = PropertiesService.getDocumentProperties();
  props.setProperty(PROP_SELECTIONS, JSON.stringify(payload.selections || {}));
  props.setProperty(PROP_ASSIGNMENT, payload.assignment || '');
  return true;
}

/**
 * Writes the agreement into the document, then saves the selections.
 * Replaces any previous AI Check block so re-generating stays clean.
 * @param {Object} payload {selections, assignment}
 * @return {Object} a short summary for the sidebar to show
 */
function generateAgreement(payload) {
  var selections = payload.selections || {};
  var assignment = (payload.assignment || '').trim();

  saveSelections(payload);

  var allowed = [];
  var notAllowed = [];
  CHECKLIST.categories.forEach(function (cat) {
    var choice = selections[cat.id];
    if (choice === 'allowed') {
      allowed.push(cat.allowedStatement);
    } else if (choice === 'not') {
      notAllowed.push(cat.notAllowedStatement);
    }
  });

  if (allowed.length === 0 && notAllowed.length === 0) {
    throw new Error('Nothing selected yet — mark at least one item as Allowed or Not allowed.');
  }

  var body = getTargetBody_();
  removeExistingBlock_(body);
  writeBlock_(body, assignment, allowed, notAllowed);

  return {
    allowedCount: allowed.length,
    notAllowedCount: notAllowed.length
  };
}

/**
 * Returns the body of the active tab if the Tabs API is available, otherwise
 * the document body. Writing into the active tab means a teacher can make a
 * dedicated "AI Use" tab, click into it, and generate there.
 */
function getTargetBody_() {
  var doc = DocumentApp.getActiveDocument();
  try {
    if (typeof doc.getActiveTab === 'function') {
      var tab = doc.getActiveTab();
      if (tab && typeof tab.asDocumentTab === 'function') {
        return tab.asDocumentTab().getBody();
      }
    }
  } catch (err) {
    // Tabs not available on this account/doc — fall through to the body.
  }
  return doc.getBody();
}

/**
 * Removes a previously inserted block (between the hidden markers), if present.
 */
function removeExistingBlock_(body) {
  var startEl = body.findText(MARK_START);
  var endEl = body.findText(MARK_END);
  if (!startEl || !endEl) {
    return;
  }
  var startIndex = body.getChildIndex(startEl.getElement().getParent());
  var endIndex = body.getChildIndex(endEl.getElement().getParent());
  if (startIndex < 0 || endIndex < 0 || endIndex < startIndex) {
    return;
  }
  for (var i = endIndex; i >= startIndex; i--) {
    if (body.getNumChildren() > 1) {
      body.removeChild(body.getChild(i));
    } else {
      body.getChild(i).asParagraph().clear();
    }
  }
}

/**
 * Appends the formatted agreement to the end of the given body.
 */
function writeBlock_(body, assignment, allowed, notAllowed) {
  // Hidden start marker (tiny, invisible so it does not clutter the doc).
  hiddenMarker_(body.appendParagraph(MARK_START));

  var title = body.appendParagraph('AI Use Agreement');
  title.setHeading(DocumentApp.ParagraphHeading.HEADING1);

  var introText = assignment
    ? CHECKLIST.intro.replace('{assignment}', assignment)
    : CHECKLIST.introNoAssignment;
  body.appendParagraph(introText);

  if (allowed.length) {
    var ah = body.appendParagraph(CHECKLIST.allowedHeading);
    ah.setHeading(DocumentApp.ParagraphHeading.HEADING2);
    allowed.forEach(function (text) {
      body.appendListItem(text).setGlyphType(DocumentApp.GlyphType.BULLET);
    });
  }

  if (notAllowed.length) {
    var nh = body.appendParagraph(CHECKLIST.notAllowedHeading);
    nh.setHeading(DocumentApp.ParagraphHeading.HEADING2);
    notAllowed.forEach(function (text) {
      body.appendListItem(text).setGlyphType(DocumentApp.GlyphType.BULLET);
    });
  }

  var pledge = body.appendParagraph(CHECKLIST.pledge);
  pledge.editAsText().setItalic(true);

  hiddenMarker_(body.appendParagraph(MARK_END));
}

/**
 * Makes a marker paragraph visually invisible (tiny, white).
 */
function hiddenMarker_(paragraph) {
  paragraph.editAsText().setFontSize(1).setForegroundColor('#ffffff');
  return paragraph;
}
