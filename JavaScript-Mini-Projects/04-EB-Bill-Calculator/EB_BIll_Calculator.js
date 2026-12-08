// EB Bill Calculator — progressive slab calculation.
const rates = [
  { limit: 50, rate: 0.75 },
  { limit: 100, rate: 1.00 },
  { limit: 100, rate: 1.30 },
  { limit: Infinity, rate: 1.50 }
];

function calculateBillAmount(units) {
  let remainingUnits = units;
  let total = 0;

  for (const slab of rates) {
    if (remainingUnits <= 0) break;
    const unitsInSlab = Math.min(remainingUnits, slab.limit);
    total += unitsInSlab * slab.rate;
    remainingUnits -= unitsInSlab;
  }

  return total;
}

const form = document.getElementById('bill-form');
const input = document.getElementById('inp');
const billOutput = document.getElementById('bill');
const errorMessage = document.getElementById('error-message');
const currencyFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const rawValue = input.value.trim();
  const units = Number(rawValue);

  if (rawValue === '' || !Number.isFinite(units) || units < 0) {
    errorMessage.textContent = 'Please enter a valid number of units (zero or more).';
    billOutput.textContent = '—';
    input.setAttribute('aria-invalid', 'true');
    input.focus();
    return;
  }

  errorMessage.textContent = '';
  input.removeAttribute('aria-invalid');
  billOutput.textContent = currencyFormatter.format(calculateBillAmount(units));
});
