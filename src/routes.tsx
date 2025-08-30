import type { FC } from "react";
import { BrowserRouter, Route, Routes } from "react-router";
import { Start } from "./components/Start";
import { Question } from "./components/Question";
import { Results } from "./components/Results";

export const AppRoutes: FC = () => {
	return (
		<BrowserRouter>
			<Routes>
				<Route path='/' element={<Start />} />
				<Route path='/q/:step' element={<Question />} />
				<Route path='/results' element={<Results />} />
			</Routes>
		</BrowserRouter>
	);
};
