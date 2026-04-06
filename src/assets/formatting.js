export const currencyFormatter = new Intl.NumberFormat('en-INDIA', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
});