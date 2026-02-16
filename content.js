const overlay = document.createElement("div"); // Create the full-screen overlay container element
overlay.id = "quit-slack-overlay"; // Set a unique ID for styling the overlay

const message = document.createElement("h1"); // Create the heading element for the prompt message
message.textContent = "You're about to enter a meeting."; // Set the prompt text telling the user a meeting is starting
message.className = "quit-slack-message"; // Assign CSS class for styling the message

const subMessage = document.createElement("p"); // Create a paragraph for the secondary prompt text
subMessage.textContent = "Quit Slack to focus fully?"; // Set the secondary prompt asking user to quit Slack
subMessage.className = "quit-slack-sub-message"; // Assign CSS class for styling the sub-message

const button = document.createElement("button"); // Create the dismiss button element
button.textContent = "Quit Slack & Join Meeting"; // Set the button label text
button.className = "quit-slack-button"; // Assign CSS class for styling the button

button.addEventListener("click", function () { // Listen for click events on the button
  overlay.remove(); // Remove the overlay from the page when clicked
});

document.addEventListener("keydown", function (event) { // Listen for keyboard events on the page
  if (event.key === "Enter" && document.getElementById("quit-slack-overlay")) { // Check if Enter key is pressed and overlay is still visible
    overlay.remove(); // Remove the overlay from the page when Enter is pressed
  }
});

overlay.appendChild(message); // Add the heading message to the overlay
overlay.appendChild(subMessage); // Add the sub-message to the overlay
overlay.appendChild(button); // Add the button to the overlay
document.documentElement.appendChild(overlay); // Inject the overlay into the page immediately
