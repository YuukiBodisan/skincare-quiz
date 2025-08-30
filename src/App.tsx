import { QuizProvider } from "./context/QuizContext";
import { AppRoutes } from "./routes";
import "./styles/main.scss";

function App() {
	return (
		<QuizProvider>
			<AppRoutes />
		</QuizProvider>
	);
}

export default App;
