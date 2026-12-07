const multiplyValue = (firstNumber: number, secondNumber: number = 2): number => {
  return firstNumber * secondNumber;
};




const processInput = (value: string | number | boolean): string | number => {
  if (typeof value === "string") {
    return value.trim().toLowerCase();
  } else if (typeof value === "number") {
    return value * 10;
  } else {
    return value ? "Active" : "Inactive";
  }
};




const formatCoordinate = (
  placeInformation: readonly [number, number, string],
): string => {
  const [latitude, longitude, locationName] = placeInformation;
  return `Location: ${locationName} (${latitude}, ${longitude})`;
};




const concatenateArrays  = <T> (...arrays : T [][]) : T[]=>{
    return arrays.flat();
}




interface Course {
  title: string;
  students: number;
  isPublished: boolean;
}

const getPopularCourses = (courses: Course[], minStudents: number): Course[]  =>  {
    const populerCourses : Course [] = [];

  courses.forEach(element => {
    if(element.isPublished && element.students >= minStudents){
        populerCourses.push(element)
    }
  });

  return populerCourses;
};




const pluckValues = <T, K extends keyof T>(items: T[], key: K): T[K][] => { 
  const pluckKeyValue = items.map((item) => item[key]);
  return pluckKeyValue;
}




class Employee {
    constructor (protected name: string, private baseSalary : number){
    }

    getDetails() : string{
        return `Employee: ${this.name}, Base Salary: ${this.baseSalary}`
    }
}

class Manager extends Employee {
    private department : string;
    constructor(name: string, baseSalary: number, department: string){
        super(name, baseSalary);
        this.department = department;
    }

    getRoleInfo(): string{
        return `Manager of ${this.department}: ${this.name}`
    }
}




const validateAgeAsync = async (age: number): Promise<string> => {
  return new Promise<string>((resolve, reject) => {
    if (age < 18) {
      reject(new Error("Access Denied: Must be 18 or older"));
      return;
    }
    setTimeout(() => {
      resolve("Access Granted");
    }, 1000);
  });
};