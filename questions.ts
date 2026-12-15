export type Question = {
  question: string;
  options: string[];
  answer: number;
  explanation: string;
  difficulty: "Easy" | "Medium" | "Expert";
};

export const questions: Question[] = [
  { question: "Which horse won the Grand National three times in the 1970s?", options: ["Red Rum", "L'Escargot", "Crisp", "Aldaniti"], answer: 0, explanation: "Red Rum won the Grand National in 1973, 1974 and 1977.", difficulty: "Easy" },
  { question: "At which racecourse is the Cheltenham Gold Cup run?", options: ["Aintree", "Cheltenham", "Ascot", "Newmarket"], answer: 1, explanation: "The Cheltenham Gold Cup is the feature race of the Cheltenham Festival.", difficulty: "Easy" },
  { question: "What is the distance of one furlong?", options: ["110 yards", "220 yards", "440 yards", "660 yards"], answer: 1, explanation: "A furlong is 220 yards, or one-eighth of a mile.", difficulty: "Medium" },
  { question: "Which jockey rode all seven winners at Ascot on 28 September 1996?", options: ["Lester Piggott", "Frankie Dettori", "Kieren Fallon", "Ryan Moore"], answer: 1, explanation: "Frankie Dettori achieved the famous Magnificent Seven at Ascot in 1996.", difficulty: "Easy" },
  { question: "Which horse won three consecutive Cheltenham Gold Cups from 2002 to 2004?", options: ["Kauto Star", "Denman", "Best Mate", "War of Attrition"], answer: 2, explanation: "Best Mate won the Gold Cup three years running, from 2002 through 2004.", difficulty: "Medium" },
  { question: "What is the name of the governing body for British horseracing?", options: ["The Jockey Club", "British Horseracing Authority", "Racecourse Association", "Weatherbys"], answer: 1, explanation: "The British Horseracing Authority (BHA) is the governing and regulatory body for British racing.", difficulty: "Medium" },
  { question: "The Grand National is traditionally run at which racecourse?", options: ["Haydock Park", "Cheltenham", "Aintree", "Doncaster"], answer: 2, explanation: "The Grand National takes place at Aintree Racecourse, near Liverpool.", difficulty: "Easy" },
  { question: "Which discipline features fences and hurdles?", options: ["Flat racing", "National Hunt racing", "Harness racing", "Point-to-point only"], answer: 1, explanation: "National Hunt racing includes hurdle races and steeplechases.", difficulty: "Easy" },
  { question: "What is the official term for a horse carrying its allocated weight in a race?", options: ["Weighing out", "Handicapping", "Weighing in", "Declarations"], answer: 2, explanation: "After the race, jockeys weigh in to confirm the correct weight was carried.", difficulty: "Expert" },
  { question: "Which racecourse hosts the Epsom Derby?", options: ["Epsom Downs", "Goodwood", "York", "Newbury"], answer: 0, explanation: "The Derby is run at Epsom Downs Racecourse.", difficulty: "Medium" }
];
