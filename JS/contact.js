const BIN_ID_3 = "68f6230443b1c97be97344d2";
const URL_4 = `https://api.jsonbin.io/v3/b/${BIN_ID_3}`;
const URL_5 = `https://api.jsonbin.io/v3/b/${BIN_ID_3}/latest`;

const tableBody = document.querySelector("#contactTable tbody");
const form = document.getElementById("contactForm");
const contactId = document.getElementById("contactId");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const messageInput = document.getElementById("message");



let contacts = [];

// Fetch data from JSONBin
async function loadContacts() {
  const res = await fetch(URL_5, {
    headers: {
        "Content-Type": "application/json"
    }
  });
  const data = await res.json();
  contacts = data.record;
  renderContacts();
}

// Render data in table
function renderContacts() {
  tableBody.innerHTML = "";
  contacts.forEach(contact => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${contact.name}</td>
      <td>${contact.email}</td>
      <td>${contact.phone}</td>
      <td>${contact.message}</td>
      <td>
        <button class="btn btn-secondary" onclick="editContact(${contact.id})">Edit</button>
        <button class="btn btn-danger" onclick="deleteContact(${contact.id})">Delete</button>
      </td>
    `;
    tableBody.appendChild(row);
  });
}

// Save (Add or Update)
form.addEventListener("submit", async e => {
  e.preventDefault();
  const id = contactId.value ? Number(contactId.value) : Date.now();
  const name = nameInput.value;
  const email = emailInput.value;
  const phone = phoneInput.value;
  const message = messageInput.value;

  if (contactId.value) {
    // update existing
    const index = contacts.findIndex(c => c.id === id);
    contacts[index] = { id, name, email, phone, message };
  } else {
    // add new
    contacts.push({ id, name, email, phone, message });
  }

  await updateBin();
  form.reset();
  renderContacts();
});

// Edit
function editContact(id) {
  const contact = contacts.find(c => c.id === id);
  contactId.value = contact.id;
  nameInput.value = contact.name;
  emailInput.value = contact.email;
  phoneInput.value = contact.phone;
  messageInput.value = contact.message;
}

// Delete
async function deleteContact(id) {
  contacts = contacts.filter(c => c.id !== id);
  await updateBin();
  renderContacts();
}

// Update JSONBin with PUT
async function updateBin() {
  await fetch(URL_4, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(contacts)
  });
}

// Initial Load
loadContacts();