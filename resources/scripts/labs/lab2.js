function filterNumbers() {
    const input = document.getElementById('numberInput').value;
    const invalidCharacters = /[^0-9, ]/;

    if (invalidCharacters.test(input)) {
        alert("Содержатся недопустимые символы");
        return;
    }

    const numbers = input.split(',').map(num => parseFloat(num.trim()));
    const result = numbers.filter(num => num > 10);
    document.getElementById('numberOutput').value = result.join('\n');
}

        
function combineStrings() {
    const input = document.getElementById('stringInput').value;
    const words = input.split(',').map(word => word.trim());
    const result = words.join(' ');
    document.getElementById('stringOutput').value = result;
}