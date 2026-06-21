let ganhos = 0;
let despesas = 0;
let lista = [];

function login() {
  const pass = document.getElementById("password").value;
  if (pass === "1234") {
    document.getElementById("loginScreen").classList.remove("active");
    document.getElementById("dashboard").classList.add("active");
  } else {
    alert("Senha incorreta");
  }
}

function atualizar() {
  document.getElementById("ganhos").innerText = "€" + ganhos;
  document.getElementById("despesas").innerText = "€" + despesas;
  document.getElementById("saldo").innerText = "€" + (ganhos - despesas);

  const ul = document.getElementById("lista");
  ul.innerHTML = "";

  lista.slice().reverse().forEach(item => {
    const li = document.createElement("li");
    li.innerText = item;
    ul.appendChild(li);
  });
}

function addGanho() {
  const valor = parseFloat(prompt("Valor ganho:"));
  if (!isNaN(valor)) {
    ganhos += valor;
    lista.push("+ €" + valor + " ganho");
    atualizar();
  }
}

function addDespesa() {
  const valor = parseFloat(prompt("Valor gasto:"));
  if (!isNaN(valor)) {
    despesas += valor;
    lista.push("- €" + valor + " despesa");
    atualizar();
  }
}

atualizar();
