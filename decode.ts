function getCapitalLetters(input: string): string {
    return input.split('').filter(char => char >= 'A' && char <= 'Z').join('');
}

const userInput = prompt("Enter encoded message") || "";
const capitals = getCapitalLetters(userInput);

console.log("Decoded:", capitals);
