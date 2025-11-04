//adresse du serveur pour l'API
const server = "http://localhost:3000";

const tdBodyCourse = document.querySelector("#tdBodyCourse");

//tableaux dans lequel on a charger le tableau fournis par l'api
let courses = [];

//fetch => appel API en js
// attention fetch fonctionne en mode asynchrone
// par defaut on envoie les requeête en GET
fetch(`${server}/courses`) // Requete asynchrone
  .then((response) => response.json()) // quand une réponse arrive on la traite en json
  .then((coursesFromAPI) => {
    // on sait qu'on récupere tous les libres donc on les stock dans le tableau books pour les afficher
    courses = coursesFromAPI;
    console.log(courses);
    displayCourses(courses);
  });

function displayCourses(courses) {
  tdBodyCourse.innerHTML = "";
  courses.forEach((course) => {
    const trCourse = document.createElement("tr");
    const tdNom = document.createElement("td");
    const tdQuantite = document.createElement("td");
    const tdAchete = document.createElement("td");
    const tdEdite = document.createElement("td");
    const tdDelete = document.createElement("td");
    const boutonEdit = document.createElement("button");
    const boutonDelete = document.createElement("button");

    tdNom.textContent = `${course.nom}`;
    tdQuantite.textContent = `${course.quantite}`;
    tdAchete.textContent = `${course.achete}`;
    boutonDelete.textContent = "Supprimer";
    boutonEdit.textContent = "Édité";
    //faire lees onclicks
    boutonEdit.onclick = function () {
      displayFormEdit(course);
    };
    boutonDelete.onclick = function () {
      deleteCourse(course.id);
    };
    tdEdite.appendChild(boutonEdit);
    tdDelete.appendChild(boutonDelete);

    trCourse.appendChild(tdNom);
    trCourse.appendChild(tdQuantite);
    trCourse.appendChild(tdAchete);
    trCourse.appendChild(tdEdite);
    trCourse.appendChild(tdDelete);
    tdBodyCourse.appendChild(trCourse);
  });
}

async function deleteCourse(id) {
  const response = await fetch(`${server}/courses/${id}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ id }),
  });
  const result = await response.json();
  courses = courses.filter((course) => course.id !== id);
  displayCourses(courses);
}

function displayFormAjout() {
  const formBodyCourse = document.querySelector("#AjoutEditForm");
  formBodyCourse.innerHTML = "";

  const inputNom = document.createElement("input");
  const inputQuantite = document.createElement("input");
  const inputAchete = document.createElement("input");
  const boutonExec = document.createElement("button");

  boutonExec.textContent = "Exécuter";
  boutonExec.type = "submit";

  inputNom.placeholder = "nom";
  inputNom.name = "nom";
  inputQuantite.placeholder = "quantité";
  inputQuantite.name = "quantite";
  inputQuantite.type = "number";
  inputAchete.type = "checkbox";
  inputAchete.name = "achete";

  formBodyCourse.appendChild(inputNom);
  formBodyCourse.appendChild(inputQuantite);
  formBodyCourse.appendChild(inputAchete);
  formBodyCourse.appendChild(boutonExec);

  formBodyCourse.onsubmit = async (e) => {
    e.preventDefault();

    const nouvelleCourse = {
      nom: inputNom.value,
      quantite: parseInt(inputQuantite.value),
      achete: inputAchete.checked,
    };

    const response = await fetch(`${server}/courses`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(nouvelleCourse),
    });

    const ajoutée = await response.json();
    courses.push(ajoutée);
    displayCourses(courses);

    formBodyCourse.reset();
  };
}

function displayFormEdit(course) {
  const formBodyCourse = document.querySelector("#AjoutEditForm");
  formBodyCourse.innerHTML = "";

  const inputNom = document.createElement("input");
  const inputQuantite = document.createElement("input");
  const inputAchete = document.createElement("input");
  const boutonExec = document.createElement("button");

  boutonExec.textContent = "Mettre à jour";
  boutonExec.type = "submit";

  inputNom.placeholder = "Nom";
  inputNom.name = "nom";
  inputNom.value = course.nom;

  inputQuantite.placeholder = "Quantité";
  inputQuantite.name = "quantite";
  inputQuantite.type = "number";
  inputQuantite.value = course.quantite;

  inputAchete.type = "checkbox";
  inputAchete.name = "achete";
  inputAchete.checked = course.achete;

  formBodyCourse.appendChild(inputNom);
  formBodyCourse.appendChild(inputQuantite);
  formBodyCourse.appendChild(inputAchete);
  formBodyCourse.appendChild(boutonExec);

  formBodyCourse.onsubmit = async (e) => {
    e.preventDefault();

    const updatedCourse = {
      nom: inputNom.value,
      quantite: parseInt(inputQuantite.value),
      achete: inputAchete.checked,
    };

    const response = await fetch(`${server}/courses/${course.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedCourse),
    });

    const result = await response.json();

    courses = courses.map((c) => (c.id === result.id ? result : c));
    displayCourses(courses);

    formBodyCourse.reset();
  };
}
