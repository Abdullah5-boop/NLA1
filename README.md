
1. What are some differences between interfaces and types in TypeScript? 

ans: 

১. একটি ইন্টারফেস inheritance পাওয়া যেতে পারে, কিন্তু টাইপ inheritance পাওয়া যায় না
২. ইন্টারফেসের একটি marge বৈশিষ্ট্য আছে, কিন্তু টাইপের নেই
৩. একটি টাইপের ভিন্ন বৈশিষ্ট্য আছে। যেমন: primitives, unions, intersections, tuples



3. Explain the difference between any, unknown, and never types in TypeScript.
ans
any: "any" কীওয়ার্ডটি যেকোনো মান ধারণ করতে পারে
example:
let a: any;
a= 5;
a= "hello"


Unknown: unknown কীওয়ার্ড আপনাকে একটি মানের ধরণ পরীক্ষা করতে বাধ্য করবে.
 
let Number: unknown;
Number = 5;
Number= "hello";
Number.toUpperCase(); 
if (typeof Number === "string") {
  console.log(value.toUpperCase()); 
}

Never:এটি একটি ফাংশনকে রিটার্নে সীমাবদ্ধ করতে ব্যবহৃত হয়।

function throwError(message: string): never {
  throw new Error(message);
}

function infiniteLoop(): never {
  while (true) {}
}



































