const inputSalario = document.getElementById("salario");
const selectTipoPago = document.getElementById("tipo-pago");
const btnCalcular = document.getElementById("calcular");

const resAfp = document.getElementById("res-afp");
const resSfs = document.getElementById("res-sfs");
const resIsr = document.getElementById("res-isr");
const resNeto = document.getElementById("res-neto");

function formatearMoneda(monto) {
  return `RD$ ${monto.toLocaleString("es-DO", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function calcularNomina() {
  const sueldoMensual = parseFloat(inputSalario.value) || 0;

  if (sueldoMensual <= 0) {
    resAfp.textContent = "RD$ 0.00";
    resSfs.textContent = "RD$ 0.00";
    resIsr.textContent = "RD$ 0.00";
    resNeto.textContent = "RD$ 0.00";
    return;
  }

  let afp = sueldoMensual * 0.0287;
  let sfs = sueldoMensual * 0.0304;
  const sueldoImponible = sueldoMensual - (afp + sfs);
  let isr = 0;

  if (sueldoImponible > 72260.25) {
    isr = (sueldoImponible - 72260.25) * 0.25 + 6648.0;
  } else if (sueldoImponible > 52027.42) {
    isr = (sueldoImponible - 52027.42) * 0.2 + 2601.33;
  } else if (sueldoImponible > 34685.0) {
    isr = (sueldoImponible - 34685.0) * 0.15;
  }

  let sueldoNeto = sueldoMensual - afp - sfs - isr;

  if (selectTipoPago.value === "quincenal") {
    afp = afp / 2;
    sfs = sfs / 2;
    isr = isr / 2;
    sueldoNeto = sueldoNeto / 2;
  }

  resAfp.textContent = formatearMoneda(afp);
  resSfs.textContent = formatearMoneda(sfs);
  resIsr.textContent = formatearMoneda(isr);
  resNeto.textContent = formatearMoneda(sueldoNeto);
}

btnCalcular.addEventListener("click", calcularNomina);
selectTipoPago.addEventListener("change", calcularNomina);
