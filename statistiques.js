// statistiques.js
function updateStats(totalPersonnel, enConge, evaluationsAttente) {
    document.getElementById('total-personnel').textContent = totalPersonnel;
    document.getElementById('en-conge').textContent = enConge;
    document.getElementById('evaluations-attente').textContent = evaluationsAttente;
}

// exemple d'utilisation
updateStats(10, 2, 5);
