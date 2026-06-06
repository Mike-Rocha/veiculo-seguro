let dados = [];

function gerarRelatorio() {
    document.getElementById("loading").style.display = "block";
    document.getElementById("noData").style.display = "none";

    setTimeout(() => {
        const usuario = document.getElementById('usuario').value;
        const tipo = document.getElementById('tipo').value;
        const inicio = document.getElementById('inicio').value;
        const fim = document.getElementById('fim').value;

        // Dados simulados (depois você substitui por API)
        dados = [
            { data: "2025-11-06", usuario: "Mike", tipo: "consultas", desc: "Consulta de placa ABC-1234" },
            { data: "2025-11-05", usuario: "Ana", tipo: "consultas", desc: "Consulta de placa XYZ-9999" },
            { data: "2025-11-04", usuario: "Roberto", tipo: "usuarios", desc: "Cadastro de novo usuário" }
        ];

        dados = dados.sort((a, b) => b.data.localeCompare(a.data));

        const tbody = document.querySelector("#tabelaRelatorio tbody");
        tbody.innerHTML = "";

        const filtrado = dados.filter(d =>
            (!usuario || d.usuario === usuario) &&
            (!tipo || d.tipo === tipo) &&
            (!inicio || d.data >= inicio) &&
            (!fim || d.data <= fim)
        );

        document.getElementById("loading").style.display = "none";

        if (filtrado.length === 0) {
            document.getElementById("noData").style.display = "block";
            document.getElementById("totalRegistros").innerText = "";
            return;
        }

        filtrado.forEach(item => {
            tbody.innerHTML += `
                <tr>
                    <td>${item.data.split('-').reverse().join('/')}</td>
                    <td>${item.usuario}</td>
                    <td>${item.tipo}</td>
                    <td>${item.desc}</td>
                </tr>`;
        });

        document.getElementById("totalRegistros").innerText = `Total de registros: ${filtrado.length}`;
    }, 800);
}

function limparFiltros() {
    document.querySelectorAll("input, select").forEach(el => el.value = "");
}

function filtrarTabela() {
    const termo = document.getElementById("busca").value.toLowerCase();
    document.querySelectorAll("#tabelaRelatorio tbody tr").forEach(tr => {
        tr.style.display = tr.innerText.toLowerCase().includes(termo) ? "" : "none";
    });
}

function exportCSV() {
    if (!dados.length) return alert("Nenhum dado para exportar!");

    let csv = "Data,Usuario,Tipo,Descrição\n";
    dados.forEach(d => {
        csv += `${d.data},${d.usuario},${d.tipo},${d.desc}\n`;
    });

    const blob = new Blob([csv], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "relatorio.csv";
    a.click();
}

function setPeriodo(dias) {
    const hoje = new Date();
    const inicio = new Date();
    inicio.setDate(hoje.getDate() - dias);

    document.getElementById("inicio").value = inicio.toISOString().split("T")[0];
    document.getElementById("fim").value = hoje.toISOString().split("T")[0];
}

function voltar() {
    window.location.href = 'painel_administrador.html';
  }