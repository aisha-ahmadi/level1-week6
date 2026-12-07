const activities = [
  {
    title: "Constellation Compass",
    topic: "Mapping imaginary constellations with a paper compass",
    minutes: 35
  },
  {
    title: "Moonlit Telescope Tour",
    topic: "Exploring fictional moon features through a telescope",
    minutes: 25
  },
  {
    title: "Meteor Compass Challenge",
    topic: "Tracking pretend meteors across a star chart",
    minutes: 20
  }
];

const activitySearchForm = document.querySelector("#activity-search-form");
const titleQuery = document.querySelector("#title-query");
const activityList = document.querySelector("#activity-list");
const activityStatus = document.querySelector("#activity-status");

function findActivities(items, query) {
  const normalizedQuery = query.trim().toLowerCase();
  const matches = [];

  for (const activity of items) {
    if (normalizedQuery === "" || activity.title.toLowerCase().includes(normalizedQuery)) {
      matches.push(activity);
    }
  }

  return matches;
}

function renderActivities(items) {
  activityList.replaceChildren();

  for (const activity of items) {
    const listItem = document.createElement("li");

    const titleElement = document.createElement("strong");
    titleElement.textContent = `Title: ${activity.title}`;

    const topicElement = document.createElement("span");
    topicElement.textContent = `Topic: ${activity.topic}`;

    const minutesElement = document.createElement("span");
    minutesElement.textContent = `Duration: ${activity.minutes} minutes`;

    listItem.append(titleElement, topicElement, minutesElement);
    activityList.append(listItem);
  }

  if (items.length === 0) {
    activityStatus.textContent = "No activities matched that title. Try another search or clear the field to restore all activities.";
  } else if (items.length === activities.length) {
    activityStatus.textContent = `${items.length} fictional stargazing activities are ready.`;
  } else {
    const activityLabel = items.length === 1 ? "activity is" : "activities are";
    activityStatus.textContent = `${items.length} matching fictional stargazing ${activityLabel} ready.`;
  }
}

renderActivities(activities);

activitySearchForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const query = titleQuery.value;
  const matches = findActivities(activities, query);
  renderActivities(matches);
});

const blankResult = findActivities(activities, "   ");
console.log("Source array length:", activities.length);
console.log("Blank search returns new array:", blankResult !== activities);
console.log("Blank search row count:", blankResult.length);
console.log("One-match query:", findActivities(activities, "constellation").map((activity) => activity.title));
console.log("Multiple-match query:", findActivities(activities, "compass").map((activity) => activity.title));
console.log("No-match query:", findActivities(activities, "comet").length);
