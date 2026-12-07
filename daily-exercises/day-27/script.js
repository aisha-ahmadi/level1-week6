const activityTitles = [
  "Constellation Mapping",
  "Moonlit Telescope Tour",
  "Meteor Watch"
];

console.log("Starting length:", activityTitles.length);
console.log("Index 0:", activityTitles[0]);

activityTitles.push("Aurora Sketching");

console.log("Length after push:", activityTitles.length);

const activityList = document.querySelector("#activity-list");
const activityStatus = document.querySelector("#activity-status");

function renderTitles(items) {
  activityList.replaceChildren();

  for (const title of items) {
    const listItem = document.createElement("li");
    listItem.textContent = title;
    activityList.append(listItem);
  }

  activityStatus.textContent = `${items.length} fictional stargazing activities are ready.`;
}

renderTitles(activityTitles);

const repeatedRenderCount = activityList.children.length;
console.log("Rows after repeat render:", repeatedRenderCount);

renderTitles(activityTitles);
console.log("Rows after repeated render:", activityList.children.length);
console.log("Final array length:", activityTitles.length);
