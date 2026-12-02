const EventEmitter = require("events");

const eventEmitter = new EventEmitter();

eventEmitter.on("userRegistered", (username) => {
    console.log(`Event: New user registered - ${username}`);
});

eventEmitter.on("noteCreated", (title) => {
    console.log(`Event: New note created - ${title}`);
});

module.exports = eventEmitter;