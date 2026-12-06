const multiplyValue = (firstNumber: number, secondNumber = 2): number => {
  return firstNumber * secondNumber;
};

const processInput = (value: string | number | boolean) => {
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

const getPopularCourses = (Course: Course[], minStudents: number): Course[]  =>  {
    const PopulerCourses : Course [] = [];

  Course.forEach(element => {
    if(element.isPublished && element.students >= minStudents){
        PopulerCourses.push(element)
    }
  });

  return PopulerCourses;
};