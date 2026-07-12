// Provide a default fallback value of 0.20 (20%) if no tipPercent is passed
export const calculateTip = (total, tipPercent = 0.20) => {
    const tip = total * tipPercent;
    return total + tip;
};
