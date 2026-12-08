// class User1{
//    constructor(name, age){
//       this.name = name
//       this.age = age
//    }
// }

// let user = new User("Иван", 25)
// let user1 = new User("Maga", 25)
// let user2 = new User("Alex", 25)
// console.log(user);
// console.log(user1);
// console.log(user2);







class User{
    constructor(marka, model,age,color){
       this.marka = marka
       this.age = age
       this.model = model
       this.color = color

     
    }
    getMarka(){
        return this.marka
        
       }
       getModel(){
        return this.model
       }

       getInfo(){
        return this.User, this.model, this.age, this.color
       }
 }

 let user = new User("Bmw", 2025, "m5","red")
 console.log(user.getMarka());
 console.log(user.getModel());
 console.log(user.getInfo());

let user1 = new User("Mers",2022,221,"black")
let user2 = new User("audi", 2026,"neznay","white")
let user3 = new User("lada", 2027,"granta","white")

console.log(user);
console.log(user1);
console.log(user2);
console.log(user3);

