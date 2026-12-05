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
) => {
  const [latitude, longitude, locationName] = placeInformation;
  return `Location: ${locationName} (${latitude}, ${longitude})`;
};