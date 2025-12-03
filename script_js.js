// Exemplo de chamada à API (Apps Script convertido em Web App)
// Substituir pela URL real depois do deploy
const API_URL = "https://script.google.com/macros/s/SEU_DEPLOY/exec";

// Carrega dashboard
async function loadDashboard() {
  const res = await fetch(`${API_URL}?action=dashboard`);
  const data = await res.json();

  const container = document.getElementById("team-list");
  container.innerHTML = "";

  data.forEach(team => {
    const div = document.createElement("div");
    div.className = "team-card";
    div.innerHTML = `
      <strong>${team.nome}</strong><br>
      Saldo: ${team.saldo}
      <br><button onclick="loadExtract('${team.id}')">Ver extrato</button>
    `;
    container.appendChild(div);
  });
}

// Carrega extrato do time
async function loadExtract(teamId) {
  const res = await fetch(`${API_URL}?action=extract&id=${teamId}`);
  const data = await res.json();

  const container = document.getElementById("extract-content");
  container.innerHTML = "";

  data.forEach(item => {
    const div = document.createElement("div");
    div.innerHTML = `${item.data} — ${item.desc} — ${item.valor}`;
    container.appendChild(div);
  });
}

// Inicializa
loadDashboard();