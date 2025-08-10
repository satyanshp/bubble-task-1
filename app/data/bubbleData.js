export const bubbleData = [
  {
    id: 1,
    name: "Bubble 1",
    population: 177,
    x: -2.997584119,
    y: -7.49034442,
    size: 177
  },
  {
    id: 2,
    name: "Bubble 2",
    population: 131,
    x: -3.345561409,
    y: -5.430387061,
    size: 131
  },
  {
    id: 3,
    name: "Bubble 3",
    population: 305,
    x: 11.51628071,
    y: 9.212660014,
    size: 305
  },
  {
    id: 4,
    name: "Bubble 4",
    population: 220,
    x: 1.420689074,
    y: 0.257872741,
    size: 220
  },
  {
    id: 5,
    name: "Bubble 5",
    population: 198,
    x: -2.711928908,
    y: -4.928620458,
    size: 198
  },
  {
    id: 6,
    name: "Bubble 6",
    population: 58,
    x: -2.805340118,
    y: 2.162542499,
    size: 58
  },
  {
    id: 7,
    name: "Bubble 7",
    population: 114,
    x: -0.254944452,
    y: 3.313959122,
    size: 114
  },
  {
    id: 8,
    name: "Bubble 8",
    population: 124,
    x: -3.464955849,
    y: 5.113823975,
    size: 124
  }
];

export const statement1Values = [-2.997584119, -3.345561409, 11.51628071, 1.420689074, -2.711928908, -2.805340118, -0.254944452, -3.464955849];
export const statement2Values = [-7.49034442, -5.430387061, 9.212660014, 0.257872741, -4.928620458, 2.162542499, 3.313959122, 5.113823975];
export const statement3Values = [-1.23456789, -2.34567890, 8.12345678, 2.34567890, -3.45678901, 1.45678901, 4.56789012, -2.56789012];
export const statement4Values = [-4.56789012, -6.67890123, 7.23456789, -1.67890123, -5.78901234, 3.78901234, 2.89012345, -1.89012345];
export const statement5Values = [-3.12345678, -4.23456789, 10.34567890, 0.45678901, -2.56789012, 2.67890123, 5.78901234, -3.78901234];
export const statement6Values = [-5.67890123, -7.78901234, 6.45678901, -2.89012345, -6.90123456, 4.01234567, 1.12345678, -4.12345678];
export const statement7Values = [-1.89012345, -3.90123456, 9.56789012, 1.67890123, -4.01234567, 0.23456789, 6.34567890, -2.45678901];
export const statement8Values = [-6.23456789, -8.34567890, 5.67890123, -3.90123456, -7.01234567, 5.12345678, 0.23456789, -5.34567890];

export const axisStatements = [
  "Customer Satisfaction",
  "Product Quality", 
  "Service Speed",
  "Price Sensitivity",
  "Brand Loyalty",
  "Innovation Preference",
  "Support Quality",
  "Feature Richness"
];

export const getStatementValues = (statementIndex) => {
  const statementMap = {
    0: statement1Values,
    1: statement2Values,
    2: statement3Values,
    3: statement4Values,
    4: statement5Values,
    5: statement6Values,
    6: statement7Values,
    7: statement8Values
  };
  return statementMap[statementIndex] || statement1Values;
};

