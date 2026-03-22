const fs = require('fs').promises;
const path = require('path');
const Person = require('./person');

async function loadCSV(fileName) {
    const filePath = path.join(__dirname, '..', 'data', fileName);
    // const filePath = path.join(__dirname, fileName);
    const data = await fs.readFile(filePath, 'utf-8');
    const lines = data.trim().split('\n');

    const people = [];
    for (let i = 1; i < lines.length; i++) {
        const values = lines[i].split(',');
        people.push(new Person(values[0], values[1], values[2]));
    }
    return people;
}
module.exports = loadCSV;