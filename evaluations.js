// evaluations.js
const evalList = document.getElementById('evaluation-list'); // ton tbody pour évaluations

// exemple d'ajout dynamique d'une évaluation
function addEvaluation(employee, type, status) {
    const newRow = document.createElement('tr');
    newRow.innerHTML = `
        <td>${employee}</td>
        <td>${type}</td>
        <td>${status}</td>
        <td>
            <button class="approve-btn">Approuver</button>
            <button class="reject-btn">Rejeter</button>
        </td>
    `;
    evalList.appendChild(newRow);
}

// event delegation pour approuver/rejeter
evalList.addEventListener('click', (e) => {
    if(e.target.classList.contains('approve-btn')) {
        e.target.parentElement.previousElementSibling.textContent = 'Approuvé';
    }
    if(e.target.classList.contains('reject-btn')) {
        e.target.parentElement.previousElementSibling.textContent = 'Rejeté';
    }
});
