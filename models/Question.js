const mongoose = require('mongoose')

const QuestionSchema = mongoose.Schema({

    question :{type : String},
    options : [String],
    answer : {type : String}

});

module.exports = mongoose.model('questions',QuestionSchema)