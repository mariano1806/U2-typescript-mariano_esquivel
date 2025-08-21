class Car {
    make: string;
    constructor(make: string) {
        this.make = make;
    }
    drive() {
        console.log(`Driving a ${this.make}`);
    }
}

const car = new Car("Ford");
car.drive();
