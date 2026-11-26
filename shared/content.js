// Registry of every piece of content that can be edited from
// Admin → Developer → Page content.
//
//  type: "text" | "textarea" | "link" | "image" | "select"
//  btn:  true  = this is a button label (also listed on the "All buttons" tab)
//  from: for images/text whose normal value lives in the Site settings
//        (e.g. "images.hero") — used as the default until it is edited here.
//
// In headings, put *stars* around words to make them italic and press Enter
// for a new line.
//
// To make a new piece of text editable: add one line here and use c("your.key")
// in the component.

const t = (key, label, def = "", o = {}) => ({ key, label, type: "text", def, ...o });
const ta = (key, label, def = "", o = {}) => ({ key, label, type: "textarea", def, ...o });
const bt = (key, label, def = "", o = {}) => ({ key, label, type: "text", def, btn: true, ...o });
const lk = (key, label, def = "", o = {}) => ({ key, label, type: "link", def, ...o });
const im = (key, label, def = "", o = {}) => ({ key, label, type: "image", def, ...o });
const rg = (key, label, def, min, max, step, unit = "", o = {}) => ({ key, label, type: "range", def, min, max, step, unit, ...o });
const sel = (key, label, def, options, o = {}) => ({ key, label, type: "select", def, options, ...o });

export const HERO_STYLES = [
  ["dawn", "Dawn — blue to gold, orange glow"],
  ["sunrise", "Sunrise — gold left, blue right"],
  ["lagoon", "Lagoon — blue, teal and lime"],
  ["light", "Light — white with blue line-art"],
];
export const EMBLEMS = [
  ["wheel", "Wheel (segmented ring)"],
  ["rock", "Rock & sun"],
  ["hands", "Hands & cross"],
  ["stars", "Stars & speech"],
  ["play", "Play & screen"],
  ["house", "House on the rock"],
  ["book", "Open book & cross"],
];
export const MINISTRY_ICONS = [
  ["pray", "Praying hands"],
  ["globe", "Globe"],
  ["book", "Book"],
  ["music", "Music"],
  ["heart", "Heart"],
  ["chat", "Speech"],
  ["child", "Child"],
  ["star", "Star"],
  ["users", "People"],
  ["home", "Home"],
  ["screen", "Screen"],
  ["shield", "Shield"],
  ["door", "Door"],
  ["cross", "Cross"],
];

/** Photo adjustments for every hero: [key, label, default, min, max, step, unit] */
export const HERO_ADJUST = [
  ["zoom", "Size (zoom)", 100, 40, 300, 1, "%"],
  ["posX", "Move left ↔ right", 0, -60, 60, 1, "%"],
  ["posY", "Move up ↔ down", 0, -60, 60, 1, "%"],
  ["rotate", "Rotate", 0, -20, 20, 0.5, "°"],
  ["bright", "Brightness", 100, 20, 200, 1, "%"],
  ["contrast", "Contrast", 100, 20, 200, 1, "%"],
  ["sat", "Colour intensity (saturation)", 100, 0, 250, 1, "%"],
  ["warm", "Warm / sepia tone", 0, 0, 100, 1, "%"],
  ["hue", "Colour shift (hue)", 0, 0, 360, 1, "°"],
  ["gray", "Black & white", 0, 0, 100, 1, "%"],
  ["sharp", "Sharpness", 0, 0, 100, 1, "%"],
  ["blur", "Smoothness (soft blur)", 0, 0, 12, 0.5, "px"],
  ["opacity", "Opacity", 100, 20, 100, 1, "%"],
  ["fade", "Soft edge on the left (blended photos)", 28, 0, 70, 1, "%"],
];

function hero(p, { title, sub = "", b1 = "", b1l = "", style, emblem, image, emblemText = "", focus = "50% 25%" }) {
  return {
    id: "hero",
    label: "Hero (top of page)",
    fields: [
      ta(`${p}.hero.title`, "Big title", title, { rows: 2 }),
      ta(`${p}.hero.sub`, "Line under the title (shown in capitals)", sub, { rows: 2 }),
      bt(`${p}.hero.b1`, "Button text (empty = hidden)", b1),
      lk(`${p}.hero.b1l`, "Button link", b1l),
      im(`${p}.hero.image`, "Hero photo (a transparent PNG/WebP cut-out looks best)", image),
      sel(`${p}.hero.mode`, "Photo style", "auto", [
        ["auto", "Automatic (cut-out if PNG/WebP, otherwise blended)"],
        ["cutout", "Cut-out person standing on the gradient"],
        ["blend", "Photo faded into the gradient"],
      ]),
      t(`${p}.hero.focus`, "Photo focus point (e.g. 50% 25%)", focus),
      sel(`${p}.hero.style`, "Gradient style", style, HERO_STYLES),
      sel(`${p}.hero.emblem`, "Rotating emblem", emblem, EMBLEMS),
      t(`${p}.hero.emblemText`, "Text in the middle of the emblem (wheel only)", emblemText),
      ...HERO_ADJUST.map(([k, label, def, min, max, step, unit]) => rg(`${p}.hero.${k}`, label, def, min, max, step, unit)),
      sel(`${p}.hero.flip`, "Mirror the photo (flip left ↔ right)", "no", [["no", "No"], ["yes", "Yes"]]),
    ],
  };
}

const items = (prefix, n, def) =>
  Array.from({ length: n }, (_, i) => [
    t(`${prefix}.${i + 1}.t`, `Item ${i + 1} — title`, def[i][0]),
    ta(`${prefix}.${i + 1}.d`, `Item ${i + 1} — text`, def[i][1], { rows: 3 }),
  ]).flat();

/* ------------------------------------------------------------------ values */
const VALUES = [
  ["Prayer & Intercession", "Seen as our primary responsibility for the local church, our immediate community, city, nation, missions, the body of Christ and pressing global issues."],
  ["Evangelism & Missions", "Our response to the great commission — mobilizing every member to be a soul winner, training and equipping them with the materials and tools they need to reach out."],
  ["Discipleship", "Our means of transforming all members to be like our Lord Jesus Christ, pursued through scholastic and interactive Bible studies, retreats and leadership training."],
  ["Worship", "Expressed first through contemporary music of both African and Western origin. Worship is also expressed through our offerings and sacrificial giving to the Lord."],
  ["The Word of God", "The Word of God is our final arbiter in all that we do."],
  ["Family", "The bedrock of all our relationships with God and with our immediate society. Extra attention is given so that every family represented reflects a model home to society at large."],
  ["Welfare", "The welfare of every member and of the rejected ones in society is one sacred expectation of the Lord from us."],
];
export const VALUE_ICONS = ["pray", "globe", "book", "music", "cross", "home", "heart"];

const STANDARD = [
  "Soundly born again, with full knowledge of the importance of salvation.",
  "Baptized by immersion in water.",
  "Baptized in the Holy Spirit with the evidence of speaking in tongues.",
  "Committed as a steward to a department in the church.",
  "Committed to the workers' meeting and the mid-week service.",
  "Committed to paying tithes and meeting other financial demands in the church.",
  "Committed to the core values of Petra Ministries.",
  "Understands the Petra vision and mission statement.",
  "Has gone through the Foundational Faith Class.",
];

export const PAGES = [
  {
    id: "global",
    label: "Site-wide (header, menu, footer)",
    sections: [
      {
        id: "brand",
        label: "Brand & social links",
        fields: [
          t("brand.main", "Logo word (big)", "Petra"),
          t("brand.sub", "Logo word (small, under it)", "Ministries Int’l"),
          lk("social.instagram", "Instagram link", "#"),
          lk("social.facebook", "Facebook link", "#"),
          lk("social.youtube", "YouTube link", "#"),
        ],
      },
      {
        id: "menu",
        label: "Menu (the toggle)",
        fields: [
          t("nav.watch", "Menu: Watch", "Watch"),
          t("nav.events", "Menu: Events", "Events"),
          t("nav.ministries", "Menu: Ministries", "Ministries"),
          t("nav.who", "Menu: Who We Are", "Who We Are"),
          t("nav.phrase.default", "Big italic phrase (default)", "find your place in the house"),
          t("nav.phrase.watch", "Big italic phrase — Watch", "hear the word that builds"),
          t("nav.phrase.events", "Big italic phrase — Events", "gather with us"),
          t("nav.phrase.ministries", "Big italic phrase — Ministries", "we’re better together."),
          t("nav.phrase.who", "Big italic phrase — Who We Are", "know the rock we stand on"),
          t("nav.q1", "Side link 1 — label", "Prayer"),
          lk("nav.q1l", "Side link 1 — link", "/connect#prayer"),
          t("nav.q2", "Side link 2 — label", "Serve"),
          lk("nav.q2l", "Side link 2 — link", "/ministries"),
          t("nav.q3", "Side link 3 — label", "Updates"),
          lk("nav.q3l", "Side link 3 — link", "/events"),
          t("nav.q4", "Side link 4 — label", "Give"),
          lk("nav.q4l", "Side link 4 — link", "/connect#give"),
          bt("nav.cta", "Menu button", "Plan Your Visit"),
          lk("nav.ctal", "Menu button link", "/connect"),
          t("nav.searchPh", "Search box placeholder", "Search sermons, events, ministries…"),
        ],
      },
      {
        id: "footer",
        label: "Footer",
        fields: [
          ta("foot.heading", "Big question", "Ready for your next step?", { rows: 2 }),
          t("foot.email", "Email", "info@petramin.org"),
          t("foot.phone", "Phone", ""),
          ta("foot.address", "Address", "Ibadan, Nigeria", { rows: 2 }),
          t("foot.a1", "Link 1", "Prayer Requests"),
          lk("foot.a1l", "Link 1 URL", "/connect#prayer"),
          t("foot.a2", "Link 2", "Give"),
          lk("foot.a2l", "Link 2 URL", "/connect#give"),
          t("foot.a3", "Link 3", "Watch Online"),
          lk("foot.a3l", "Link 3 URL", "/watch"),
          t("foot.a4", "Link 4", "Join a Ministry"),
          lk("foot.a4l", "Link 4 URL", "/ministries"),
          t("foot.copy", "Copyright line", "Petra Ministries International Inc."),
          t("foot.tag", "Church-arm line", "Church arm: Dayspring Christian Center"),
        ],
      },
      {
        id: "newsletter",
        label: "Newsletter sign-up (in the footer)",
        fields: [
          t("news.title", "Heading", "Stay in the loop"),
          ta("news.text", "Text", "Get updates on services, events and new messages.", { rows: 2 }),
          t("news.ph1", "First-name placeholder", "First name"),
          t("news.ph2", "Email placeholder", "Email address"),
          bt("news.btn", "Button text", "Subscribe"),
          t("news.ok", "Thank-you message", "Thank you — you're on the list."),
        ],
      },
    ],
  },

  /* ================================================================ HOME */
  {
    id: "home",
    label: "Home",
    sections: [
      hero("home", {
        title: "A people built on the Rock.",
        b1: "Plan Your Visit",
        b1l: "/connect",
        style: "dawn",
        emblem: "wheel",
        emblemText: "Christ\nour Rock",
        image: "https://images.unsplash.com/photo-1507152832244-10d45c7eda57?auto=format&fit=crop&w=1800&q=85",
        focus: "50% 20%",
      }),
      {
        id: "welcome",
        label: "Who we are (statement)",
        fields: [
          t("wel.label", "Small label", "Who we are"),
          ta("wel.heading", "Statement", "We exist to raise *committed saints* who are role models and change agents in every area of life.", { rows: 3 }),
          ta("wel.text", "Mission paragraph", "Petra Ministry exists to raise a community of committed saints, who are role models and change agents in all areas of life through the principles of the word of God in bringing the lost to the saving knowledge of Christ.", { rows: 4 }),
          bt("wel.btn", "Button text", "Our story"),
          lk("wel.btnl", "Button link", "/about"),
          bt("wel.btn2", "Second link text", "What we believe"),
          lk("wel.btn2l", "Second link", "/about#believe"),
        ],
      },
      {
        id: "experience",
        label: "Find your place (4 columns)",
        fields: [
          t("exp.heading", "Heading", "Find your place at Petra"),
          ta("exp.sub", "Sub-heading", "However you want to take part — in person, online or in prayer — there is a way for you to belong.", { rows: 2 }),
          t("exp.1.t", "Column 1 — title", "Worship with us"),
          ta("exp.1.d", "Column 1 — text", "Join Dayspring Christian Center, the church arm of Petra Ministries, for worship, the Word and fellowship.", { rows: 3 }),
          t("exp.1.b", "Column 1 — link text", "Plan your visit"),
          lk("exp.1.l", "Column 1 — link", "/connect"),
          t("exp.2.t", "Column 2 — title", "Watch online"),
          ta("exp.2.d", "Column 2 — text", "Catch up on sermons, teachings, audio and articles whenever and wherever you are.", { rows: 3 }),
          t("exp.2.b", "Column 2 — link text", "Watch now"),
          lk("exp.2.l", "Column 2 — link", "/watch"),
          t("exp.3.t", "Column 3 — title", "Join a ministry"),
          ta("exp.3.d", "Column 3 — text", "From children to couples, music to media — find a department where you can serve and grow.", { rows: 3 }),
          t("exp.3.b", "Column 3 — link text", "Explore ministries"),
          lk("exp.3.l", "Column 3 — link", "/ministries"),
          t("exp.4.t", "Column 4 — title", "Pray with us"),
          ta("exp.4.d", "Column 4 — text", "Prayer and intercession are our primary responsibility. Send us your request and we will stand with you.", { rows: 3 }),
          t("exp.4.b", "Column 4 — link text", "Send a request"),
          lk("exp.4.l", "Column 4 — link", "/connect#prayer"),
        ],
      },
      {
        id: "rock",
        label: "Built on the Rock",
        fields: [
          t("rock.label", "Small label", "Our name"),
          ta("rock.heading", "Heading", "Built on the *Rock*", { rows: 2 }),
          ta("rock.text", "Text", "Petra means rock. It describes who we are called to be, and why we act as we do: a people who hear the words of Jesus and put them into practice — building lives, families and a church that stand.", { rows: 5 }),
          t("rock.verse", "Scripture reference", "Matthew 7:24–27"),
          bt("rock.btn", "Button text", "Why Petra"),
          lk("rock.btnl", "Button link", "/about#name"),
          bt("rock.btn2", "Second link text", "Make a commitment"),
          lk("rock.btn2l", "Second link", "/connect"),
        ],
      },
      {
        id: "values",
        label: "What we're about (carousel)",
        fields: [
          t("hval.heading", "Heading", "What we’re about"),
          ta("hval.sub", "Sub-heading", "Seven core values shape everything we do — from the way we pray to the way we care for one another.", { rows: 2 }),
          bt("hval.btn", "Button text", "Read what we believe"),
        ],
      },
      {
        id: "family",
        label: "A place for you and your family (coloured tiles)",
        fields: [
          t("fam.heading", "Heading", "A place for you and your family"),
          ta("fam.sub", "Sub-heading", "Join a fellowship, serve in a department, and discover ways for your whole household to grow in faith.", { rows: 2 }),
          t("fam.1.k", "Tile 1 — small label", "Children"),
          t("fam.1.t", "Tile 1 — heading", "Raising little ones in the Word."),
          lk("fam.1.l", "Tile 1 — link", "/ministries#families"),
          t("fam.2.k", "Tile 2 — small label", "Youth & Teenagers"),
          t("fam.2.t", "Tile 2 — heading", "Growing a generation that stands firm."),
          lk("fam.2.l", "Tile 2 — link", "/ministries#families"),
          t("fam.3.k", "Tile 3 — small label", "Couples & Marriage"),
          t("fam.3.t", "Tile 3 — heading", "Building model homes."),
          lk("fam.3.l", "Tile 3 — link", "/ministries#families"),
          t("fam.4.k", "Tile 4 — small label", "Women & Men"),
          t("fam.4.t", "Tile 4 — heading", "Brothers and sisters, growing together."),
          lk("fam.4.l", "Tile 4 — link", "/ministries#families"),
          t("fam.5.k", "Tile 5 — small label", "Music"),
          t("fam.5.t", "Tile 5 — heading", "Creating an atmosphere of worship."),
          lk("fam.5.l", "Tile 5 — link", "/ministries#worship"),
          bt("fam.btn", "Tile button text", "Learn more"),
          bt("fam.all", "All-ministries button", "See all ministries"),
        ],
      },
      {
        id: "latest",
        label: "Watch the latest message",
        fields: [
          t("lat.label", "Small label", "Latest message"),
          t("lat.heading", "Heading", "Watch the latest message"),
          bt("lat.btn", "Button text", "Watch all messages"),
          t("lat.empty", "Text when no video yet", "New messages are coming soon."),
        ],
      },
      {
        id: "events",
        label: "What we're excited about (events)",
        fields: [
          t("exc.heading", "Heading", "What’s coming up"),
          ta("exc.sub", "Sub-heading", "There is always something happening at Petra. Check out these highlights.", { rows: 2 }),
          bt("exc.btn", "Button text", "All events"),
          bt("exc.more", "Card link text", "Learn more"),
        ],
      },
      {
        id: "involve",
        label: "How to get involved (3 photo cards)",
        fields: [
          t("inv.heading", "Heading", "How to get involved"),
          ta("inv.sub", "Sub-heading", "See how God can use your gifts to make an eternal impact.", { rows: 2 }),
          t("inv.1.t", "Card 1 — title", "Intercede"),
          ta("inv.1.d", "Card 1 — text", "Stand in the gap for our church, city, nation and the world.", { rows: 2 }),
          lk("inv.1.l", "Card 1 — link", "/ministries#word"),
          im("inv.1.i", "Card 1 — photo", "/images/intercession.jpg"),
          t("inv.2.t", "Card 2 — title", "Serve"),
          ta("inv.2.d", "Card 2 — text", "Commit as a steward to a department and use your gifts.", { rows: 2 }),
          lk("inv.2.l", "Card 2 — link", "/ministries"),
          im("inv.2.i", "Card 2 — photo", "/images/media.jpg"),
          t("inv.3.t", "Card 3 — title", "Go"),
          ta("inv.3.d", "Card 3 — text", "Be equipped as a soul winner and join our outreach and missions.", { rows: 2 }),
          lk("inv.3.l", "Card 3 — link", "/ministries#reach"),
          im("inv.3.i", "Card 3 — photo", "/images/go.jpg"),
          bt("inv.btn", "Card button text", "Learn more"),
        ],
      },
    ],
  },

  /* =============================================================== ABOUT */
  {
    id: "about",
    label: "About Us",
    sections: [
      hero("about", {
        title: "Who We Are",
        sub: "A community of committed saints, built on the Rock",
        style: "sunrise",
        emblem: "rock",
        image: "https://images.unsplash.com/photo-1598956066123-a6f006500ca4?auto=format&fit=crop&w=1800&q=85",
        focus: "50% 22%",
      }),
      {
        id: "index",
        label: "Side index (the sticky list on the right)",
        fields: [
          t("ab.i.story", "Our story", "Our story"),
          t("ab.i.name", "Our name", "Why Petra"),
          t("ab.i.mission", "Mission & vision", "Mission & vision"),
          t("ab.i.believe", "What we believe", "What we believe"),
          t("ab.i.leadership", "Leadership", "Leadership"),
          t("ab.i.pastors", "Founding pastors", "Founding pastors"),
          t("ab.i.standard", "Membership", "Membership"),
          t("ab.i.visit", "Visit", "Visit us"),
        ],
      },
      {
        id: "story",
        label: "Our story",
        fields: [
          t("story.label", "Small label", "Our story"),
          ta("story.heading", "Heading", "How Petra *began*", { rows: 2 }),
          ta("story.p1", "Paragraph 1", "Petra Ministries International — formerly Heirs of Righteousness Ministries — began on Sunday, 9th January 2000, inside Fina-Brown Hotel, opposite the main gate of Adeoyo State Hospital.", { rows: 4 }),
          ta("story.p2", "Paragraph 2", "The church arm of the ministry is Dayspring Christian Center, a name drawn from Luke 1:78 — the dayspring from on high that has visited us.", { rows: 4 }),
          ta("story.p3", "Paragraph 3", "The ministry was founded by Pastor Chris Sola Mene and Pastor Temitope Mene.", { rows: 3 }),
          im("story.image", "Photo", "/images/congregation.jpg"),
          t("fact.1.n", "Fact 1 — big text", "9 Jan 2000"),
          t("fact.1.l", "Fact 1 — label", "The day we began"),
          t("fact.2.n", "Fact 2 — big text", "Dayspring"),
          t("fact.2.l", "Fact 2 — label", "Our church arm"),
          t("fact.3.n", "Fact 3 — big text", "7"),
          t("fact.3.l", "Fact 3 — label", "Core values"),
          t("fact.4.n", "Fact 4 — big text", "20"),
          t("fact.4.l", "Fact 4 — label", "Ministries & departments"),
        ],
      },
      {
        id: "name",
        label: "Why Petra (the name)",
        fields: [
          t("name.label", "Small label", "Our name"),
          ta("name.heading", "Heading", "Petra means *Rock*", { rows: 2 }),
          ta("name.text", "Text", "The name tells people who we are called to be and why we act the way we do. A rock is firm, patient and dependable — and so is the Christ on whom we build.", { rows: 4 }),
          t("name.v1.r", "Verse 1 — reference", "Matthew 16:18"),
          ta("name.v1.t", "Verse 1 — text", "…upon this rock I will build my church; and the gates of hell shall not prevail against it.", { rows: 3 }),
          t("name.v1.c", "Verse 1 — caption", "Who we are called to be"),
          t("name.v2.r", "Verse 2 — reference", "Matthew 7:24–25"),
          ta("name.v2.t", "Verse 2 — text", "Therefore whosoever heareth these sayings of mine, and doeth them, I will liken him unto a wise man, which built his house upon a rock.", { rows: 3 }),
          t("name.v2.c", "Verse 2 — caption", "Why we act as we do"),
          t("name.v3.r", "Verse 3 — reference", "Luke 1:78"),
          ta("name.v3.t", "Verse 3 — text", "Through the tender mercy of our God; whereby the dayspring from on high hath visited us.", { rows: 3 }),
          t("name.v3.c", "Verse 3 — caption", "Where Dayspring comes from"),
        ],
      },
      {
        id: "mission",
        label: "Mission & vision",
        fields: [
          t("mv.mh", "Mission heading", "Our *mission*"),
          ta("mv.mt", "Mission text", "To raise a community of committed saints, who are role models and change agents in all areas of life through the principles of the word of God in bringing the lost to the saving knowledge of Christ.", { rows: 5 }),
          t("mv.vh", "Vision heading", "Our *vision*"),
          ta("mv.vt", "Vision text", "That every member will be Christlike and fulfil their divine mandate, individually and corporately, as a church sent to the world.", { rows: 4 }),
        ],
      },
      {
        id: "believe",
        label: "What we believe (the 7 core values)",
        fields: [
          t("bel.label", "Small label", "Our core values"),
          t("bel.heading", "Heading", "What we believe"),
          ta("bel.intro", "Intro", "Our core values are seen in the following areas. They are the things we hold to, pray about and build our community around.", { rows: 3 }),
          ...items("bel", 7, VALUES),
        ],
      },
      {
        id: "leadership",
        label: "Leadership structure",
        fields: [
          t("lead.label", "Small label", "Leadership"),
          ta("lead.heading", "Heading", "How we are *led*", { rows: 2 }),
          ta("lead.intro", "Intro", "Petra is led through a clear structure that keeps the vision safe and the work moving — from the board, through the core leaders, to every department and unit.", { rows: 3 }),
          ...items("lead", 4, [
            ["Board of Trustees", "A five-man board of trustees."],
            ["Governing Council", "The core leaders: a 12-man leadership team together with the founding pastors."],
            ["Ordained Ministers", "Ministers set apart and ordained to serve the church and the wider body of Christ."],
            ["Heads of Ministries, Departments & Units", "The leaders who run every department and unit, where members serve as stewards."],
          ]),
        ],
      },
      {
        id: "pastors",
        label: "Founding pastors",
        fields: [
          t("pas.label", "Small label", "Meet our founding pastors"),
          ta("pas.heading", "Heading", "Pastor Chris Sola Mene & Pastor Temitope Mene", { rows: 2 }),
          ta("pas.text", "Text", "Pastor Chris Sola Mene and Pastor Temitope Mene are the founding pastors of Petra Ministries International and its church arm, Dayspring Christian Center — raising a community of committed saints, to be role models and change agents in every area of life.", { rows: 5 }),
          im("pas.image", "Photo", "/images/go.jpg"),
          bt("pas.btn", "Button text", "Watch a message"),
          lk("pas.btnl", "Button link", "/watch"),
        ],
      },
      {
        id: "standard",
        label: "Dayspring membership standard",
        fields: [
          t("std.label", "Small label", "Dayspring membership standard"),
          ta("std.heading", "Heading", "What it means to *belong*", { rows: 2 }),
          ta("std.intro", "Intro", "Everyone is welcome to worship with us. For those who want to become members of Dayspring Christian Center, this is the standard we walk toward together.", { rows: 3 }),
          ...STANDARD.map((s, i) => ta(`std.${i + 1}`, `Standard ${i + 1}`, s, { rows: 2 })),
        ],
      },
      {
        id: "visit",
        label: "Visit panel",
        fields: [
          t("visit.heading", "Heading", "Ready to plan your visit?"),
          ta("visit.text", "Text", "Make plans to worship with us this Sunday.", { rows: 2 }),
          bt("visit.btn", "Button text", "Plan your visit"),
          lk("visit.btnl", "Button link", "/connect"),
        ],
      },
    ],
  },

  /* ========================================================== MINISTRIES */
  {
    id: "ministries",
    label: "Ministries",
    sections: [
      hero("ministries", {
        title: "Ministries",
        sub: "Find where you belong and where you can serve",
        style: "lagoon",
        emblem: "hands",
        image: "https://images.unsplash.com/flagged/photo-1552997030-b4ba6de91b06?auto=format&fit=crop&w=1800&q=85",
        focus: "55% 25%",
      }),
      {
        id: "intro",
        label: "Introduction & groups",
        fields: [
          t("min.label", "Small label", "Twenty ways to belong"),
          ta("min.heading", "Heading", "Every member is a *steward*", { rows: 2 }),
          ta("min.text", "Text", "Petra Ministries is made up of ministries and departments through which members grow, serve and care for one another. Find your place below.", { rows: 3 }),
          t("min.g.word", "Group 1 name", "Word & Prayer"),
          t("min.g.reach", "Group 2 name", "Reach & Care"),
          t("min.g.worship", "Group 3 name", "Worship & Creative"),
          t("min.g.families", "Group 4 name", "Families & Fellowships"),
          t("min.g.serve", "Group 5 name", "Serve & Hospitality"),
          t("min.all", "“All” filter label", "All ministries"),
          t("min.dir", "Directory heading", "The full directory"),
          bt("min.more", "Card link text", "I want to join"),
          lk("min.morel", "Card link", "/connect"),
        ],
      },
      {
        id: "cta",
        label: "Serve panel",
        fields: [
          t("mcta.heading", "Heading", "Ready to serve?"),
          ta("mcta.text", "Text", "Every member is committed as a steward to a department in the church. Tell us where you would like to serve and we will connect you.", { rows: 3 }),
          bt("mcta.btn", "Button text", "Tell us where"),
          lk("mcta.btnl", "Button link", "/connect"),
        ],
      },
    ],
  },

  /* ============================================================== EVENTS */
  {
    id: "events",
    label: "Events",
    sections: [
      hero("events", {
        title: "Events",
        sub: "Gather, celebrate and grow with us",
        style: "dawn",
        emblem: "stars",
        image: "https://images.unsplash.com/photo-1661332222138-fc1cf23dc0a2?auto=format&fit=crop&w=1800&q=85",
        focus: "50% 20%",
      }),
      {
        id: "weekly",
        label: "Our weekly rhythm",
        fields: [
          t("wk.label", "Small label", "Every week"),
          ta("wk.heading", "Heading", "Our weekly *gatherings*", { rows: 2 }),
          ta("wk.intro", "Intro", "Join us as we gather to worship, pray and be taught the Word. Add your service days and times in Admin → Page content.", { rows: 3 }),
          t("wk.1.t", "Gathering 1 — title", "Sunday service"),
          t("wk.1.w", "Gathering 1 — day & time", "Sundays"),
          ta("wk.1.d", "Gathering 1 — text", "Worship, the Word and fellowship at Dayspring Christian Center.", { rows: 2 }),
          t("wk.2.t", "Gathering 2 — title", "Mid-week service"),
          t("wk.2.w", "Gathering 2 — day & time", "Mid-week"),
          ta("wk.2.d", "Gathering 2 — text", "A mid-week time to be taught, to pray and to be strengthened.", { rows: 2 }),
          t("wk.3.t", "Gathering 3 — title", "Workers' meeting"),
          t("wk.3.w", "Gathering 3 — day & time", "Weekly"),
          ta("wk.3.d", "Gathering 3 — text", "Where stewards and department members are equipped and aligned.", { rows: 2 }),
        ],
      },
      {
        id: "list",
        label: "Upcoming events",
        fields: [
          t("evp.label", "Small label", "Mark your calendar"),
          ta("evp.heading", "Heading", "Upcoming *events*", { rows: 2 }),
          t("evp.empty", "Text when there are none", "No events are scheduled right now — please check back soon."),
          bt("evp.btn", "Card link text", "Learn more"),
          t("evp.soon", "Text when an event has no date", "Date coming soon"),
        ],
      },
      {
        id: "visit",
        label: "Visit panel",
        fields: [
          t("evv.heading", "Heading", "New here? We saved you a seat."),
          ta("evv.text", "Text", "Tell us you are coming and we will make you feel at home.", { rows: 2 }),
          bt("evv.btn", "Button text", "Plan your visit"),
          lk("evv.btnl", "Button link", "/connect"),
        ],
      },
    ],
  },

  /* =============================================================== WATCH */
  {
    id: "watch",
    label: "Watch",
    sections: [
      hero("watch", {
        title: "Watch",
        sub: "Sermons, teachings, audio and articles",
        style: "sunrise",
        emblem: "play",
        image: "/images/watch.jpg",
        focus: "50% 30%",
      }),
      {
        id: "live",
        label: "Livestream",
        fields: [
          sel("ls.show", "Show the livestream section", "on", [["on", "Yes, show it"], ["off", "No, hide it"]]),
          sel("ls.status", "Status badge", "offline", [["live", "● Live now"], ["soon", "Starting soon"], ["offline", "Offline"]]),
          sel("ls.embed", "Watch on this page using", "none", [["none", "Nothing (only show the buttons)"], ["youtube", "YouTube"], ["facebook", "Facebook"]]),
          t("ls.title", "Heading", "Join us live"),
          ta("ls.text", "Text", "Worship with us from wherever you are. Watch right here on this page, or open the stream on YouTube or Facebook.", { rows: 3 }),
          t("ls.schedule", "Service time shown under the text", "Sundays — add your service time here"),
          lk("ls.yt", "YouTube live or video link (shown on this page)", "", {}),
          t("ls.ytChannel", "YouTube channel ID (optional — shows whatever you are streaming live)", ""),
          lk("ls.fb", "Facebook live or video link (shown on this page)", ""),
          lk("ls.ytPage", "“Watch on YouTube” button goes to", ""),
          lk("ls.fbPage", "“Watch on Facebook” button goes to", ""),
          bt("ls.btnYt", "YouTube button text", "Watch on YouTube"),
          bt("ls.btnFb", "Facebook button text", "Watch on Facebook"),
          t("ls.badgeLive", "Badge: live", "Live now"),
          t("ls.badgeSoon", "Badge: starting soon", "Starting soon"),
          t("ls.badgeOff", "Badge: offline", "Not live right now"),
          t("ls.offText", "Message when offline", "We are not live at the moment. Watch a past message below, or join us at the next service."),
          t("ls.past", "Heading for past messages", "Past sermons & livestreams"),
          t("ls.catAll", "Filter: all", "All"),
          t("ls.catSermon", "Filter: sermons", "Sermons"),
          t("ls.catLive", "Filter: livestream replays", "Livestream replays"),
        ],
      },
      {
        id: "headings",
        label: "Section headings & buttons",
        fields: [
          t("w.latest", "Featured heading", "Watch the latest message"),
          t("w.tabAll", "Tab: everything", "Everything"),
          t("w.tabLive", "Tab: livestream", "Livestream"),
          t("w.tabVideos", "Tab: videos", "Past messages"),
          t("w.tabAudio", "Tab: audio", "Audio"),
          t("w.tabPodcast", "Tab: podcast", "Podcast"),
          t("w.tabArticles", "Tab: articles", "Articles"),
          t("w.videos", "Videos heading", "Messages & videos"),
          t("w.audio", "Audio heading", "Audio"),
          t("w.podcast", "Podcast heading", "Podcast"),
          t("w.articles", "Articles heading", "Articles"),
          bt("w.moreVideos", "Videos: “view all” button", "View all messages"),
          bt("w.moreAudio", "Audio: “view all” button", "View all audio"),
          bt("w.morePodcast", "Podcast: “view all” button", "View all episodes"),
          bt("w.moreArticles", "Articles: “view all” button", "View all articles"),
          bt("w.less", "“Show less” button", "Show less"),
          t("w.empty", "Text when a section is empty", "Nothing here yet — check back soon."),
        ],
      },
    ],
  },

  /* ============================================================ CONNECT */
  {
    id: "connect",
    label: "Connect & Visit",
    sections: [
      hero("connect", {
        title: "Plan Your Visit",
        sub: "We would love to meet you",
        style: "lagoon",
        emblem: "house",
        image: "/images/connect.jpg",
        focus: "50% 25%",
      }),
      {
        id: "info",
        label: "Visit details",
        fields: [
          t("cn.label", "Small label", "Come as you are"),
          ta("cn.heading", "Heading", "We’ll *save you a seat*", { rows: 2 }),
          ta("cn.text", "Text", "Whether it is your first time or your hundredth, there is a place for you at Dayspring Christian Center.", { rows: 3 }),
          t("cn.a.t", "Detail 1 — title", "Where"),
          ta("cn.a.d", "Detail 1 — text", "Ibadan, Nigeria. Add the full address of the church here.", { rows: 2 }),
          t("cn.b.t", "Detail 2 — title", "When"),
          ta("cn.b.d", "Detail 2 — text", "Sundays and mid-week. Add your service times here.", { rows: 2 }),
          t("cn.c.t", "Detail 3 — title", "Contact"),
          ta("cn.c.d", "Detail 3 — text", "info@petramin.org", { rows: 2 }),
        ],
      },
      {
        id: "form",
        label: "Message & prayer form",
        fields: [
          t("contact.label", "Small label", "Prayer & enquiries"),
          t("contact.heading", "Heading", "*Send* us a message"),
          ta("contact.text", "Text", "Send a prayer request, ask a question or tell us you are visiting. Prayer and intercession are our primary responsibility.", { rows: 3 }),
          bt("contact.btn", "Button text", "Send message"),
          t("contact.ok", "Success message", "Thank you — your message has been sent."),
        ],
      },
      {
        id: "give",
        label: "Giving",
        fields: [
          t("give.label", "Small label", "Worship through giving"),
          t("give.heading", "Heading", "Give"),
          ta("give.text", "Text", "Worship is also expressed through our offerings and sacrificial giving to the Lord. Add your account details or a giving link below.", { rows: 3 }),
          bt("give.btn", "Button text (empty = hidden)", ""),
          lk("give.btnl", "Button link", ""),
        ],
      },
    ],
  },
];

/* ---- lookups ---------------------------------------------------------- */
export const FIELDS = {};
for (const p of PAGES) for (const s of p.sections) for (const f of s.fields) FIELDS[f.key] = f;

const dig = (obj, path) => path.split(".").reduce((o, k) => (o == null ? undefined : o[k]), obj);

/** The value a field has when nothing has been edited. */
export function defaultFor(key, settings) {
  const f = FIELDS[key];
  if (!f) return "";
  if (f.from) {
    const v = dig(settings, f.from);
    if (v !== undefined && v !== null && v !== "") return v;
  }
  return f.def ?? "";
}

/** Edited value if there is one, otherwise the default. */
export function contentValue(key, settings) {
  const v = settings?.content?.[key];
  return v !== undefined ? v : defaultFor(key, settings);
}

/* ---- theme ------------------------------------------------------------ */
export const THEME_DEFAULTS = {
  primary: "#07305a",
  onPrimary: "#ffffff",
  secondary: "#ffffff",
  onSecondary: "#0a4a86",
  tertiary: "#f5c331",
  quaternary: "#1fc8c5",
  surface: "#eef7fb",
  ink: "#0a4a86",
  body: "#3d4c5f",
  gradBlue: "#0a5fb0",
  gradTeal: "#27d3cf",
  gradOrange: "#f68b5b",
  gradGold: "#ffc21c",
  gradGreen: "#8bd13a",
  waveA: "#2aa7a0",
  waveB: "#5b3f8f",
  waveC: "#1f5fa8",
  buttonBg: "#005b96",
  buttonText: "#ffffff",
  buttonAltBg: "#ffffff",
  buttonAltText: "#0a4a86",
  buttonRadius: "999px",
  cardRadius: "22px",
  waves: "on",
};

export const THEME_VARS = {
  primary: "--c-primary",
  onPrimary: "--c-on-primary",
  secondary: "--c-secondary",
  onSecondary: "--c-on-secondary",
  tertiary: "--c-tertiary",
  quaternary: "--c-quaternary",
  surface: "--c-surface",
  ink: "--c-ink",
  body: "--c-body",
  gradBlue: "--g-blue",
  gradTeal: "--g-teal",
  gradOrange: "--g-orange",
  gradGold: "--g-gold",
  gradGreen: "--g-green",
  waveA: "--w-a",
  waveB: "--w-b",
  waveC: "--w-c",
  buttonBg: "--btn-bg",
  buttonText: "--btn-text",
  buttonAltBg: "--btn-alt-bg",
  buttonAltText: "--btn-alt-text",
  buttonRadius: "--btn-radius",
  cardRadius: "--card-radius",
};
