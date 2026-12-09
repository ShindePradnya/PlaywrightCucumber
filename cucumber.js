export default {
    default:{
        // path of feature file
        paths:["features/*.feature"],

        // path of step definition files
        require:['features/stepDefinition/StepDefinition.js'],

        parallel:3,

        format:['progress']

        //reporting
    }



}