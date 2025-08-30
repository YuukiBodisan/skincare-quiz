import { Link } from "react-router";

export const Start = () => {
	return (
		<div className='start-page'>
			<div className='start-wrapper'>
				<h1>Build a self care routine suitable for you</h1>
				<p>Take out test to get a personalised self care routine based on your needs.</p>
				<Link to='/q/1' className='btn'>
					Start the quiz
				</Link>
			</div>
		</div>
	);
};
