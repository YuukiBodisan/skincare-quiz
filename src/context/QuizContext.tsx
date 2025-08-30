import { createContext, useState, type FC, type ReactNode } from "react";

type QuizContextType = {
	answers: Record<number, string>;
	setAnswers: React.Dispatch<React.SetStateAction<Record<number, string>>>;
};

export const QuizContext = createContext<QuizContextType | undefined>(undefined);

type QuizProviderProps = { children: ReactNode };

export const QuizProvider: FC<QuizProviderProps> = ({ children }) => {
	const [answers, setAnswers] = useState<Record<number, string>>({});
	return <QuizContext.Provider value={{ answers, setAnswers }}>{children}</QuizContext.Provider>;
};
