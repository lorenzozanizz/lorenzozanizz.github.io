const articleRecommendations = [
  ["mars-explorer-nasa-space-apps.html", "Our submission for NASA Space Apps 2026: Enjoying a walk on Mars with route finding for astronauts and rovers.", "resources/marsexplorer/thumbnail.png"],
  ["irsynth.html", "Synthetic thermography in Blender: building IR-synth.", "resources/irsynth/thumbnail.png"],
  ["opneaistokes.html", "OpenAI just solved Navier-Stokes. Or did they?", "resources/openaistokes/thumbnail.webp"],
  ["llmsp300.html", "Transient representation dynamics after prediction violations in language models - upcoming", "resources/p300/thumbnail.png"],
  ["lecun.html", "An unreliable system can still be dangerous: revisiting LeCun's 2023 position", "resources/lecun/thumbnail.webp"],
  ["nasa_challenge.html", "NASA Space Apps Hackathon - upcoming", "resources/nasa/thumbnail.png"],
  ["cuhkx.html", "How we built our submission for CUHK-X Competition: Multimodal Human Action Recognition", "resources/cuhkx/thumbnail_2.png"],
  ["depth_sensor.html", "Modelling a depth sensor from a Blender scene", "resources/depth_sensor/thumbnail.png"],
  ["godel.html", "Gödel and Lean: can we discuss formal language inside a formal language?", "resources/lean/thumbnail.png"],
  ["anki_zh.html", "Building anki-zh: an Anki add-on for learning Mandarin through sentences", "resources/anki_chinese/thumbnail.png"],
  ["polysomnography.html", "Predicting sleep apnoea from EEG polysomnography with attention deep learning models", "resources/polysomno/thumbnail.jpg"],
  ["cardiac.html", "Building a nonlinear model of heart mechanics in C++ with deal.II", "resources/cardiac/thumbnail.png"],
  ["hopfield.html", "Building Hopfield Networks: reconstructing patterns and associative memory", "resources/hopfield/thumbnail.png"],
  ["itacpc.html", "ITACPC Competition 2024 | Our @PoliMI team", "resources/itacpc/thumbnail.png"],
  ["boltzmann.html", "The early generative model of restricted Boltzmann Machines and deep belief networks", "resources/boltzmann/thumbnails.png"],
  ["riverflow_1.html", "Building Riverflow, part 1: a dataflow language for weather forecasting", "resources/riverflow/thumbnail.jpg"],
  ["riverflow_2.html", "Building Riverflow, part 2: preprocessing data and training deep learning forecast models", "resources/riverflow/thumbnail.jpg"],
  ["autodiff.html", "How to code a graph-based automatic differentiation engine for neural networks in C++", "resources/autodiff/thumbnail.png"],
  ["reservoir.html", "Implementing a reservoir computer for deep unsupervised temporal embeddings in C++", "resources/reservoir/thumbnail.png"],
  ["konohen.html", "Self-organizing Kohonen Mappings for clustering and classification", "resources/konohen/thumbnail.png"],
  ["speedclimbing.html", "How we tracked speed climbers from single-camera footage with homography", "resources/sclimbing/thumbnail.png"],
  ["violajones.html", "Viola-Jones | How we used to detect faces before deep learning", "resources/violajones/thumbnail.png"],
  ["fourier.html", "A C++ guide to object-oriented Fourier transform", "resources/fourier/thumbnail.jpg"],
  ["nlpfooter.html", "A system to detect email footer lines with regexes and lightweight local NLP models", "resources/nlp/thumbnail.jpg"],
];

const articlePage = document.querySelector(".article-page > article");
if (articlePage) {
  const blogLink = document.querySelector(".back-link");
  const blogURL = new URL("../index.html", window.location.href);
  const referrer = document.referrer ? new URL(document.referrer) : null;
  const fromBlog = referrer?.origin === blogURL.origin && (
    referrer.pathname === blogURL.pathname ||
    referrer.pathname === new URL(".", blogURL).pathname
  );
  const listingState = fromBlog ? referrer.searchParams : new URLSearchParams(window.location.search);
  for (const key of ["tag", "page"]) {
    if (listingState.has(key)) blogURL.searchParams.set(key, listingState.get(key));
  }
  if (blogLink) blogLink.href = blogURL.href;

  const currentArticle = window.location.pathname.split("/").pop();
  const candidates = articleRecommendations.filter(([file]) => file !== currentArticle);
  const section = document.createElement("section");
  section.className = "article-recommendations";

  const heading = document.createElement("h2");
  heading.textContent = "See another article";
  const list = document.createElement("ul");

  while (list.children.length < 3 && candidates.length > 0) {
    const choice = Math.floor(Math.random() * candidates.length);
    const [[file, title, thumbnail]] = candidates.splice(choice, 1);
    const image = document.createElement("img");
    image.src = thumbnail;
    image.alt = "";
    image.loading = "lazy";
    const link = document.createElement("a");
    link.href = file + blogURL.search;
    link.append(image, title);
    const item = document.createElement("li");
    item.append(link);
    list.append(item);
  }

  section.append(heading, list);
  articlePage.after(section);
}
