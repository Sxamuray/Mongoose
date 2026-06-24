require('dotenv').config();
const mongoose = require('mongoose');

// hook up to Atlas using the URI from .env
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

// person schema — name is required, foods stored as string array
const personSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  favoriteFoods: [String]
});

const Person = mongoose.model('Person', personSchema);

// create one person and save it to the DB
const createAndSavePerson = (done) => {
  const person = new Person({
    name: 'Jane Doe',
    age: 25,
    favoriteFoods: ['Pizza', 'Cheese']
  });

  person.save(function (err, data) {
    if (err) return console.log(err);
    done(null, data);
  });
};

// bulk insert — handy for seeding data
const createManyPeople = (arrayOfPeople, done) => {
  Person.create(arrayOfPeople, function (err, people) {
    if (err) return console.log(err);
    done(null, people);
  });
};

// find everyone with a matching name
const findPeopleByName = (personName, done) => {
  Person.find({ name: personName }, function (err, data) {
    if (err) return console.log(err);
    done(null, data);
  });
};

// grab the first person who likes a given food
const findOneByFood = (food, done) => {
  Person.findOne({ favoriteFoods: food }, function (err, data) {
    if (err) return console.log(err);
    done(null, data);
  });
};

// look up a single person by their _id
const findPersonById = (personId, done) => {
  Person.findById(personId, function (err, data) {
    if (err) return console.log(err);
    done(null, data);
  });
};

// old-school update: find, tweak, then save
const findEditThenSave = (personId, done) => {
  Person.findById(personId, function (err, person) {
    if (err) return console.log(err);
    person.favoriteFoods.push('hamburger');
    person.save(function (err, data) {
      if (err) return console.log(err);
      done(null, data);
    });
  });
};

// update age to 20 by name, return the new doc
const findAndUpdate = (personName, done) => {
  Person.findOneAndUpdate(
    { name: personName },
    { age: 20 },
    { new: true },
    function (err, data) {
      if (err) return console.log(err);
      done(null, data);
    }
  );
};

// delete one person by _id
const removeById = (personId, done) => {
  Person.findByIdAndRemove(personId, function (err, data) {
    if (err) return console.log(err);
    done(null, data);
  });
};

// wipe out every person named Mary
const removeManyPeople = (done) => {
  Person.remove({ name: 'Mary' }, function (err, data) {
    if (err) return console.log(err);
    done(null, data);
  });
};

// chain helpers: burrito fans, sorted, top 2, age hidden
const queryChain = (done) => {
  Person.find({ favoriteFoods: 'burrito' })
    .sort({ name: 'asc' })
    .limit(2)
    .select('-age')
    .exec(function (err, data) {
      if (err) return console.log(err);
      done(null, data);
    });
};

module.exports = {
  createAndSavePerson,
  createManyPeople,
  findPeopleByName,
  findOneByFood,
  findPersonById,
  findEditThenSave,
  findAndUpdate,
  removeById,
  removeManyPeople,
  queryChain
};
