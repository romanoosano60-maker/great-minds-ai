import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const english = readFileSync(new URL("../english.html", import.meta.url), "utf8");
const geography = readFileSync(new URL("../geography.html", import.meta.url), "utf8");
const helper = readFileSync(new URL("../student-cloud-progress.js", import.meta.url), "utf8");

test("English progress operation-ID fallbacks remain UUID-shaped", () => {
  assert.doesNotMatch(english, /:"gm-"\s*\+\s*Date\.now\(\)/);
  assert.match(english, /:"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx"\.replace\(/);
});

test("Geography progress operation-ID fallbacks remain UUID-shaped", () => {
  assert.doesNotMatch(geography, /:"gm-"\s*\+\s*Date\.now\(\)/);
  assert.match(geography, /:"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx"\.replace\(/);
});

test("shared progress helper validates UUID operation IDs", () => {
  assert.match(helper, /const UUID_RE\s*=\s*\/\^\[0-9a-f\]/i);
});

test("Geography quiz completion invokes its local-history and cloud-save handler", () => {
  assert.match(geography, /function shareGeographyResult\s*\([\s\S]*?\}\s*shareGeographyResult\(\);\s*q\.textContent='You finished the World Explorer Quiz!'/);
});

test("independent learner history imports only matching local-only records", () => {
  const independent = readFileSync(new URL("../independent-student.html", import.meta.url), "utf8");
  assert.match(helper, /owner_id:\s*user\s*\?\s*user\.id\s*:\s*null/);
  assert.match(helper, /storage_scope:\s*authCheckFailed\s*\?\s*"unverified-session"/);
  assert.match(independent, /storage_scope==="independent-local"&&r\.student_nickname===nickname/);
});


const subjectPages = [
  "math.html", "english.html", "vocabulary.html", "science.html",
  "history.html", "computer.html", "home-science.html",
  "social-studies.html", "general-knowledge.html", "geography.html",
  "encyclopedia.html", "reading-writing.html", "student-profile.html",
  "advanced-learning.html", "computer-extra.html", "connected-practice.html",
  "creative-arts.html", "english-9.html", "english-extra.html",
  "english-story-studio.html", "games.html", "guided-research.html",
  "math-extra.html", "science-extra.html", "social-extra.html", "social.html"
];

test("all subject progress callers avoid timestamp-based IDs rejected by the shared UUID validator", () => {
  for (const page of subjectPages) {
    const source = readFileSync(new URL("../" + page, import.meta.url), "utf8");
    assert.doesNotMatch(source, /["']gm-["']\s*\+\s*Date\.now\(\)/, page + " contains a non-UUID timestamp operation ID");
  }
});

test("rotated extended quiz renderers preserve answer-key mapping across subject practice pages", () => {
  for (const page of ["science.html", "history.html", "computer.html", "home-science.html", "social-studies.html", "general-knowledge.html", "geography.html"]) {
    const source = readFileSync(new URL("../" + page, import.meta.url), "utf8");
    assert.match(source, /const options=bank\[at\]\[1\],offset=at%options\.length,correct=\(bank\[at\]\[2\]-offset\+options\.length\)%options\.length/, page + " must map rotated displayed options to the original correct answer");
  }
});


test("object-based Encyclopedia quick check rotates choices without changing its answer key", () => {
  const source = readFileSync(new URL("../encyclopedia.html", import.meta.url), "utf8");
  assert.match(source, /const options=q\.a,offset=index%options\.length;options\.forEach/);
  assert.match(source, /if\(originalIndex===q\.correct\)/);
});

test("additional learning challenges rotate choices against their original answer indexes", () => {
  for (const page of ["encyclopedia.html", "reading-writing.html", "creative-arts.html", "guided-research.html"]) {
    const source = readFileSync(new URL("../" + page, import.meta.url), "utf8");
    assert.match(source, /const options=q\[1\],offset=i%options\.length;options\.forEach/ , page + " must rotate displayed options");
    assert.match(source, /if\(originalIndex===q\[2\]\)/, page + " must retain original correct-answer mapping");
  }
  const lifeSkills = readFileSync(new URL("../life-skills.html", import.meta.url), "utf8");
  assert.match(lifeSkills, /const options=q\[1\],offset=qi%options\.length;options\.forEach/);
  assert.match(lifeSkills, /choose\(originalIndex\)/);
});


test("Guided Research loads the shared cloud progress helper used by its save handler", () => {
  const source = readFileSync(new URL("../guided-research.html", import.meta.url), "utf8");
  assert.match(source, /src=["']student-cloud-progress\.js["']/);
  assert.match(source, /src=["']supabase-config\.js["']/);
  assert.match(source, /function saveResearchCloud/);
});


test("extra subject lesson choices rotate without changing their original onclick answer indexes", () => {
  for (const page of ["english-extra.html", "math-extra.html", "science-extra.html", "computer-extra.html", "social-extra.html"]) {
    const source = readFileSync(new URL("../" + page, import.meta.url), "utf8");
    assert.match(source, /function gmRotateExtraLessonChoices\(\)/, page + " must include the answer-order rotation");
    assert.match(source, /const offset=\(index\+1\)%buttons\.length/, page + " must vary answer positions by lesson");
    assert.match(source, /buttons\.slice\(offset\)\.concat\(buttons\.slice\(0,offset\)\)/, page + " must reorder existing buttons without rewriting their original answer indexes");
  }
});


test("Advanced Learning rotates displayed choices while preserving the original answer index", () => {
  const source = readFileSync(new URL("../advanced-learning.html", import.meta.url), "utf8");
  assert.match(source, /const offset=index%item\.a\.length;item\.a\.forEach/);
  assert.match(source, /choose\(originalIndex\)/);
});

test("Picture Stories keeps every book page connected to a matching illustration", () => {
  const source = readFileSync(new URL("../picture-stories.html", import.meta.url), "utf8");
  const picturesMatch = source.match(/const pictures=(\\{[\\s\\S]*?\\});const pictureAlts=/);
  const booksMatch = source.match(/const books=(\\[[\\s\\S]*?\\]);\\s*const grid=/);
  const abcArtMatch = source.match(/const art=(\\{[\\s\\S]*?\\})\\[match\\]/);
  const abcAssetsMatch = source.match(/const assetMap=(\\{[\\s\\S]*?\\});const asset=/);
  assert.ok(picturesMatch, "the story illustration catalogue must be present");
  assert.ok(booksMatch, "the story book catalogue must be present");
  assert.ok(abcArtMatch, "the ABC illustration catalogue must be present");
  assert.ok(abcAssetsMatch, "the ABC SVG asset map must be present");
  const pictures = JSON.parse(picturesMatch[1]);
  const books = JSON.parse(booksMatch[1]);
  const abcArt = JSON.parse(abcArtMatch[1]);
  const abcAssets = JSON.parse(abcAssetsMatch[1]);
  assert.equal(books.length, 8, "the current eight story books must remain available");
  for (const book of books) {
    for (const [pageNumber, page] of book.pages.entries()) {
      const key = page[0];
      if (book.id === "abc" && key !== "English") {
        assert.ok(abcArt[key], book.title + " page " + (pageNumber + 1) + " needs a matching ABC picture");
        continue;
      }
      assert.ok(pictures[key], book.title + " page " + (pageNumber + 1) + " needs a matching story illustration");
    }
  }
  for (const [label, asset] of Object.entries(abcAssets)) {
    assert.ok(abcArt[label], label + " SVG asset must have matching alt text data");
    assert.ok(
      readFileSync(new URL("../assets/3d-style/" + asset + ".svg", import.meta.url), "utf8").includes("<svg"),
      "ABC illustration asset must exist and contain SVG markup: " + asset
    );
  }
});
