var express = require('express');
var router = express.Router();

var datastore = require('./datastore.js');

var User;

datastore.init().then (function (data) {
  User = data;  
});

router.get("/", function (request, response) {
  var dbUsers=[];
  User.findAll().then(function(users) { // find all entries in the users tables
    users.forEach(function(user) {
      dbUsers.push([user.firstName,user.lastName]); // adds their info to the dbUsers value
    });
    response.send(dbUsers); // sends dbUsers back to the page
  });
});

// creates a new entry in the users table with the submitted values
router.post("/", function (request, response) {
  User.create({ firstName: request.query.fName, lastName: request.query.lName});
  response.sendStatus(200);
});

// drops the table users if it already exists, populates new users table it with just the default users.
router.get("/reset", function (request, response) {
  datastore.setup();
  response.redirect("/");
});

// removes all entries from the users table
router.get("/clear", function (request, response) {
  User.destroy({where: {}});
  response.redirect("/");
});

module.exports = {
  router: router
}