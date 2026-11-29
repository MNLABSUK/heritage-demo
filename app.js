/* Sample story-journey demo for Newbridge Memo tender NOV680916.
   Language toggle and a no-audio preview of a synchronised transcript. */

(function () {
  "use strict";

  var strings = {
    skip: { en: "Skip to main content", cy: "Neidio i'r prif gynnwys" },
    sampleStrong: { en: "Sample / demo content", cy: "Cynnwys sampl / arddangos" },
    sampleBody: {
      en: "This page was made by MN Labs Ltd for the Newbridge Memo tender (Sell2Wales NOV680916). It shows how a story journey could work. Every name, place, quotation and object on this page is fictional. It is not a real oral history and should not be treated as historical evidence.",
      cy: "Crëwyd y dudalen hon gan MN Labs Ltd ar gyfer tendr Newbridge Memo (Sell2Wales NOV680916). Mae'n dangos sut y gallai taith stori weithio. Mae pob enw, lle, dyfyniad a gwrthrych ar y dudalen hon yn ffuglennol. Nid yw'n hanes llafar go iawn, ac ni ddylid ei drin fel tystiolaeth hanesyddol."
    },
    brandKicker: { en: "Digital museum  ·  sample collection", cy: "Amgueddfa ddigidol  ·  casgliad sampl" },
    brandTitle: { en: "Cwm Branwen Miners' Institute", cy: "Sefydliad y Glowyr Cwm Branwen" },
    researchLink: { en: "Are you a researcher? Click here.", cy: "Ydych chi'n ymchwilydd? Cliciwch yma." },
    langGroup: { en: "Language", cy: "Iaith" },
    crumbCollection: { en: "Sample collection", cy: "Casgliad sampl" },
    crumbJourneys: { en: "Story journeys", cy: "Teithiau stori" },
    pageTitle: { en: "Saturday night at the Institute", cy: "Nos Sadwrn yn y Sefydliad" },
    docTitle: {
      en: "Saturday night at the Institute — sample story journey (MN Labs)",
      cy: "Nos Sadwrn yn y Sefydliad — taith stori sampl (MN Labs)"
    },
    lede: {
      en: "A sample journey through a Saturday dance at a fictional Welsh miners' institute: the queue at the door, a remembered evening, and the objects that still hold the story.",
      cy: null
    },
    metaLine: {
      en: "Story journey  ·  Fictional sample  ·  About 8 minutes to explore",
      cy: "Taith stori  ·  Sampl ffuglennol  ·  Tua 8 munud i'w archwilio"
    },
    heroCaption: {
      en: "Illustration: the fictional Cwm Branwen Miners' Institute and Memorial Hall. Sample artwork, not a real building.",
      cy: "Darlun: Sefydliad y Glowyr a Neuadd Goffa Cwm Branwen, sy'n ffuglennol. Gwaith celf sampl, nid adeilad go iawn."
    },
    stopsTitle: { en: "Stops on this journey", cy: "Arosfannau'r daith hon" },
    stop1link: { en: "The doors open", cy: "Mae'r drysau'n agor" },
    stop2link: { en: "A remembered Saturday", cy: "Sadwrn a gofir" },
    stop3link: { en: "Objects that hold the evening", cy: "Gwrthrychau sy'n dal yr hwyr" },
    stop4link: { en: "The walk home", cy: "Y daith adref" },
    kicker1: { en: "Stop 1", cy: "Arosfan 1" },
    kicker2: { en: "Stop 2  ·  Oral history", cy: "Arosfan 2  ·  Hanes llafar" },
    kicker3: { en: "Stop 3", cy: "Arosfan 3" },
    kicker4: { en: "Stop 4", cy: "Arosfan 4" },
    hStop1: { en: "The doors open", cy: "Mae'r drysau'n agor" },
    hStop2: { en: "A remembered Saturday", cy: "Sadwrn a gofir" },
    hStop3: { en: "Objects that hold the evening", cy: "Gwrthrychau sy'n dal yr hwyr" },
    hStop4: { en: "The walk home", cy: "Y daith adref" },
    pending: { en: "Translation pending", cy: "Cyfieithiad i ddod" },
    playerTitle: { en: "Oral history player", cy: "Chwaraewr hanes llafar" },
    playerNote: {
      en: "Audio is not included in this sample. The player is a placeholder. Use “Preview the synchronised transcript” to see how a line would highlight as the recording played.",
      cy: "Nid yw sain wedi'i chynnwys yn y sampl hwn. Mae'r chwaraewr yn ddaliwr lle. Defnyddiwch “Rhagolwg o'r trawsgrifiad cydamserol” i weld sut y byddai llinell yn cael ei hamlygu wrth i'r recordiad chwarae."
    },
    playLabel: {
      en: "Play is not available in this sample",
      cy: "Nid yw chwarae ar gael yn y sampl hwn"
    },
    simulate: {
      en: "Preview the synchronised transcript",
      cy: "Rhagolwg o'r trawsgrifiad cydamserol"
    },
    simulateStop: { en: "Stop preview", cy: "Atal y rhagolwg" },
    transTitle: { en: "Transcript", cy: "Trawsgrifiad" },
    relatedTitle: { en: "People, places and objects linked to this journey", cy: "Pobl, lleoedd a gwrthrychau sy'n gysylltiedig â'r daith hon" },
    kindPerson: { en: "Person", cy: "Person" },
    kindPeople: { en: "People", cy: "Pobl" },
    kindPlace: { en: "Place", cy: "Lle" },
    kindObject: { en: "Object", cy: "Gwrthrych" },
    kindPhoto: { en: "Photograph", cy: "Llun" },
    kindDocument: { en: "Document", cy: "Dogfen" },
    cardSpeaker: { en: "A former concert-goer", cy: "Cyn-aelod o'r gynulleidfa" },
    cardSpeakerEx: { en: "Fictional speaker, name withheld in this sample.", cy: "Siaradwr ffuglennol; cadwyd yr enw yn ôl yn y sampl hwn." },
    cardCommittee: { en: "The Institute committee", cy: "Pwyllgor y Sefydliad" },
    cardCommitteeEx: { en: "Fictional volunteers who ran the Saturday dances.", cy: "Gwirfoddolwyr ffuglennol a oedd yn trefnu dawnsfeydd Sadwrn." },
    cardBallroom: { en: "The ballroom", cy: "Y neuadd ddawns" },
    cardBallroomEx: { en: "The main hall of the fictional Institute.", cy: "Prif neuadd y Sefydliad ffuglennol." },
    cardStreet: { en: "High Street, Cwm Branwen", cy: "Y Stryd Fawr, Cwm Branwen" },
    cardStreetEx: { en: "A fictional valley street leading to the hall.", cy: "Stryd ffuglennol yn y cwm sy'n arwain at y neuadd." },
    cardBanner: { en: "Institute banner", cy: "Baner y Sefydliad" },
    cardBannerEx: { en: "A fictional embroidered banner used on procession days.", cy: "Baner frodwaith ffuglennol a ddefnyddid ar ddyddiau gorymdaith." },
    cardPiano: { en: "Upright piano", cy: "Piano unionsyth" },
    cardPianoEx: { en: "A fictional instrument kept at the side of the stage.", cy: "Offeryn ffuglennol a gadwyd wrth ochr y llwyfan." },
    cardProgramme: { en: "Dance programme, 1964", cy: "Rhaglen ddawns, 1964" },
    cardProgrammeEx: { en: "A fictional printed programme for a Saturday dance.", cy: "Rhaglen brintiedig ffuglennol ar gyfer dawns Sadwrn." },
    researchTitle: { en: "Researcher view", cy: "Golwg ymchwilydd" },
    researchIntro: {
      en: "In the finished platform this area would sit behind “Are you a researcher? Click here.” Below is the descriptive metadata for the sample oral history, using Dublin Core field names. The same record would also appear in advanced search.",
      cy: "Yn y platfform gorffenedig, byddai'r rhan hon y tu ôl i “Ydych chi'n ymchwilydd? Cliciwch yma.” Isod mae'r metadata disgrifiadol ar gyfer yr hanes llafar sampl, gan ddefnyddio enwau meysydd Dublin Core. Byddai'r un cofnod yn ymddangos yn y chwilio uwch hefyd."
    },
    dcCaption: { en: "Dublin Core metadata for the sample oral history", cy: "Metadata Dublin Core ar gyfer yr hanes llafar sampl" },
    recordsTitle: { en: "Short records for the linked items", cy: "Cofnodion byr ar gyfer yr eitemau cysylltiedig" },
    footer: {
      en: "Sample page by MN Labs Ltd for Celynen Collieries Institute & Memorial Hall, notice NOV680916. Fictional content only. Built to WCAG 2.2 AA as a static demonstration, not the finished platform.",
      cy: "Tudalen sampl gan MN Labs Ltd ar gyfer Sefydliad a Neuadd Goffa Celynen Collieries, hysbysiad NOV680916. Cynnwys ffuglennol yn unig. Adeiladwyd i WCAG 2.2 AA fel arddangosiad statig, nid y platfform gorffenedig."
    }
  };

  var paragraphs = {
    lede: {
      en: "A sample journey through a Saturday dance at a fictional Welsh miners' institute: the queue at the door, a remembered evening, and the objects that still hold the story.",
      cy: null
    },
    p1a: {
      en: "On a Saturday the High Street filled early. People came down from the terraces in their best coats, tickets ready, and waited under the Institute lamps until the doors were opened from inside.",
      cy: null
    },
    p1b: {
      en: "The cloakroom took the coats. The committee took the tickets. From the stairs you could already hear the band tuning in the ballroom — a sound that, in this invented account, meant the week was over and the night had started.",
      cy: null
    },
    p2a: {
      en: "The recording below is a fictional oral history, written for this demonstration. It is not a real person's testimony. In the finished platform, a visitor would hear the speaker and read the transcript at the same time. Clicking a line of the transcript would jump to that moment in the recording.",
      cy: null
    },
    p4a: {
      en: "After the last dance the lights came up slowly. People found their coats and stepped back onto the High Street, still talking. In this sample, that walk home is as much a part of the Institute's story as the music was.",
      cy: null
    },
    p4b: {
      en: "A living heritage platform would also make room for what the building is still used for now: a concert, a school visit, a community meeting. Today's evenings would become tomorrow's heritage, added by staff and volunteers with the same care.",
      cy: null
    }
  };

  var lines = [
    { t: "00:00", en: "You'd hear the band tuning up before you even got through the door.", cy: null },
    { t: "00:11", en: "The stairs were always packed on a Saturday. People coming down, people going up, coats over their arms.", cy: null },
    { t: "00:24", en: "If you were late you stood at the back of the ballroom, by the banners, and you still felt part of it.", cy: null },
    { t: "00:36", en: "The committee ran a tight ship. Tickets at the door, a break for tea, and the last dance just before eleven.", cy: null },
    { t: "00:49", en: "Somebody would always end up at the piano after the band had packed away. Nothing formal. Just a few more songs.", cy: null },
    { t: "01:02", en: "I still remember the walk home up the High Street. You could hear other people's footsteps, and somebody laughing, long after the lights had gone out.", cy: null }
  ];

  var dcLabels = {
    title: { en: "Title", cy: "Teitl" },
    creator: { en: "Creator", cy: "Crëwr" },
    subject: { en: "Subject", cy: "Pwnc" },
    description: { en: "Description", cy: "Disgrifiad" },
    publisher: { en: "Publisher", cy: "Cyhoeddwr" },
    contributor: { en: "Contributor", cy: "Cyfrannwr" },
    date: { en: "Date", cy: "Dyddiad" },
    type: { en: "Type", cy: "Math" },
    format: { en: "Format", cy: "Fformat" },
    identifier: { en: "Identifier", cy: "Dynodwr" },
    source: { en: "Source", cy: "Ffynhonnell" },
    language: { en: "Language", cy: "Iaith" },
    relation: { en: "Relation", cy: "Perthynas" },
    coverage: { en: "Coverage", cy: "Cwmpas" },
    rights: { en: "Rights", cy: "Hawliau" }
  };

  var dcValues = {
    title: { en: "Saturday night at the Institute (sample oral history)", cy: "Nos Sadwrn yn y Sefydliad (hanes llafar sampl)" },
    creator: {
      en: "A former concert-goer (fictional speaker; not a real person)",
      cy: "Cyn-aelod o'r gynulleidfa (siaradwr ffuglennol; nid person go iawn)"
    },
    subject: {
      en: "Miners' institutes; Saturday dances; Community halls; South Wales Valleys (fictional place)",
      cy: "Sefydliadau glowyr; Dawnsfeydd Sadwrn; Neuaddau cymunedol; Cymoedd De Cymru (lle ffuglennol)"
    },
    description: {
      en: "A short, invented first-person memory of a Saturday dance at the fictional Cwm Branwen Miners' Institute, written only to demonstrate layout, a synchronised transcript and linked records.",
      cy: null
    },
    publisher: { en: "MN Labs Ltd (demonstration for tender NOV680916)", cy: "MN Labs Ltd (arddangosiad ar gyfer tendr NOV680916)" },
    contributor: { en: "MN Labs Ltd", cy: "MN Labs Ltd" },
    date: {
      en: "Coverage (fictional): March 1964. Recording date (fictional): 1987.",
      cy: "Cwmpas (ffuglennol): Mawrth 1964. Dyddiad recordio (ffuglennol): 1987."
    },
    type: { en: "Sound; Text; Collection (sample)", cy: "Sain; Testun; Casgliad (sampl)" },
    format: {
      en: "audio/mpeg (access copy, not included in this sample); text/html; text/plain (transcript)",
      cy: "audio/mpeg (copi mynediad, heb ei gynnwys yn y sampl hwn); text/html; text/plain (trawsgrifiad)"
    },
    identifier: { en: "demo:cwm-branwen:oh-0001", cy: "demo:cwm-branwen:oh-0001" },
    source: {
      en: "Sample content created for a tender demonstration. No archival original exists.",
      cy: "Cynnwys sampl a grëwyd ar gyfer arddangosiad tendr. Nid oes gwreiddiol archifol yn bodoli."
    },
    language: { en: "en (Welsh translation pending for the spoken-word text)", cy: "en (cyfieithiad Cymraeg i ddod ar gyfer testun y llafar)" },
    relation: {
      en: "Is part of: Cwm Branwen Miners' Institute sample collection. References sample objects banner, piano and programme.",
      cy: "Yn rhan o: casgliad sampl Sefydliad y Glowyr Cwm Branwen. Cyfeirir at wrthrychau sampl: baner, piano a rhaglen."
    },
    coverage: {
      en: "Cwm Branwen, South Wales Valleys (fictional place); 1960s",
      cy: "Cwm Branwen, Cymoedd De Cymru (lle ffuglennol); y 1960au"
    },
    rights: {
      en: "Sample content © MN Labs Ltd, 2026. Fictional. Not for use as historical evidence.",
      cy: "Cynnwys sampl © MN Labs Ltd, 2026. Ffuglennol. Nid yw i'w ddefnyddio fel tystiolaeth hanesyddol."
    }
  };

  var lang = "en";
  var previewTimer = null;
  var previewIndex = -1;

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function textFor(map, key) {
    var item = map[key];
    if (!item) return "";
    if (lang === "cy" && item.cy) return item.cy;
    return item.en;
  }

  function pendingLabel() {
    return strings.pending[lang] || strings.pending.en;
  }

  function applyText() {
    $all("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      var value = textFor(strings, key);
      if (el.tagName === "TITLE") {
        el.textContent = textFor(strings, "docTitle");
        return;
      }
      el.textContent = value;
    });

    $all("[data-i18n-html]").forEach(function (el) {
      el.textContent = textFor(strings, el.getAttribute("data-i18n-html"));
    });

    $all("[data-para]").forEach(function (el) {
      var key = el.getAttribute("data-para");
      var item = paragraphs[key];
      var badge = el.querySelector(".pending");
      var body = el.querySelector(".copy");
      if (!item || !body) return;
      if (lang === "cy" && !item.cy) {
        if (badge) {
          badge.hidden = false;
          badge.textContent = pendingLabel();
        }
        body.lang = "en";
        body.textContent = item.en;
      } else {
        if (badge) badge.hidden = true;
        body.lang = lang;
        body.textContent = (lang === "cy" && item.cy) ? item.cy : item.en;
      }
    });

    $all("#transcript .line").forEach(function (btn, i) {
      var item = lines[i];
      if (!item) return;
      var wrap = btn;
      var pending = wrap.querySelector(".pending");
      var copy = wrap.querySelector(".copy");
      if (lang === "cy" && !item.cy) {
        if (pending) {
          pending.hidden = false;
          pending.textContent = pendingLabel();
        }
        if (copy) {
          copy.lang = "en";
          copy.textContent = item.en;
        }
      } else {
        if (pending) pending.hidden = true;
        if (copy) {
          copy.lang = lang;
          copy.textContent = (lang === "cy" && item.cy) ? item.cy : item.en;
        }
      }
    });

    $all("[data-dc-label]").forEach(function (el) {
      el.textContent = textFor(dcLabels, el.getAttribute("data-dc-label"));
    });
    $all("[data-dc]").forEach(function (el) {
      var key = el.getAttribute("data-dc");
      var item = dcValues[key];
      var badge = el.querySelector(".pending");
      var copy = el.querySelector(".copy") || el;
      if (!item) return;
      if (lang === "cy" && !item.cy) {
        if (badge) {
          badge.hidden = false;
          badge.textContent = pendingLabel();
        }
        if (copy !== el) {
          copy.lang = "en";
          copy.textContent = item.en;
        } else {
          el.lang = "en";
          el.textContent = item.en;
        }
      } else {
        if (badge) badge.hidden = true;
        var value = (lang === "cy" && item.cy) ? item.cy : item.en;
        if (copy !== el) {
          copy.lang = lang;
          copy.textContent = value;
        } else {
          el.lang = lang;
          el.textContent = value;
        }
      }
    });

    var group = document.querySelector(".lang-switch");
    if (group) group.setAttribute("aria-label", textFor(strings, "langGroup"));

    document.documentElement.lang = lang === "cy" ? "cy" : "en";
    document.title = textFor(strings, "docTitle");
    document.body.classList.toggle("cy", lang === "cy");

    $all(".lang-switch button").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang") === lang ? "true" : "false");
    });

    var play = $("#play-btn");
    if (play) play.setAttribute("aria-label", textFor(strings, "playLabel"));

    updateSimulateLabel();
  }

  function setLang(next) {
    lang = next === "cy" ? "cy" : "en";
    try { localStorage.setItem("celynen-demo-lang", lang); } catch (e) {}
    applyText();
  }

  function stopPreview() {
    if (previewTimer) {
      window.clearInterval(previewTimer);
      previewTimer = null;
    }
    previewIndex = -1;
    $all("#transcript li").forEach(function (li) { li.removeAttribute("aria-current"); });
    var fill = $(".timeline-fill");
    if (fill) fill.style.width = "0%";
    var now = $("#time-now");
    if (now) now.textContent = "00:00";
    var live = $("#player-live");
    if (live) live.textContent = "";
    var btn = $("#simulate");
    if (btn) btn.setAttribute("aria-pressed", "false");
    updateSimulateLabel();
  }

  function updateSimulateLabel() {
    var btn = $("#simulate");
    if (!btn) return;
    btn.textContent = previewTimer ? textFor(strings, "simulateStop") : textFor(strings, "simulate");
  }

  function showLine(i) {
    var items = $all("#transcript li");
    items.forEach(function (li, idx) {
      if (idx === i) li.setAttribute("aria-current", "true");
      else li.removeAttribute("aria-current");
    });
    if (items[i]) {
      items[i].scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
    var fill = $(".timeline-fill");
    if (fill) fill.style.width = ((i + 1) / lines.length * 100) + "%";
    var now = $("#time-now");
    if (now && lines[i]) now.textContent = lines[i].t;
    var live = $("#player-live");
    if (live && lines[i]) {
      live.textContent = (lang === "cy" ? "Llinell " : "Line ") + lines[i].t;
    }
  }

  function startPreview() {
    if (previewTimer) {
      stopPreview();
      return;
    }
    var i = 0;
    showLine(i);
    previewTimer = window.setInterval(function () {
      i += 1;
      if (i >= lines.length) {
        stopPreview();
        return;
      }
      showLine(i);
    }, 2200);
    var btn = $("#simulate");
    if (btn) btn.setAttribute("aria-pressed", "true");
    updateSimulateLabel();
  }

  function onLineClick(i) {
    if (previewTimer) stopPreview();
    showLine(i);
    var live = $("#player-live");
    if (live) {
      live.textContent = lang === "cy"
        ? "Yn y platfform gorffenedig, byddai'r llinell hon yn neidio i'r eiliad honno yn y recordiad."
        : "In the finished platform, this line would jump to that moment in the recording.";
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    try {
      var saved = localStorage.getItem("celynen-demo-lang");
      if (saved === "cy" || saved === "en") lang = saved;
    } catch (e) {}

    $all(".lang-switch button").forEach(function (btn) {
      btn.addEventListener("click", function () { setLang(btn.getAttribute("data-lang")); });
    });

    $all("#transcript li").forEach(function (li, i) {
      var btn = li.querySelector("button.line");
      if (btn) btn.addEventListener("click", function () { onLineClick(i); });
    });

    var sim = $("#simulate");
    if (sim) sim.addEventListener("click", startPreview);

    var play = $("#play-btn");
    if (play) {
      play.addEventListener("click", function () {
        var live = $("#player-live");
        if (live) live.textContent = textFor(strings, "playerNote");
        startPreview();
      });
    }

    applyText();
  });
})();
