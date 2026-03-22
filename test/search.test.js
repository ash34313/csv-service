const test = require("node:test");
const assert = require("node:assert");
const Person = require('./person');
const { searchByName, searchByCity, filterByAge } = require('./index');

test('simple addition', () => {
    assert.strictEqual(2 + 2, 4);
});


const testPeople = [
    new Person('Alice', 25, 'New York'),
    new Person('Bob', 30, 'Los Angeles'),
    new Person('Charlie', 35, 'Chicago')
];

test('searchByName', () => {
    const result = searchByName(testPeople, 'alice');
    assert.strictEqual(result.length, 1, 'Should find exactly one person');
    assert.strictEqual(result[0].name, 'Alice');
});

test('searchByCity', () => {
    const result = searchByCity(testPeople, 'Chicago');
    assert.strictEqual(result.length, 1);
    assert.strictEqual(result[0].city, 'Chicago');
    assert.strictEqual(result[0].name, 'Charlie');
});

test('filterByAge', () => {
    const result = filterByAge(testPeople, 25, 30);
    assert.strictEqual(result.length, 2, 'Should find Alice (25) and Bob (30)');
    assert.ok(result.some(p => p.name === 'Alice'));
    assert.ok(result.some(p => p.name === 'Bob'));
});