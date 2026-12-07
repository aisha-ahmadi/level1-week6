const workshops = [
  {
    title: "Moon Lantern Painting",
    topic: "Painted lanterns",
    minutes: 90
  },
  {
    title: "Lantern Light Storytelling",
    topic: "Shadow stories",
    minutes: 60
  },
  {
    title: "Star Map Sketching",
    topic: "Fictional cartography",
    minutes: 45
  }
];

const workshopSearchForm = document.querySelector("#workshop-search-form");
const workshopQuery = document.querySelector("#workshop-query");
const workshopList = document.querySelector("#workshop-list");
const workshopStatus = document.querySelector("#workshop-status");

function findWorkshops(items, query) {
  const normalizedQuery = query.trim().toLowerCase();
  const matches = [];

  for (const workshop of items) {
    if (normalizedQuery === "" || workshop.title.toLowerCase().includes(normalizedQuery)) {
      matches.push(workshop);
    }
  }

  return matches;
}

function renderWorkshops(items) {
  workshopList.replaceChildren();

  for (const workshop of items) {
    const listItem = document.createElement("li");

    const titleElement = document.createElement("strong");
    titleElement.textContent = `Title: ${workshop.title}`;

    const topicElement = document.createElement("span");
    topicElement.textContent = `Topic: ${workshop.topic}`;

    const minutesElement = document.createElement("span");
    minutesElement.textContent = `Duration: ${workshop.minutes} minutes`;

    listItem.append(titleElement, topicElement, minutesElement);
    workshopList.append(listItem);
  }

  if (items.length === 0) {
    workshopStatus.textContent = "No workshops matched that title. Try another title or clear the field to see all workshops.";
  } else if (items.length === 1) {
    workshopStatus.textContent = "1 fictional workshop matches your search.";
  } else if (items.length === workshops.length) {
    workshopStatus.textContent = `${items.length} fictional workshops are ready.`;
  } else {
    workshopStatus.textContent = `${items.length} fictional workshops match your search.`;
  }
}

renderWorkshops(workshops);

workshopSearchForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const matches = findWorkshops(workshops, workshopQuery.value);
  renderWorkshops(matches);
});

const blankResult = findWorkshops(workshops, "   ");
console.log("Source workshop count:", workshops.length);
console.log("Blank search returns a new array:", blankResult !== workshops);
console.log("Blank search result count:", blankResult.length);
console.log("One-match query:", findWorkshops(workshops, "moon").map((workshop) => workshop.title));
console.log("Multiple-match query:", findWorkshops(workshops, "lantern").map((workshop) => workshop.title));
console.log("No-match query:", findWorkshops(workshops, "comet").length);
