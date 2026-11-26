// Default content. The server seeds its database with this the first time it
// runs, and the front end falls back to it when the API cannot be reached.

import { THEME_DEFAULTS } from "./content.js";

export const defaultSettings = {
  // colours + button style (Admin → Developer → Theme & buttons)
  theme: { ...THEME_DEFAULTS },
  // edited texts/images (Admin → Developer → Page content). Empty = defaults.
  content: {},
  siteName: "Petra Ministries International",
  logoUrl: "",
  images: {
    // shown behind the footer call-to-action (optional)
    footer: "",
    gallery: [],
  },
  popup: {
    enabled: false,
    image: "",
    title: "You are *welcome* at Petra",
    subtitle: "Join us for worship, the Word and fellowship at Dayspring Christian Center.",
    buttonText: "Plan your visit",
    buttonLink: "/connect",
    delay: 1200,
    // "everyPage" = opens on every page load / page change
    // "session"   = opens once, then stays closed until the browser is closed
    frequency: "session",
  },
};

const today = new Date().toISOString().slice(0, 10);

// group: word | reach | worship | families | serve
const M = (order, title, group, icon, description, image = "") => ({
  order,
  title,
  group,
  icon,
  description,
  image,
  status: "published",
});

export const defaultContent = {
  ministries: [
    M(1, "Intercessory", "word", "pray", "Prayer and intercession are our primary responsibility — for the local church, our community, city, nation and the world. The intercessory team stands in the gap.", "/images/intercession-3.jpg"),
    M(2, "Foundational Faith Class", "word", "door", "The first step for new believers and new members: the foundations of the Christian faith and of life at Petra. It is part of the Dayspring membership standard.", "/images/teaching.jpg"),
    M(3, "School of the Word", "word", "book", "Scholastic and interactive Bible study through which every member is built up and discipled to become like the Lord Jesus Christ.", "/images/speaks-2.jpg"),
    M(4, "Evangelism & Missions", "reach", "globe", "Our response to the great commission: mobilizing every member to be a soul winner, equipped with the tools and training to reach out.", "/images/go-2.jpg"),
    M(5, "Counseling & Follow-up", "reach", "chat", "Caring for new believers and visitors, and walking with members who need a listening ear, prayer and godly counsel.", ""),
    M(6, "Welfare", "reach", "heart", "The welfare of every member and of the rejected ones in society is a sacred expectation of the Lord. This department puts compassion into action.", "/images/adult.jpg"),
    M(7, "Music", "worship", "music", "Leading the church in contemporary worship of both African and Western origin — creating an atmosphere where people encounter God.", "/images/voices-2.jpg"),
    M(8, "Media", "worship", "screen", "Capturing and sharing the messages, moments and ministry of Petra through photography, video, audio and online platforms.", "/images/media.jpg"),
    M(9, "Technical", "worship", "star", "Sound, lighting, projection and all the technical work that lets the Word and worship be heard and seen clearly.", ""),
    M(10, "Children", "families", "child", "A safe and joyful place where children learn the Word of God and grow in faith at their own level.", "/images/children.jpg"),
    M(11, "Teenagers", "families", "star", "Helping teenagers know who they are in Christ and stand firm through the questions and pressures of their age.", "/images/children-2.jpg"),
    M(12, "Youth Fellowship", "families", "users", "Young people building friendships, purpose and a strong walk with God together.", "/images/young-adult.jpg"),
    M(13, "Couples' Fellowship", "families", "home", "Encouraging couples to build model homes that reflect the love and order of God to the society around them.", "/images/couples.jpg"),
    M(14, "Marriage Committee", "families", "heart", "Supporting those preparing for marriage and those already married, so that every marriage is built on the Rock.", ""),
    M(15, "Women Fellowship", "families", "users", "A community of women growing in faith, friendship and service.", "/images/guests.jpg"),
    M(16, "Men’s Fellowship", "families", "shield", "Men building character, brotherhood and leadership in the home, the church and the workplace.", ""),
    M(17, "Sanctuary", "serve", "home", "Preparing and caring for the place of worship so that it is ready, orderly and welcoming every time we gather.", "/images/hall.jpg"),
    M(18, "Ushering", "serve", "door", "The first smile people meet. Ushers welcome, seat and guide worshippers with warmth and order.", ""),
    M(19, "Protocol", "serve", "shield", "Hosting guests and ministers and making sure the programme flows with honour and excellence.", ""),
    M(20, "Premises (Security & Cleaning)", "serve", "shield", "Keeping the church premises safe, clean and in good order for every service and event.", ""),
  ],
  articles: [
    {
      title: "Why we are called Petra",
      excerpt: "Petra means rock. Here is what that name says about who we are and why we act the way we do.",
      body:
        "Petra means Rock. It is a name we received from the words of Jesus in Matthew 16:18, and it describes who we are called to be.\n\n## Who we are called to be\nA church built on Christ, patient and dependable, standing firm when the storms come.\n\n## Why we act as we do\nIn Matthew 7:24–27 Jesus describes the wise builder who hears His words and does them. That is the reason behind everything we do — we do not only hear the Word, we build our lives, our families and our church on it.",
      cover: "/images/teaching.jpg",
      videoUrl: "",
      gallery: [],
      date: today,
      status: "published",
    },
    {
      title: "Welcome to Petra Ministries International",
      excerpt: "How we began, what we hold to, and how you can be part of what God is doing.",
      body:
        "Petra Ministries International, formerly Heirs of Righteousness Ministries, began on Sunday, 9th January 2000, inside Fina-Brown Hotel, opposite the main gate of Adeoyo State Hospital.\n\nOur church arm is Dayspring Christian Center (Luke 1:78).\n\n## What we exist to do\nWe exist to raise a community of committed saints, who are role models and change agents in all areas of life through the principles of the word of God in bringing the lost to the saving knowledge of Christ.\n\n## Our core values\n- Prayer & intercession\n- Evangelism & missions\n- Discipleship\n- Worship\n- The Word of God\n- Family\n- Welfare",
      cover: "/images/congregation.jpg",
      videoUrl: "",
      gallery: [],
      date: today,
      status: "published",
    },
  ],
  podcasts: [],
  videos: [],
  audio: [],
  events: [
    {
      title: "Joined Together",
      date: "",
      when: "Date to be announced",
      place: "",
      description: "A gathering of the Petra family. Edit this event (or add your own) in Admin → Events, and set the real date, place and photo.",
      image: "/images/events.jpg",
      image2: "",
      badge: "",
      link: "/connect",
      status: "published",
    },
  ],
};
