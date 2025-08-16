
    const requestLeaveBtn = document.getElementById('request-leave-btn');
    const leaveList = document.getElementById('leave-list');

    requestLeaveBtn.addEventListener('click', () => {
        // Récupérer les infos du congé
        const employee = prompt("Nom de l'employé ?");
        const type = prompt("Type de congé (ex: Vacances, Maladie) ?");
        const startDate = prompt("Date de début (YYYY-MM-DD) ?");
        const endDate = prompt("Date de fin (YYYY-MM-DD) ?");

        if(employee && type && startDate && endDate) {
            // Créer un nouvel ID basé sur le nombre de lignes
            const newId = leaveList.children.length + 1;

            // Ajouter la ligne au tableau
            const newRow = document.createElement('tr');
            newRow.innerHTML = `
                <td>${newId}</td>
                <td>${employee}</td>
                <td>${type}</td>
                <td>${startDate}</td>
                <td>${endDate}</td>
                <td>En attente</td>
                <td>
                    <button class="approve-btn">Approuver</button>
                    <button class="reject-btn">Rejeter</button>
                </td>
            `;
            leaveList.appendChild(newRow);
        } else {
            alert("Veuillez remplir toutes les informations !");
        }
    });

    // Événement pour les boutons approuver/rejeter
    leaveList.addEventListener('click', (e) => {
        if(e.target.classList.contains('approve-btn')) {
            e.target.parentElement.previousElementSibling.textContent = 'Approuvé';
        }
        if(e.target.classList.contains('reject-btn')) {
            e.target.parentElement.previousElementSibling.textContent = 'Rejeté';
        }
    });

