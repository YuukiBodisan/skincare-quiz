import type { FC } from "react";

type Props = {
	current: number;
	total: number;
};

export const Progress: FC<Props> = ({ current, total }) => {
	const percent = (current / total) * 100;

	return (
		<div className='progress-circle'>
			<svg className='circle' viewBox='0 0 36 36'>
				<path
					className='bg'
					d='M18 2.0845
             a 15.9155 15.9155 0 0 1 0 31.831
             a 15.9155 15.9155 0 0 1 0 -31.831'
				/>
				<path
					className='bar'
					strokeDasharray={`${percent}, 100`}
					d='M18 2.0845
             a 15.9155 15.9155 0 0 1 0 31.831
             a 15.9155 15.9155 0 0 1 0 -31.831'
				/>
			</svg>
			<div className='label'>
				{current}/{total}
			</div>
		</div>
	);
};
