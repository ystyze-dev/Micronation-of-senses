const states = {
  hearing: {
    number: "01",
    name: "Audioburgo",
    sense: "Hearing",
    flag: "Inspiration%20Images/Audioburg/Reference%204.jpg",
    map: "Inspiration%20Images/Audioburg/Reference%206.jpg",
    mapDescription: "The sound-craft quarter, whispering commons & tidal harbor",
    deck: "A record-wheel bicycle turns movement into a gentle wayfinding signal.",
    object: "Telescoping-horn headphones",
    objectSymbol: ")))",
    objectImage: "Inspiration%20Images/Audioburg/Audioburgo-folding-horn-headphones.jpg",
    objectImageAlt: "A hand-drawn technical concept of padded headphones with telescoping copper and silver sleeves, flared listening horns, and folded and retracted storage views.",
    objectDescription: "Foreign visitors and citizens with under-developed hearing can extend the telescoping sleeves to bring the listening horns toward nearby speech and public announcements. Retract the sleeves and fold the headphones for travel.",
    manifestoHeading: "Every voice deserves a way in.",
    manifesto: "Audioburgo believes listening is a shared practice. Captioned gathering places, tactile signals, and quiet gardens make room for citizens who hear the world in different ways.",
    heightened: "Some citizens isolate distant voices, map sound in every direction, and recognize the faintest signal. Constant listening can also be tiring.",
    lessDeveloped: "Others take in sounds as a broad blend and need a clear, direct signal. Visual, tactile, and captioned cues make communication easier to share.",
    reciprocity: "Borrow a signal token at the harbor gate. It is yours for the whole journey—and yours to pass on."
  },
  vision: {
    number: "02",
    name: "Optiburg",
    sense: "Vision",
    flag: "Inspiration%20Images/Optiburg/Optiburg_flag.jpg",
    map: "Inspiration%20Images/Optiburg/Optiburg_city.jpg",
    mapDescription: "The prism commons, highland paths & canyon bridges",
    deck: "A bright, far-reaching landscape navigated by sight, sound, and touch.",
    object: "The pocket relief map",
    objectSymbol: "⌗",
    objectDescription: "A folding tactile route map marks bridges, paths, and landmarks in raised lines, so you can find your way without relying on fine detail.",
    manifestoHeading: "A place is only found when all can find it.",
    manifesto: "Optiburg believes access begins with orientation. Tactile maps, generous contrast, spoken descriptions, and clear landmarks make the landscape legible in more than one way.",
    heightened: "Some citizens spot fine detail, track fast movement, and notice contrast across long distances. Dense visual information can still overwhelm.",
    lessDeveloped: "Others may miss distant details, subtle motion, or low-contrast paths. Raised maps, steady landmarks, magnifiers, and guided routes help everyone explore.",
    reciprocity: "Keep the pocket map close. Local guides can add a raised-line route wherever you roam."
  },
  taste: {
    number: "03",
    name: "Gustoville",
    sense: "Taste",
    flag: "Inspiration%20Images/Gustoville/Gustoville%20flag.jpg",
    map: "Inspiration%20Images/Gustoville/Gustoville_stamps.jpg",
    mapDescription: "Orchard canals, tasting gardens & the shared food hall",
    deck: "A generous food country where every palate helps shape the table.",
    object: "The palate field kit",
    objectSymbol: "◉",
    objectDescription: "A reusable tasting card and neutral palate biscuit help you compare flavor intensity and choose what feels right to eat.",
    manifestoHeading: "There is no single right way to taste.",
    manifesto: "Gustoville believes a good table makes space for every palate. Clear flavor notes, thoughtful choices, and shared recipes let citizens enjoy food without needing to taste it all alike.",
    heightened: "Some citizens can separate delicate flavor notes and detect tiny changes. Their palates may tire, so quiet resets and careful tasting matter.",
    lessDeveloped: "Others experience subtle flavors as a broad impression and may need a clearer profile. Ingredient labels and flexible seasoning put choice in each guest's hands.",
    reciprocity: "Take the palate card to any shared kitchen. The meal is yours to shape; there is no required tasting."
  },
  olfaction: {
    number: "04",
    name: "Aromapolis",
    sense: "Olfaction",
    flag: "Inspiration%20Images/Aromapolis/Aromapolis_flag.jpg",
    map: "Inspiration%20Images/Aromapolis/Aromapolis_city.jpg",
    mapDescription: "The coastal scent gardens, clean-air lanes & distillery quarter",
    deck: "A coastal garden city where clean air and clear warnings are for everyone.",
    object: "The air-signal badge",
    objectSymbol: "≋",
    objectDescription: "A pocket air-quality monitor gives a light and gentle vibration when conditions change. It never relies on smell alone to warn you.",
    manifestoHeading: "Safety should never depend on one sense.",
    manifesto: "Aromapolis believes a changing environment should be understandable to all. Shared air monitors, visible warnings, and scent-free refuges make safety a public promise.",
    heightened: "Some citizens recognize faint odors, separate complex aromas, and track their source. Strong scents can quickly become tiring.",
    lessDeveloped: "Others may not notice an odor, or may lose track of it over time. Air monitors and visual or tactile warnings keep hazards from going unseen—or unsmelled.",
    reciprocity: "Clip the badge where you can see or feel it. Its alerts work without a nose."
  },
  touch: {
    number: "05",
    name: "Tactilia",
    sense: "Touch",
    flag: "Inspiration%20Images/Tactilia/Tactilia%20flag.jpg",
    map: "Inspiration%20Images/Tactilia/Tactilia_city.jpg",
    mapDescription: "The forest walkways, tactile gardens & material workshops",
    deck: "A forest of paths, surfaces, and places that speak through touch.",
    object: "The texture wayfinder",
    objectSymbol: "◇",
    objectDescription: "A small set of textured markers helps you recognize routes, handles, and shared tools by touch or sight.",
    manifestoHeading: "Make the world easier to feel your way through.",
    manifesto: "Tactilia believes useful knowledge should be felt, seen, and shared. Tactile paths, clear markers, and adaptable tools make craftsmanship and everyday journeys safer for all.",
    heightened: "Some citizens notice the smallest textures, pressure changes, and material differences. Busy surfaces can become an exhausting flood of detail.",
    lessDeveloped: "Others experience touch in broader categories or rely on visual feedback for force and texture. Consistent markers and instrumented tools make details easier to navigate.",
    reciprocity: "Use the texture markers to find the next path. Keep them, or leave them for the next traveler."
  }
};

const dialog = document.querySelector("#kit-dialog");
const closeButton = dialog.querySelector(".close-button");
const closeTextButton = dialog.querySelector(".close-text-button");
const stateButtons = document.querySelectorAll(".state-window");

function openKit(stateKey) {
  const state = states[stateKey];

  if (!state) {
    return;
  }

  dialog.dataset.state = stateKey;
  document.querySelector("#hearing-transit").hidden = stateKey !== "hearing";
  document.querySelector("#hearing-sanctuary").hidden = stateKey !== "hearing";
  document.querySelector("#hearing-soundscape").hidden = stateKey !== "hearing";
  document.querySelector("#hearing-bikeline").hidden = stateKey !== "hearing";
  document.querySelector("#hearing-postcards").hidden = stateKey !== "hearing";
  document.querySelector("#hearing-argumint").hidden = stateKey !== "hearing";
  document.querySelector("#hearing-events").hidden = stateKey !== "hearing";
  document.querySelector("#kit-country-short").textContent = state.name;
  document.querySelector("#kit-number").textContent = state.number;
  document.querySelector("#kit-flag").src = state.flag;
  document.querySelector("#kit-flag").alt = `${state.name} flag`;
  document.querySelector("#kit-flag-caption").textContent = `${state.name} · state flag`;
  document.querySelector("#kit-map").src = state.map;
  document.querySelector("#kit-map").alt = `Illustrated territory map of ${state.name}`;
  document.querySelector("#kit-map-caption").textContent = state.mapDescription;
  document.querySelector("#kit-sense").textContent = state.sense;
  document.querySelector("#kit-title").textContent = state.name;
  document.querySelector("#kit-deck").textContent = state.deck;
  document.querySelector("#object-heading").textContent = state.object;
  document.querySelector("#object-symbol").textContent = state.objectSymbol;
  document.querySelector("#object-description").textContent = state.objectDescription;
  const objectImage = document.querySelector("#object-image");
  const objectSymbol = document.querySelector("#object-symbol");
  objectImage.hidden = !state.objectImage;
  objectSymbol.hidden = Boolean(state.objectImage);
  if (state.objectImage) {
    objectImage.src = state.objectImage;
    objectImage.alt = state.objectImageAlt;
  } else {
    objectImage.removeAttribute("src");
    objectImage.alt = "";
  }
  document.querySelector("#manifesto-heading").textContent = state.manifestoHeading;
  document.querySelector("#manifesto-copy").textContent = state.manifesto;
  document.querySelector("#over-description").textContent = state.heightened;
  document.querySelector("#under-description").textContent = state.lessDeveloped;
  document.querySelector("#reciprocity-copy").textContent = state.reciprocity;
  dialog.showModal();
}

stateButtons.forEach((button) => {
  button.addEventListener("click", () => openKit(button.dataset.state));
});

closeButton.addEventListener("click", () => dialog.close());
closeTextButton.addEventListener("click", () => dialog.close());

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) {
    dialog.close();
  }
});
