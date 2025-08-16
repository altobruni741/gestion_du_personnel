document.addEventListener('DOMContentLoaded', function() {
    // Variables globales
    let employees = [];
    let leaves = [];
    let evaluations = [];
    let currentSection = 'dashboard';
    
    // Éléments DOM
    const sectionLinks = document.querySelectorAll('nav a');
    const sections = document.querySelectorAll('.content-section');
    const employeeModal = document.getElementById('employee-modal');
    const leaveModal = document.getElementById('leave-modal');
    const evaluationModal = document.getElementById('evaluation-modal');
    const closeButtons = document.querySelectorAll('.close');
    const addEmployeeBtn = document.getElementById('add-employee-btn');
    const requestLeaveBtn = document.getElementById('request-leave-btn');
    const addEvaluationBtn = document.getElementById('add-evaluation-btn');
    const employeeForm = document.getElementById('employee-form');
    const leaveForm = document.getElementById('leave-form');
    const evaluationForm = document.getElementById('evaluation-form');
    const employeeList = document.getElementById('employee-list');
    const leaveList = document.getElementById('leave-list');
    const evaluationList = document.getElementById('evaluation-list');
    
    // Initialisation
    loadSampleData();
    updateDashboard();
    renderEmployeeList();
    renderLeaveList();
    renderEvaluationList();
    
    // Navigation entre sections
    sectionLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const sectionId = this.getAttribute('data-section');
            showSection(sectionId);
        });
    });
    
    // Gestion des modals
    addEmployeeBtn.addEventListener('click', () => {
        document.getElementById('modal-title').textContent = 'Ajouter un employé';
        document.getElementById('employee-id').value = '';
        employeeForm.reset();
        employeeModal.style.display = 'block';
    });
    
    requestLeaveBtn.addEventListener('click', () => {
        document.getElementById('leave-modal-title').textContent = 'Demander un congé';
        document.getElementById('leave-id').value = '';
        leaveForm.reset();
        leaveModal.style.display = 'block';
    });
    
    addEvaluationBtn?.addEventListener('click', () => {
        document.getElementById('evaluation-modal-title').textContent = 'Ajouter une évaluation';
        document.getElementById('evaluation-id').value = '';
        evaluationForm.reset();
        evaluationModal.style.display = 'block';
    });
    
    closeButtons.forEach(button => {
        button.addEventListener('click', () => {
            employeeModal.style.display = 'none';
            leaveModal.style.display = 'none';
            evaluationModal.style.display = 'none';
        });
    });
    
    window.addEventListener('click', (e) => {
        if (e.target === employeeModal) employeeModal.style.display = 'none';
        if (e.target === leaveModal) leaveModal.style.display = 'none';
        if (e.target === evaluationModal) evaluationModal.style.display = 'none';
    });
    
    // Gestion des formulaires
    employeeForm.addEventListener('submit', handleEmployeeForm);
    leaveForm.addEventListener('submit', handleLeaveForm);
    evaluationForm?.addEventListener('submit', handleEvaluationForm);
    
    // Fonctions principales
    function showSection(sectionId) {
        sections.forEach(section => {
            section.classList.remove('active');
            if (section.id === sectionId) section.classList.add('active');
        });
        
        sectionLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-section') === sectionId) link.classList.add('active');
        });
        
        currentSection = sectionId;
    }
    
    function loadSampleData() {
        // Données exemple
        employees = [
            { id: 1, lastName: 'Dupont', firstName: 'Jean', position: 'Responsable RH', department: 'RH', hireDate: '2020-01-15' },
            { id: 2, lastName: 'Martin', firstName: 'Sophie', position: 'Comptable', department: 'Finance', hireDate: '2019-05-22' },
            { id: 3, lastName: 'Bernard', firstName: 'Pierre', position: 'Administrateur système', department: 'IT', hireDate: '2021-03-10' }
        ];
        
        leaves = [
            { id: 1, employeeId: 1, employeeName: 'Jean Dupont', type: 'Annuel', startDate: '2023-07-01', endDate: '2023-07-15', status: 'approved' },
            { id: 2, employeeId: 2, employeeName: 'Sophie Martin', type: 'Maladie', startDate: '2023-06-10', endDate: '2023-06-12', status: 'approved' },
            { id: 3, employeeId: 3, employeeName: 'Pierre Bernard', type: 'Annuel', startDate: '2023-08-01', endDate: '2023-08-14', status: 'pending' }
        ];
        
        evaluations = [
            { id: 1, employeeId: 1, employeeName: 'Jean Dupont', date: '2023-06-15', performance: 'Excellent', comments: 'Très bon travail cette année' },
            { id: 2, employeeId: 2, employeeName: 'Sophie Martin', date: '2023-06-10', performance: 'Bon', comments: 'Peut améliorer la gestion du temps' },
            { id: 3, employeeId: 3, employeeName: 'Pierre Bernard', date: '2023-06-05', performance: 'Moyen', comments: 'Besoin de formation supplémentaire' }
        ];
    }
    
    // Gestion des employés
    function renderEmployeeList() {
        employeeList.innerHTML = '';
        
        employees.forEach(employee => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${employee.id}</td>
                <td>${employee.lastName}</td>
                <td>${employee.firstName}</td>
                <td>${employee.position}</td>
                <td>${employee.department}</td>
                <td>${formatDate(employee.hireDate)}</td>
                <td>
                    <button class="edit-btn" data-id="${employee.id}">Modifier</button>
                    <button class="delete-btn" data-id="${employee.id}">Supprimer</button>
                </td>
            `;
            employeeList.appendChild(row);
        });
        
        document.querySelectorAll('.edit-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const employeeId = this.getAttribute('data-id');
                editEmployee(employeeId);
            });
        });
        
        document.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const employeeId = this.getAttribute('data-id');
                deleteEmployee(employeeId);
            });
        });
    }
    
    function handleEmployeeForm(e) {
        e.preventDefault();
        
        const employeeId = document.getElementById('employee-id').value;
        const employeeData = {
            lastName: document.getElementById('last-name').value,
            firstName: document.getElementById('first-name').value,
            position: document.getElementById('position').value,
            department: document.getElementById('department').value,
            hireDate: document.getElementById('hire-date').value
        };
        
        if (employeeId) {
            updateEmployee(employeeId, employeeData);
            addActivity(`Employé modifié: ${employeeData.firstName} ${employeeData.lastName}`);
        } else {
            addEmployee(employeeData);
            addActivity(`Employé ajouté: ${employeeData.firstName} ${employeeData.lastName}`);
        }
        
        employeeModal.style.display = 'none';
        renderEmployeeList();
        updateDashboard();
    }
    
    function addEmployee(employeeData) {
        const newId = employees.length > 0 ? Math.max(...employees.map(e => e.id)) + 1 : 1;
        employees.push({ id: newId, ...employeeData });
    }
    
    function editEmployee(id) {
        const employee = employees.find(e => e.id == id);
        if (employee) {
            document.getElementById('modal-title').textContent = 'Modifier employé';
            document.getElementById('employee-id').value = employee.id;
            document.getElementById('last-name').value = employee.lastName;
            document.getElementById('first-name').value = employee.firstName;
            document.getElementById('position').value = employee.position;
            document.getElementById('department').value = employee.department;
            document.getElementById('hire-date').value = employee.hireDate;
            employeeModal.style.display = 'block';
        }
    }
    
    function updateEmployee(id, employeeData) {
        const index = employees.findIndex(e => e.id == id);
        if (index !== -1) {
            employees[index] = { id: parseInt(id), ...employeeData };
        }
    }
    
    function deleteEmployee(id) {
        if (confirm('Êtes-vous sûr de vouloir supprimer cet employé ?')) {
            employees = employees.filter(e => e.id != id);
            renderEmployeeList();
            updateDashboard();
            addActivity(`Employé supprimé: ID ${id}`);
        }
    }
    
    // Gestion des congés
    function renderLeaveList() {
        leaveList.innerHTML = '';
        const filterValue = document.getElementById('leave-filter').value;
        let filteredLeaves = leaves;
        
        if (filterValue !== 'all') {
            filteredLeaves = leaves.filter(leave => leave.status === filterValue);
        }
        
        filteredLeaves.forEach(leave => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${leave.id}</td>
                <td>${leave.employeeName}</td>
                <td>${leave.type}</td>
                <td>${formatDate(leave.startDate)}</td>
                <td>${formatDate(leave.endDate)}</td>
                <td><span class="status ${leave.status}">${getStatusText(leave.status)}</span></td>
                <td>
                    ${leave.status === 'pending' ? `
                    <button class="approve-btn" data-id="${leave.id}">Approuver</button>
                    <button class="reject-btn" data-id="${leave.id}">Rejeter</button>
                    ` : ''}
                    <button class="delete-btn" data-id="${leave.id}">Supprimer</button>
                </td>
            `;
            leaveList.appendChild(row);
        });
        
        document.querySelectorAll('.approve-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const leaveId = this.getAttribute('data-id');
                updateLeaveStatus(leaveId, 'approved');
            });
        });
        
        document.querySelectorAll('.reject-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const leaveId = this.getAttribute('data-id');
                updateLeaveStatus(leaveId, 'rejected');
            });
        });
        
        document.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const leaveId = this.getAttribute('data-id');
                deleteLeave(leaveId);
            });
        });
    }
    
    function handleLeaveForm(e) {
        e.preventDefault();
        
        const leaveId = document.getElementById('leave-id').value;
        const employeeId = document.getElementById('leave-employee').value;
        const employee = employees.find(e => e.id == employeeId);
        const leaveData = {
            employeeId: employeeId,
            employeeName: `${employee.firstName} ${employee.lastName}`,
            type: document.getElementById('leave-type').value,
            startDate: document.getElementById('leave-start').value,
            endDate: document.getElementById('leave-end').value,
            status: 'pending'
        };
        
        if (leaveId) {
            updateLeave(leaveId, leaveData);
            addActivity(`Congé modifié pour ${leaveData.employeeName}`);
        } else {
            addLeave(leaveData);
            addActivity(`Nouveau congé demandé pour ${leaveData.employeeName}`);
        }
        
        leaveModal.style.display = 'none';
        renderLeaveList();
        updateDashboard();
    }
    
    function addLeave(leaveData) {
        const newId = leaves.length > 0 ? Math.max(...leaves.map(l => l.id)) + 1 : 1;
        leaves.push({ id: newId, ...leaveData });
    }
    
    function updateLeave(id, leaveData) {
        const index = leaves.findIndex(l => l.id == id);
        if (index !== -1) {
            leaves[index] = { id: parseInt(id), ...leaveData };
        }
    }
    
    function updateLeaveStatus(id, status) {
        const leave = leaves.find(l => l.id == id);
        if (leave) {
            leave.status = status;
            renderLeaveList();
            updateDashboard();
            addActivity(`Congé ${id} ${status === 'approved' ? 'approuvé' : 'rejeté'}`);
        }
    }
    
    function deleteLeave(id) {
        if (confirm('Êtes-vous sûr de vouloir supprimer cette demande de congé ?')) {
            leaves = leaves.filter(l => l.id != id);
            renderLeaveList();
            updateDashboard();
            addActivity(`Demande de congé supprimée: ID ${id}`);
        }
    }
    
    // Gestion des évaluations
    function renderEvaluationList() {
        if (!evaluationList) return;
        
        evaluationList.innerHTML = '';
        
        evaluations.forEach(evaluation => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${evaluation.id}</td>
                <td>${evaluation.employeeName}</td>
                <td>${formatDate(evaluation.date)}</td>
                <td>${evaluation.performance}</td>
                <td>${evaluation.comments}</td>
                <td>
                    <button class="edit-btn" data-id="${evaluation.id}">Modifier</button>
                    <button class="delete-btn" data-id="${evaluation.id}">Supprimer</button>
                </td>
            `;
            evaluationList.appendChild(row);
        });
        
        document.querySelectorAll('.edit-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const evaluationId = this.getAttribute('data-id');
                editEvaluation(evaluationId);
            });
        });
        
        document.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const evaluationId = this.getAttribute('data-id');
                deleteEvaluation(evaluationId);
            });
        });
    }
    
    function handleEvaluationForm(e) {
        e.preventDefault();
        
        const evaluationId = document.getElementById('evaluation-id').value;
        const employeeId = document.getElementById('evaluation-employee').value;
        const employee = employees.find(e => e.id == employeeId);
        const evaluationData = {
            employeeId: employeeId,
            employeeName: `${employee.firstName} ${employee.lastName}`,
            date: document.getElementById('evaluation-date').value,
            performance: document.getElementById('evaluation-performance').value,
            comments: document.getElementById('evaluation-comments').value
        };
        
        if (evaluationId) {
            updateEvaluation(evaluationId, evaluationData);
            addActivity(`Évaluation modifiée pour ${evaluationData.employeeName}`);
        } else {
            addEvaluation(evaluationData);
            addActivity(`Nouvelle évaluation pour ${evaluationData.employeeName}`);
        }
        
        evaluationModal.style.display = 'none';
        renderEvaluationList();
        updateDashboard();
    }
    
    function addEvaluation(evaluationData) {
        const newId = evaluations.length > 0 ? Math.max(...evaluations.map(e => e.id)) + 1 : 1;
        evaluations.push({ id: newId, ...evaluationData });
    }
    
    function editEvaluation(id) {
        const evaluation = evaluations.find(e => e.id == id);
        if (evaluation) {
            document.getElementById('evaluation-modal-title').textContent = 'Modifier évaluation';
            document.getElementById('evaluation-id').value = evaluation.id;
            document.getElementById('evaluation-employee').value = evaluation.employeeId;
            document.getElementById('evaluation-date').value = evaluation.date;
            document.getElementById('evaluation-performance').value = evaluation.performance;
            document.getElementById('evaluation-comments').value = evaluation.comments;
            evaluationModal.style.display = 'block';
        }
    }
    
    function updateEvaluation(id, evaluationData) {
        const index = evaluations.findIndex(e => e.id == id);
        if (index !== -1) {
            evaluations[index] = { id: parseInt(id), ...evaluationData };
        }
    }
    
    function deleteEvaluation(id) {
        if (confirm('Êtes-vous sûr de vouloir supprimer cette évaluation ?')) {
            evaluations = evaluations.filter(e => e.id != id);
            renderEvaluationList();
            updateDashboard();
            addActivity(`Évaluation supprimée: ID ${id}`);
        }
    }
    
    // Statistiques
    function updateDashboard() {
        document.getElementById('total-personnel').textContent = employees.length;
        document.getElementById('en-conge').textContent = leaves.filter(l => l.status === 'approved').length;
        document.getElementById('evaluations-attente').textContent = evaluations.length;
        
        // Statistiques avancées
        if (document.getElementById('stats-employees-by-dept')) {
            renderEmployeeStats();
        }
        
        if (document.getElementById('stats-leaves-by-type')) {
            renderLeaveStats();
        }
    }
    
    function renderEmployeeStats() {
        const statsContainer = document.getElementById('stats-employees-by-dept');
        if (!statsContainer) return;
        
        const deptCount = employees.reduce((acc, employee) => {
            acc[employee.department] = (acc[employee.department] || 0) + 1;
            return acc;
        }, {});
        
        statsContainer.innerHTML = '';
        
        for (const [dept, count] of Object.entries(deptCount)) {
            const statItem = document.createElement('div');
            statItem.className = 'stat-item';
            statItem.innerHTML = `
                <span class="stat-label">${dept}:</span>
                <span class="stat-value">${count}</span>
            `;
            statsContainer.appendChild(statItem);
        }
    }
    
    function renderLeaveStats() {
        const statsContainer = document.getElementById('stats-leaves-by-type');
        if (!statsContainer) return;
        
        const typeCount = leaves.reduce((acc, leave) => {
            acc[leave.type] = (acc[leave.type] || 0) + 1;
            return acc;
        }, {});
        
        statsContainer.innerHTML = '';
        
        for (const [type, count] of Object.entries(typeCount)) {
            const statItem = document.createElement('div');
            statItem.className = 'stat-item';
            statItem.innerHTML = `
                <span class="stat-label">${type}:</span>
                <span class="stat-value">${count}</span>
            `;
            statsContainer.appendChild(statItem);
        }
    }
    
    // Fonctions utilitaires
    function addActivity(message) {
        const activityList = document.getElementById('activity-list');
        if (!activityList) return;
        
        const li = document.createElement('li');
        li.textContent = `${new Date().toLocaleString()}: ${message}`;
        activityList.prepend(li);
    }
    
    function formatDate(dateString) {
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        return new Date(dateString).toLocaleDateString('fr-FR', options);
    }
    
    function getStatusText(status) {
        const statusText = {
            'pending': 'En attente',
            'approved': 'Approuvé',
            'rejected': 'Rejeté'
        };
        return statusText[status] || status;
    }
    
    // Écouteur pour le filtre des congés
    document.getElementById('leave-filter')?.addEventListener('change', renderLeaveList);
    
});
const menuLinks = document.querySelectorAll('nav ul li a');
const sections = document.querySelectorAll('.content-section');

menuLinks.forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();

        // retire active sur tous
        sections.forEach(sec => sec.classList.remove('active'));
        menuLinks.forEach(l => l.classList.remove('active'));

        // ajoute active sur la section et le lien cliqué
        const sectionId = link.dataset.section;
        document.getElementById(sectionId).classList.add('active');
        link.classList.add('active');
    });
});
// Remplacer la fonction loadSampleData par:
async function loadData() {
  try {
    const [employeesRes, leavesRes, evaluationsRes] = await Promise.all([
      fetch('/api/employees').then(res => res.json()),
      fetch('/api/leaves').then(res => res.json()),
      fetch('/api/evaluations').then(res => res.json())
    ]);
    
    employees = employeesRes;
    leaves = leavesRes;
    evaluations = evaluationsRes;
    
    renderEmployeeList();
    renderLeaveList();
    renderEvaluationList();
    updateDashboard();
  } catch (error) {
    console.error('Erreur lors du chargement des données:', error);
  }
}

// Modifier la fonction handleEmployeeForm pour utiliser fetch
async function handleEmployeeForm(e) {
  e.preventDefault();
  
  const employeeId = document.getElementById('employee-id').value;
  const employeeData = {
    lastName: document.getElementById('last-name').value,
    firstName: document.getElementById('first-name').value,
    position: document.getElementById('position').value,
    department: document.getElementById('department').value,
    hireDate: document.getElementById('hire-date').value
  };
  
  try {
    let response;
    if (employeeId) {
      response = await fetch(`/api/employees/${employeeId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(employeeData)
      });
      addActivity(`Employé modifié: ${employeeData.firstName} ${employeeData.lastName}`);
    } else {
      response = await fetch('/api/employees', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(employeeData)
      });
      const newEmployee = await response.json();
      employeeData.id = newEmployee.id;
      addActivity(`Employé ajouté: ${employeeData.firstName} ${employeeData.lastName}`);
    }
    
    employeeModal.style.display = 'none';
    await loadData(); // Recharger les données depuis le serveur
  } catch (error) {
    console.error('Erreur lors de la sauvegarde:', error);
  }
}
async function handleEmployeeForm(e) {
  e.preventDefault();
  
  const employeeData = {
    lastName: document.getElementById('last-name').value,
    firstName: document.getElementById('first-name').value,
    position: document.getElementById('position').value,
    department: document.getElementById('department').value,
    hireDate: document.getElementById('hire-date').value
  };

  try {
    const response = await fetch('/api/employees', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(employeeData)
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Erreur serveur');
    }

    const newEmployee = await response.json();
    console.log('Employé créé:', newEmployee); // Ajoutez ce log
    
    employeeModal.style.display = 'none';
    await loadData();
    alert('Employé enregistré avec succès!');
  } catch (error) {
    console.error('Erreur:', error);
    alert(`Erreur: ${error.message}`);
  }
}