//parent 
class car
{
    name:string;
    model:string;
    colour:string
    constructor(name:string,model:string,colour:string)
    {
        this.name=name;
        this.model=model;
        this.colour=colour;
    }
    //method
    start()
    {
        console.log("car starting")
    }
    stop()
    {
    console.log(" car has been stopped")
    }
displayinfo()
{
    console.log(`${this.name} has Model number ${this.model} in ${this.colour} clour`)
}
    
}

//child
class honda extends car
{
price:number;
seatingcapacity:number
speed:number;
constructor(name:string,model:string,colour:string,price:number,sc:number,sp:number)
{
super(name,model,colour);
this.price=price;
this.seatingcapacity=sc;
this.speed=sp;
}
//method
homdainfo()
{
console.log(`this car has seatincapacity is ${this.seatingcapacity} and price is ${this.price}`)
}
start()
{
console.log("honda has been started")
}
}

//object
let H1=new honda("toyota","12we","blue", 111100000,8,200)
H1.homdainfo()
H1.displayinfo()
H1.start()
H1.stop()

//

