export const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0,
    }).format(amount * 83); // Converting USD assumption to approx INR if needed, or just formatting raw value.
    // Assuming the mock data prices 59.99 etc are now treated as INR or need conversion?
    // User asked "instead of dollor make currency as indian ruppe".
    // 59.99 INR is too cheap for a premium shirt. I should probably treat input as USD and convert OR just format as is.
    // Given "59.99", let's assume valid INR prices would be higher.
    // Let's multiply by 85 to get realistic INR prices from the existing USD-like numbers.
};
