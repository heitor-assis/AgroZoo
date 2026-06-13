document.addEventListener("DOMContentLoaded", function () {
    
    // --- LÓGICA DO SIMULADOR DE CAPACIDADE DE PASTO ---
    const btnSimular = document.getElementById("btn-simular");
    const inputHectares = document.getElementById("hectares");
    const selectPasto = document.getElementById("tipo-pasto");
    const blocoResultado = document.getElementById("resultado-simulador");

    btnSimular.addEventListener("click", function () {
        const hectares = parseFloat(inputHectares.value);
        const condicao = selectPasto.value;

        blocoResultado.style.display = "block";

        if (isNaN(hectares) || hectares <= 0 || condicao === "0") {
            blocoResultado.style.borderColor = "red";
            blocoResultado.innerHTML = "<p style='color: red;'>Por favor, insira um valor válido de hectares e selecione a qualidade da pastagem.</p>";
            return;
        }

        let fatorLotação = 0;
        if (condicao === "baixa") fatorLotação = 0.5;
        if (condicao === "media") fatorLotação = 1.0;
        if (condicao === "alta")  fatorLotação = 3.0;

        // UA = Unidade Animal (Equivale a um animal de 450kg)
        const capacidadeTotal = Math.floor(hectares * fatorLotação);

        blocoResultado.style.borderColor = "var(--verde)";
        blocoResultado.innerHTML = `
            <h3>📊 Estimativa AgroZootécnica:</h3>
            <p>Sua área possui capacidade ideal recomendada para suportar até <strong>${capacidadeTotal} UA</strong> (Unidades Animais).</p>
            <p><small>*Uma UA equivale a um animal adulto de 450 kg. O manejo correto evita o sobrepastoreio e preserva o ecossistema.</small></p>
        `;
    });

    // --- FORMULÁRIO DE CONTATO (Simulação) ---
    const formContato = document.getElementById("form-contato");
    const msgSucesso = document.getElementById("msg-sucesso");

    formContato.addEventListener("submit", function (evento) {
        evento.preventDefault(); 
        const nome = document.getElementById("nome").value;

        msgSucesso.textContent = `Obrigado pelo contato, ${nome}! Seus dados foram validados e nossa equipe técnica responderá em breve através do e-mail fornecido.`;
        formContato.reset();
    });
});
