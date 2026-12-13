/*
  ADD NEW ACHIEVEMENTS HERE
  1. Put the photo in the "images" folder.
  2. Copy one block below, paste it at the TOP of its group, and change the text.
  3. "group" must be exactly "Science and innovation" or "Sports".
*/
const ACHIEVEMENTS = [
  {
    group: "Sports",
    year: "2026",
    title: "Volleyball Champion and Badminton Runners-up",
    place: "Annual Sports Week 2026, Jamalpur Medical College, Batch 10",
    text: "Led the batch to the volleyball title and finished second in the badminton category.",
    images: [
      { src: "images/sports-2026-trophies.jpg", alt: "Volleyball champion trophy, badminton runners-up trophy and gold medal from Sports Week 2026" },
      { src: "images/whitecoat-trophies.jpg", alt: "Abdullah Al Rakin holding the Sports Week 2026 trophies in his white coat" }
    ]
  },
  {
    group: "Sports",
    year: "2025",
    title: "Best Volleyball Player",
    place: "Annual Sports Week 2025, Jamalpur Medical College, Batch 10",
    text: "Named best volleyball player of the tournament. The same week also brought the football runners-up and volleyball champion awards.",
    images: [
      { src: "images/best-volleyball-player-2025.jpg", alt: "Best Volleyball Player trophy, Annual Sports Week 2025" },
      { src: "images/boishakh-trophies.jpg", alt: "Abdullah Al Rakin with three Sports Week trophies and medals" },
      { src: "images/medals-football-volleyball.jpg", alt: "Silver football runners-up medal and gold volleyball champion medal" }
    ]
  },
  {
    group: "Science and innovation",
    year: "2021",
    title: "IEEE YESIST12 Global Final: Junior Einstein Runner-up",
    place: "IEEE Region 10 Humanitarian Technology Conference, hosted by IEEE Bangalore Section",
    text: "Represented Team Rakin at the global final and received the Second Runner-up certificate in the Innovation Challenge Track.",
    images: [
      { src: "images/yesist12-runnerup.jpg", alt: "IEEE YESIST12 Global Final 2021 Junior Einstein Runner Up announcement for Team Rakin" },
      { src: "images/cert-ieee-appreciation.jpg", alt: "IEEE Certificate of Appreciation, Second Runner Up, Innovation Challenge Track" }
    ]
  },
  {
    group: "Science and innovation",
    year: "2020",
    title: "1st place, Project Presentation (Junior Group)",
    place: "41st National Science and Technology Week, Mymensingh District Administration",
    text: "Won first place in the online project presentation competition while in Class 10 at Mymensingh Zilla School, and received the award on stage.",
    images: [
      { src: "images/science-week-award.jpg", alt: "Receiving the award at the National Science and Technology Week ceremony in Mymensingh" },
      { src: "images/cert-science-week-2020.jpg", alt: "Certificate from the District Administrator's Office, Mymensingh, for first place" }
    ]
  },
  {
    group: "Science and innovation",
    year: "2019",
    title: "Science Fair and Olympiad Certificate",
    place: "41st National Science and Technology Week, Mymensingh Sadar Upazila",
    text: "Took part in the upazila science fair, science olympiad and science quiz for Mymensingh Zilla School, junior group.",
    images: [
      { src: "images/cert-upazila-2019.jpg", alt: "Upazila science week certificate, 2019" }
    ]
  }
];

const PROJECTS = [
  {
    tag: "University competition",
    title: "IV Guardian",
    text: "An ESP32 monitor that weighs the IV bag, counts drips and warns nurses with lights and a buzzer. A Wi-Fi dashboard shows every bed at once.",
    parts: ["ESP32", "Load cell + HX711", "IR drip sensor", "OLED", "Buzzer"]
  },
  {
    tag: "2021 · Home build",
    title: "Water tank overflow alarm",
    text: "An alarm for our rooftop water tank that sounds when the water reaches the top, so no more wasted water or wet roofs.",
    parts: ["Float sensor", "Alarm", "Rooftop install"]
  },
  {
    tag: "Creative",
    title: "Animated story video",
    text: "A short animated story that tells the tank alarm project in a friendly cartoon style, made with AI-generated scenes and edited in CapCut.",
    parts: ["Google Flow", "CapCut", "FlipaClip"]
  }
];
