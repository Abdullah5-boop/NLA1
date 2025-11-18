
type InputType = string | number | boolean;


const formatValue = (input:InputType)=>{
    if (typeof input === 'string') {

        return input.toUpperCase();
    } else if (typeof input === 'number') {
        return input * 10; 
    } else if (typeof input === 'boolean') {
        return !input; 
    }
}







type inputType = string | number[];
const getLength = (input: inputType): number => {
  if (typeof input === "string") {
    return input.length;
  } else if (Array.isArray(input)) {
    return input.length;
  }
  
  return 0;

};






class Person{
    name: string;
    age: number;

    constructor(name: string, age: number){
        this.name = name;
        this.age = age;
        // this.value = value
    }

    getDetails () : string
    {
        return `'Name: ${this.name}, Age: ${this.age}'`;
    }

}
const person1 = new Person('John Doe', 30);


const person2 = new Person('Alice', 25);






type book={
    title:string;
    rating:number
}

let booksArray :book []=[
 { title: 'Book A', rating: 4.5 },
  { title: 'Book B', rating: 3.2 },
  { title: 'Book C', rating: 5.0 },
]

const  filterByRating= (input: book[]):book[]=>{
let filterData =   input.filter(book=>book.rating>=4)

return filterData
}







type User = {
    id: number;
    name: string;
    email: string;
    isActive: boolean;

};

const users: User[] = [
  { id: 1, name: 'Rakib', email: 'rakib@example.com', isActive: true },
  { id: 2, name: 'Asha', email: 'asha@example.com', isActive: false },
  { id: 3, name: 'Rumi', email: 'rumi@example.com', isActive: true },
];


const filterActiveUsers=(input :User[])=>{
    let active = input.filter(user=>user.isActive===true)
    return active

}










interface Book{
    title:string;
    author:string;
    publishedYear:number;
    isAvailable :boolean;
  
}

const myBook:Book={
    title:"The Great Gatsby",
    author:"F. Scott Fitzgerald",
    publishedYear:1925,
    isAvailable:true, 
}

const printBookDetails=(book:Book):string=>{
     let str = book.isAvailable ? "Yes" : "No";
    return `Title: ${book.title}, Author: ${book.author}, Published: ${book.publishedYear}, Available: ${str}`

}
printBookDetails(myBook);




let newArray: number[] = [1, 2, 3, 4, 5];
let newArray2: number[] = [3, 4, 5, 6, 7];

const getUniqueValues = (a1: number[], a2: number[]): number[] => {
  let resultArray: number[] = [...a1];
  a2.map((num) => {
    if (!resultArray.includes(num)) {
      resultArray.push(num);
    }
  });
  return resultArray;
};








type product = {
  name: string;
  price: number;
  quantity: number;
  discount?: number;
};

const calculateTotalPrice = (products: product[]): number => {
  let totalPrice = 0;
 let result =  products.reduce((acc, curr): number => {
    if (curr["discount"] !== undefined) {
      totalPrice += curr.price * curr.quantity;
      let discount = (totalPrice * curr.discount) / 100;
      acc += totalPrice - discount;
        totalPrice = 0;
      return acc;
    } else {
      acc += curr.price * curr.quantity;

      return acc;
    }
  }, 0);

  return result;
};

const products = [
  { name: "Pen", price: 10, quantity: 2 },
  { name: "Notebook", price: 25, quantity: 3, discount: 10 },
  { name: "Bag", price: 50, quantity: 1, discount: 20 },
];
calculateTotalPrice(products);


