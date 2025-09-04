//mongoose load from library
const mongoose=require('mongoose');
//let's connect mongodb first
mongoose.connect("mongodb://localhost:27017/testdb")

.then(async() => {
    const Student= mongoose.model("Student", {name:String, age:Number,depatment:String,city:String})
    //Insert 
        await Student.create({name:"Rithu", age:18,depatment:"MTRS",city:"Sathy"});
        await Person.create({name:"Sri", age:20,depatment:"MECH",city:"Erode"});
        await Person.create({name:"Suba", age:20,depatment:"CSE",city:"Cbe"});
        await Person.create({name:"Prathu", age:20,depatment:"IT",city:"Perudurai"});
        console.log("Four Persons inserted");
    //Read
        const allpeople= await Person.find();
        console.log("All Ppeople:",allpeople);
    //Update
        await Person.updateOne({name:"Rithu"},{age:19});
        console.log("Rithu age is updated 20")
    //Delete
        await Person.deleteOne({name:"Sri"});
        console.log("Sri deleted")
        //youngest one
        const youngest =await Person.find().sort({age:1}).limit(1);
         console.log("successfully",youngest)
         //eldest 
         const eldest=await Person.find().sort({age:-1}).limit(1);
         console.log("successfully",eldest)

    await mongoose.disconnect();
})
.catch(err => console.error(err));
