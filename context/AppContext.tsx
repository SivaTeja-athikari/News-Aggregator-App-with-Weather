import React, { createContext, useState, ReactNode } from "react";

interface AppContextProps {
  unit: "metric" | "imperial";
  setUnit: (unit: "metric" | "imperial") => void;
  weatherCondition: string;
  setWeatherCondition: (condition: string) => void;
  temperature: number;
  setTemperature: (temp: number) => void;
  categories: string[];
  setCategories: React.Dispatch<React.SetStateAction<string[]>>;
  convertTemp: (temp: number) => number;
}

export const AppContext = createContext<AppContextProps>({
  unit: "metric",
  setUnit: () => {},
  weatherCondition: "",
  setWeatherCondition: () => {},
  temperature: 0,
  setTemperature: () => {},
  categories: ["general"],
  setCategories: () => {},
  convertTemp: (temp) => temp,
});

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [unit, setUnit] = useState<"metric" | "imperial">("metric");
  const [weatherCondition, setWeatherCondition] = useState<string>("");
  const [temperature, setTemperature] = useState<number>(0);
  const [categories, setCategories] = useState<string[]>(["general"]);

  const convertTemp = (temp: number) => {
    return unit === "imperial" ? Math.round(temp * 9/5 + 32) : temp;
  };

  return (
    <AppContext.Provider
      value={{
        unit,
        setUnit,
        weatherCondition,
        setWeatherCondition,
        temperature,
        setTemperature,
        categories,
        setCategories,
        convertTemp,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
