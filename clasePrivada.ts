class Car {
    private make: string;
    constructor(make: string) {
        this.make = make;
    }
    getMake(): string {
        return this.make;
    }
}

const car = new Car("Ford");
console.log(car.getMake());
