const activities = [
  {
    title: "Constellation Mapping",
    topic: "Finding and sketching imaginary star patterns",
    minutes: 30
  },
  {
    title: "Telescope Tour",
    topic: "Viewing fictional moons through a garden telescope",
    minutes: 25
  },
  {
    title: "Meteor Wish Session",
    topic: "Watching for pretend meteors and recording wishes",
    minutes: 20
  }
];

console.log("Activities array:", activities);
console.log("Index 0 object:", activities[0]);
console.log("Index 0 title:", activities[0].title);

const activityList = document.querySelector("#activity-list");
const activityStatus = document.querySelector("#activity-status");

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

  activityStatus.textContent = `${items.length} fictional stargazing activities are ready.`;
}

renderActivities(activities);

renderActivities(activities);
console.log("Rows after repeat render:", activityList.children.length);

renderActivities([]);
console.log("Rows after empty render:", activityList.children.length);
console.log("Status after empty render:", activityStatus.textContent);

renderActivities(activities);
console.log("Rows after restoring initial data:", activityList.children.length);
console.log("Restored status:", activityStatus.textContent);
