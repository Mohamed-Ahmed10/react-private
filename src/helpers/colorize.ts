export function generateRandomHexColor() {
    // Generate a random number up to 0xFFFFFF (16777215 in decimal)
    const randomNumber = Math.floor(Math.random() * 0xFFFFFF);
    // Convert to a hexadecimal string
    let color = randomNumber.toString(16);

    // Pad with leading zeros if the string is less than 6 characters long
    color = color.padStart(6, '0');

    return `#${color.toUpperCase()}`;
}
