//1. Class
//2. Read only Properties
//3. Optional property
class workerdetails
{
readonly workerid:number;
workername:string;
workeremail?:string
static organizationName:string="Capgemini"
constructor(Wid:number,Wname:string,Wemail?:string)
{
this.workerid=Wid;
this.workername=Wname;
this.workeremail=Wemail;
}
//Method
workerinfo()
{
console.log("Worker id is:", this.workerid)
console.log("Worker name is:",this.workername)
if(this.workeremail)
{
console.log("Worker email is:",this.workeremail)
}
else
{
console.log("Worker email id not provided")
}
console.log("Organization name is:",workerdetails.organizationName) //access static properties with class name
}
//static object to change static method
static changeorganizationName(newName:string):void
{
workerdetails.organizationName=newName;
}

}
//create object
let W1=new workerdetails(104,"rockey")
let W2=new workerdetails(120,"Rohan","ro12@gmail.com")
W1.workerinfo()
W2.workerinfo()

//trying to change read-only properties
//W1.workerid=204 readonly properties can't change


//change static school name
workerdetails.changeorganizationName("Cognizant")
W1.workerinfo()
W2.workerinfo()



class over{
    constructor();
    constructor(a:number,b:number)
    constructor(a?:number,b?:number)
    {
      if(a!==undefined && b!==undefined)
    {
        console.log("sum of number:",a+b)
    }
    else
    {
        console.log("Number not defined")
    }
    //method 
    add(a:Number,b:Number):Number
    add(a:Number,b:Number,c?:Number):Number
    add(a:Number,b:Number,c?:Number):Number
    {
        if(c!==undefined)
        {
            return(a+b+c);
        }
        return(a+b)

    }

}

