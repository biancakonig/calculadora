var numescolhido, resultado;

function adcnum(valor) {
  document.getElementById("visor").value += valor;
}
function limpartela() {
  document.getElementById("visor").value = " ";
}
function adcoperacao(opc) {
  escolha = opc;
  if (opc == 1 || opc == 2 || opc == 3 || opc == 4) {
    n1 = parseFloat(document.getElementById("visor").value);
    limpartela();
  }
}
function igual() {
  if (escolha == 1) {
    resultado = n1 / parseFloat(document.getElementById("visor").value);
    document.getElementById("visor").value = resultado;
  }
  if (escolha == 2) {
    resultado = n1 * parseFloat(document.getElementById("visor").value);
    document.getElementById("visor").value = resultado;
  }
  if (escolha == 3) {
    resultado = n1 - parseFloat(document.getElementById("visor").value);
    document.getElementById("visor").value = resultado;
  }
  if (escolha == 4) {
    resultado = n1 + parseFloat(document.getElementById("visor").value);
    document.getElementById("visor").value = resultado;
  }
}
