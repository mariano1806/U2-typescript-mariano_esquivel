class Car {
    make: string;
    constructor(make: string) {
        this.make = make;
    }
    drive() {
        console.log(`Driving a ${this.make}`);
    }
}

class ElectricCar extends Car {
    batteryLife: number;
    constructor(make: string, batteryLife: number) {
        super(make); 
        this.batteryLife = batteryLife;
    }
    charge() {
        console.log(`Cargando el coche ${this.make}...`);
    }
}

const tesla = new ElectricCar("Tesla", 85);
tesla.drive();  
tesla.charge();  