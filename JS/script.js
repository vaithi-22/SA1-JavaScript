// ===== Get Messages from JSONBin =====
const BIN_ID_1 = "68e75d65ae596e708f0b7421";
const BIN_ID_2 = "68e8b2c8ae596e708f0ce11f"; 
const URL_1 = `https://api.jsonbin.io/v3/b/${BIN_ID_1}/latest`;
const URL_2 = `https://api.jsonbin.io/v3/b/${BIN_ID_2}`;
const URL_3 = `https://api.jsonbin.io/v3/b/${BIN_ID_2}/latest`;




// courses loading
async function loadCourses() {
  const container = document.getElementById("courseList");
  container.innerHTML = "Loading...";

  try {
    const response = await fetch(URL_1);
    const data = await response.json();
    const courses = data.record.courses; // course array in JSON

    container.innerHTML = "";
    courses.forEach((course) => {
      const card = document.createElement("div");
      card.classList.add("card-1");
      card.innerHTML = `
    <h3 style="color:blue">${course.title}</h3>
    <p>${course.details}</p>
    <h4 style="color:red">Course Name : ${course.course}</h4>
        <p style="color:green">Course center :${course.center}</p>
      `;
      container.appendChild(card);
    });
  } catch (error) {
    container.innerHTML = "Failed to load courses";
    console.error(error);
  }
}

// messages loading

  async function loadMessages() {
  const container = document.getElementById("reviewList");
  container.innerHTML = "Loading...";

  try {
    const response = await fetch(URL_5);
    const data = await response.json();
    //const contacts = data.record.contacts; // messages array in JSON

    container.innerHTML = "";

    contacts.forEach((contact) => {
      const card = document.createElement("div");
      card.classList.add("card");
      card.innerHTML = `
    <h3 style="color:blue">${contact.name}</h3>
    <p>${contact.message}</p>
      `;
      container.appendChild(card);
    });
  } catch (error) {
    container.innerHTML = "Failed to load messages";
    console.error(error);
  }
}