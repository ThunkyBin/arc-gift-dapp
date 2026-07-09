const STORAGE_KEY = "arc-gift-dapp-history";
const ADDRESS_PATTERN = /^0x[a-fA-F0-9]{40}$/;

const form = document.querySelector("#giftForm");
const recipientInput = document.querySelector("#recipient");
const messageInput = document.querySelector("#message");
const styleInput = document.querySelector("#style");
const statusMessage = document.querySelector("#statusMessage");
const giftList = document.querySelector("#giftList");
const clearButton = document.querySelector("#clearButton");

let gifts = loadGifts();

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const recipient = recipientInput.value.trim();
  const message = messageInput.value.trim();

  if (!ADDRESS_PATTERN.test(recipient)) {
    setStatus("Enter a valid wallet address.");
    return;
  }

  if (message.length < 3) {
    setStatus("Write a message with at least 3 characters.");
    return;
  }

  gifts.unshift({
    id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}`,
    recipient,
    message,
    style: styleInput.value,
    createdAt: new Date().toLocaleString(),
  });

  saveGifts();
  form.reset();
  setStatus("Gift preview saved locally.");
  render();
});

clearButton.addEventListener("click", () => {
  gifts = [];
  saveGifts();
  setStatus("Gift history cleared.");
  render();
});

function loadGifts() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveGifts() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(gifts));
}

function setStatus(message) {
  statusMessage.textContent = message;
}

function render() {
  if (gifts.length === 0) {
    giftList.innerHTML = '<div class="empty">No gifts created yet.</div>';
    return;
  }

  giftList.replaceChildren(
    ...gifts.map((gift) => {
      const card = document.createElement("article");
      card.className = `gift-card ${gift.style}`;

      const recipient = document.createElement("strong");
      recipient.textContent = gift.recipient;

      const message = document.createElement("p");
      message.textContent = gift.message;

      const createdAt = document.createElement("p");
      createdAt.textContent = gift.createdAt;

      card.append(recipient, message, createdAt);
      return card;
    })
  );
}

render();
