const fs = require('fs').promises;
const path = require('path');

module.exports = function getFile (way) {
    return fs.readFile(path.join(__dirname, way))
};