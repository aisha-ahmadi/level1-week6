const nicknameForm = document.querySelector("#nickname-form");
const nicknameInput = document.querySelector("#hiker-nickname");
const nicknameFeedback = document.querySelector("#nickname-feedback");

nicknameForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const nickname = nicknameInput.value.trim();

  if (nickname === "") {
    nicknameFeedback.textContent = "Please enter a fictional nickname for Midnight Stargazing.";
    nicknameInput.focus();
    return;
  }

  nicknameFeedback.textContent = `Welcome to the Celestial Stargazing Group, ${nickname}! Your midnight stargazing session has begun.`;
});
