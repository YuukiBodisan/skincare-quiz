import { useNavigate, useParams } from "react-router";
import { useQuiz } from "../hooks/useQuiz";
import { QUESTIONS } from "../question";
import { Progress } from "./Progress";
import { useEffect, useState } from "react";

export const Question = () => {
	const { step } = useParams<{ step: string }>();
	const navigate = useNavigate();
	const { answers, setAnswers } = useQuiz();
	const [selected, setSelected] = useState<string>("");

	const index = parseInt(step || "1", 10) - 1;
	const current = QUESTIONS[index];

	useEffect(() => {
		setSelected("");
	}, [step]);

	const handleNext = () => {
		if (!selected) return;
		setAnswers({ ...answers, [index]: selected });

		if (index + 1 < QUESTIONS.length) {
			navigate(`/q/${index + 2}`);
		} else {
			navigate("/results");
		}
	};

	return (
		<div className='questions-page'>
			<div className='questions-wrapper'>
				<Progress current={index + 1} total={QUESTIONS.length}></Progress>
				<h2>{current.title}</h2>
				<ul>
					{current.options.map((opt) => (
						<li key={opt}>
							<button className={selected === opt ? "selected" : ""} onClick={() => setSelected(opt)}>
								{opt}
							</button>
						</li>
					))}
				</ul>

				<div className='controls'>
					<button onClick={() => navigate(index === 0 ? "/" : `/q/${index}`)}>Back</button>
					<button disabled={!selected} onClick={handleNext}>
						Next question
					</button>
				</div>
			</div>
		</div>
	);
};
