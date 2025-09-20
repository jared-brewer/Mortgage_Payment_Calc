const $ = (id) => document.getElementById(id);
const fmt = (n) =>
    isFinite(n) ? n.toLocaleString(undefined, { style: "currency", currency: "USD" }) : "$0";

function calcMonthly() {
    const price = Number($("price").value || 0);
    const down = Number($("down").value || 0);
    const years = Number($("termYears").value || 0);
    const apr = Number($("rate").value || 0);

    const taxesAnnual = Number($("taxesAnnual").value || 0);
    const insAnnual = Number($("insAnnual").value || 0);
    const hoaAnnual = Number($("hoaAnnual").value || 0);

    const loan = Math.max(0, price - down);
    const n = years * 12;                 // months
    const r = (apr / 100) / 12;           // monthly rate

  // Principal & Interest (amortization)
    let pi = 0;
    if (loan > 0 && n > 0) {
    if (r === 0) {
        pi = loan / n;
    } else {
        const pow = Math.pow(1 + r, n);
        pi = loan * (r * pow) / (pow - 1);
    }
    }

  // Monthly add-ons
    const taxesM = taxesAnnual / 12;
    const insM = insAnnual / 12;
    const hoaM = hoaAnnual / 12;

    const total = pi + taxesM + insM + hoaM;

  // First month split
    const interest1 = loan * r;
    const principal1 = Math.max(0, pi - interest1);

  // Update UI
    $("piMonthly").textContent = fmt(pi);
    $("taxesMonthly").textContent = fmt(taxesM);
    $("insMonthly").textContent = fmt(insM);
    $("hoaMonthly").textContent = fmt(hoaM);
    $("totalMonthly").textContent = fmt(total);
    $("principalMonth1").textContent = fmt(principal1);
    $("interestMonth1").textContent = fmt(interest1);

    $("results").style.display = "block";
}

$("calcBtn").addEventListener("click", calcMonthly);

document.addEventListener("keydown", (e) => {
    if (e.key === "Enter") calcMonthly();
});

