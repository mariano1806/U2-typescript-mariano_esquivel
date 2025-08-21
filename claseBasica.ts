class Car {
    make: string = "";

    drive() {
        console.log(`Driving a ${this.make}`);
    }
}

const car = new Car();
car.make = "BMW";
car.drive();
