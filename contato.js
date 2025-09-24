document.getElementById("formContato").addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = {
    nome: e.target.nome.value,
    email: e.target.email.value,
    mensagem: e.target.mensagem.value,
  };

  const response = await fetch("/enviar", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(formData),
  });

  const result = await response.json();
  document.getElementById("status").innerText = result.message;
});
