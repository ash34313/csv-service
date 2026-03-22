const loadCSV = require('./csvLoader');
const people = loadCSV('data.csv');
people.forEach(p => console.log(p.getDetails()));

// Search Utilities
function searchByName(people, name) {
    return people.filter(p => p.name.toLowerCase() === name.toLowerCase());
}

function searchByCity(people, city) {
    return people.filter(p => p.city.toLowerCase() === city.toLowerCase());
}

function filterByAge(people, min, max) {
    return people.filter(p => p.age >= min && p.age <= max);
}
module.exports = { searchByName, searchByCity, filterByAge };

if (require.main === module) {
    (async () => {
        const people = await loadCSV('data.csv');
        people.forEach(p => console.log(p.getDetails()));
    })();
}

searchByName([], 'test');