# Title: The core difference between type aliases and interfaces in TypeScript and which should you use?

# Introduction: 
In TypeScript, there are two ways to describe the shape of data: one is type aliases, and the other one is interface. They look similar at first, but they work differently in serious situations. Knowing their difference helps you write cleaner code.

Detailed Explanation with Code Examples:
Interfaces are best for object declaration. You can extend them, duplicate them, and the same interface can be declared again to add new properties. TypeScript developers say in their documentation to use interfaces where they are usable. For create interface must be need to start with interface keyword.

Example:

```Typescript
interface User {
   name: "Asad";
   age: 21;
}
```

//now User has both name and age

Type aliases are more flexible. They can describe primitives, tuples, and functions, which interfaces cannot. You can create custom types using type aliases. In this type, we can declare strings, numbers, booleans, etc. When you work with nested objects, it is easier to use type aliases.

Example:
```Typescript
type Address = {
    thana: string;
    zip: number;
}

type User = {
    name: string;
    age: number;
    address: Address;
}

const user: User ={
    name: "asad",
    age: 21,
    address: {
        thana: "Dimla",
        zip: 5350,
    }
}
```
Use interfaces for object shapes. Use type aliases for primitive and complex combinations.

Conclusion:

There is no single winner. Interfaces are clearer for objects and extension, while type aliases are stronger for unions and flexible types. Choose the one that fits the data you are describing, and stay consistent in your project.


make this file perfect for .md and the exmple make it code and if there is any gammrartical mistake fix this, do not change any sentence or other things, and it is must be look like human write not ai write.