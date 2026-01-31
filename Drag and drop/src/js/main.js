const blocks = document.querySelectorAll(".block-exemple1");
const dropZone = document.getElementById("drop-zone");

// ===== Sert a savoir si il y a deja un block dans assamble =====
function estLibre(x, y, width, height, blocs) {
    for (let bloc of blocs) {
        const rect = bloc.getBoundingClientRect();
        const dropRect = dropZone.getBoundingClientRect();
        const dx = rect.left - dropRect.left;
        const dy = rect.top - dropRect.top;

        if (
            x < dx + rect.width &&
            x + width > dx &&
            y < dy + rect.height &&
            y + height > dy
        ) {
            return false;
        }
    }
    return true;
}


//méchanique du drag (detection drag => ofsset, => deplacement du block => limite de la zone =>verification des collision => fin du drag )

function enableDragInsideAssemble(el, container) {
    let offsetX = 0;
    let offsetY = 0;

    el.addEventListener("mousedown", (e) => {
        e.preventDefault();

        const rect = el.getBoundingClientRect();
        offsetX = e.clientX - rect.left;
        offsetY = e.clientY - rect.top;

        function onMouseMove(ev) {
            const containerRect = container.getBoundingClientRect();

            let x = ev.clientX - containerRect.left - offsetX;
            let y = ev.clientY - containerRect.top - offsetY;

            x = Math.max(0, Math.min(x, containerRect.width - el.offsetWidth));
            y = Math.max(0, Math.min(y, containerRect.height - el.offsetHeight));

            const autres = Array.from(container.querySelectorAll(".in-assemble"))
                .filter(b => b !== el);

            if (estLibre(x, y, el.offsetWidth, el.offsetHeight, autres)) {
                el.style.left = x + "px";
                el.style.top = y + "px";
            }
        }

        function onMouseUp() {
            document.removeEventListener("mousemove", onMouseMove);
            document.removeEventListener("mouseup", onMouseUp);
        }

        document.addEventListener("mousemove", onMouseMove);
        document.addEventListener("mouseup", onMouseUp);
    });
}

//Sert a creez le drag en gros

blocks.forEach(block => {
    block.addEventListener("dragstart", (e) => {
        const clone = block.cloneNode(true);
        const id = block.id + "-copy-" + Date.now();

        clone.id = id;
        clone.classList.add("clone");

        document.body.appendChild(clone);

        e.dataTransfer.setData("text/plain", id);
        e.dataTransfer.effectAllowed = "move";
    });
});

// définit les limite (pour mettre dans la zone que je veux)
dropZone.addEventListener("dragover", (e) => {
    e.preventDefault();
});

// Sert a défnir ma zone de drop
dropZone.addEventListener("drop", (e) => {
    e.preventDefault();

    const id = e.dataTransfer.getData("text/plain");
    const clone = document.getElementById(id);

    if (!clone) return;

    const dropRect = dropZone.getBoundingClientRect();
    const x = e.clientX - dropRect.left - clone.offsetWidth / 2;
    const y = e.clientY - dropRect.top - clone.offsetHeight / 2;

    const blocsDansAssemble = dropZone.querySelectorAll(".in-assemble");

    if (estLibre(x, y, clone.offsetWidth, clone.offsetHeight, blocsDansAssemble)) {
        clone.style.position = "absolute";
        clone.style.left = x + "px";
        clone.style.top = y + "px";

        dropZone.appendChild(clone);
        clone.classList.add("in-assemble");

        enableDragInsideAssemble(clone, dropZone);
    } else {
        console.log("Erreur : un bloc est déjà là !");
        clone.remove();
    }
});


/* ==============================
   1️⃣ RÉCUPÉRATION DES ÉLÉMENTS
   ============================== */

// Élément(s) que l'on veut déplacer
const draggables = document.querySelectorAll('.draggable');

// Zone(s) où l'on peut déposer
const dropZones = document.querySelectorAll('.drop-zone');

// Variable pour stocker l’élément en cours de drag (bonne pratique moderne)
let draggedElement = null;


/* ==============================
   2️⃣ ATTRIBUT DRAGGABLE
   ============================== */

// draggable="true" doit exister dans le HTML
// sinon AUCUN événement de drag ne fonctionne


/* ==============================
   3️⃣ DRAG START (DÉBUT DU DRAG)
   ============================== */

draggables.forEach(element => {

  element.addEventListener('dragstart', (event) => {

    // L’élément commence à être déplacé
    draggedElement = element;

    // API officielle HTML Drag & Drop
    // setData → stocke une information pendant le drag
    // type : toujours un MIME type (souvent text/plain)
    // data : string uniquement
    event.dataTransfer.setData('text/plain', element.id);

    // Indique l’intention du drag
    // move | copy | link
    event.dataTransfer.effectAllowed = 'move';

    // Ajouter une classe CSS (feedback visuel)
    element.classList.add('dragging');

  });

});


/* ==============================
   4️⃣ DRAG END (FIN DU DRAG)
   ============================== */

draggables.forEach(element => {

  element.addEventListener('dragend', () => {

    // Nettoyage après le drag
    element.classList.remove('dragging');

    // Réinitialisation de la référence
    draggedElement = null;

  });

});


/* ==============================
   5️⃣ DRAG OVER (OBLIGATOIRE)
   ============================== */

dropZones.forEach(zone => {

  zone.addEventListener('dragover', (event) => {

    // OBLIGATOIRE pour autoriser le drop
    event.preventDefault();

    // Indique l’effet visuel attendu
    event.dataTransfer.dropEffect = 'move';

  });

});


/* ==============================
   6️⃣ DRAG ENTER
   ============================== */

dropZones.forEach(zone => {t

  zone.addEventListener('dragenter', () => {

    // Quand l’élément entre dans la zone
    zone.classList.add('drag-over');

  });

});


/* ==============================
   7️⃣ DRAG LEAVE
   ============================== */

dropZones.forEach(zone => {

  zone.addEventListener('dragleave', () => {

    // Quand l’élément quitte la zone
    zone.classList.remove('drag-over');

  });

});


/* ==============================
   8️⃣ DROP (ACTION FINALE)
   ============================== */

dropZones.forEach(zone => {

  zone.addEventListener('drop', (event) => {

    // Empêche le comportement par défaut
    event.preventDefault();

    // Récupération de la donnée transférée
    const data = event.dataTransfer.getData('text/plain');

    // Récupération de l’élément via son id
    const element = document.getElementById(data);

    // Alternative moderne (sans setData)
    // zone.appendChild(draggedElement);

    // Action finale (ex: déplacer l’élément)
    // zone.appendChild(element);

    // Nettoyage visuel
    zone.classList.remove('drag-over');

  });

});


/* ==============================
   9️⃣ BONNES PRATIQUES
   ============================== */

// ✔️ setData : uniquement pour des strings simples
// ✔️ logique métier : en JavaScript
// ✔️ feedback visuel pendant le drag
// ❌ pas d’objets dans setData
// ❌ pas de logique complexe dans dataTransfer


/* ==============================
   🔚 FIN DU COURS
   ============================== */


