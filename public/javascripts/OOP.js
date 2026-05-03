class Car {
    constructor(name,model){
        this.name = name;
        this.model = model;

    }
    start(){
        console.log("Car is Starting..");
    }
}

class ElectirCar extends Car{
    start(){
        console.log("Electric Car start silently.")
    }
}

class SuvCar extends Car{
    start(){
        console.log("Car start with small sound.")
    }
}

const car = new Car("totoya m1","Totoya");
const ecar = new ElectirCar();
const scar = new SuvCar();
car.start();
ecar.start();
scar.start();