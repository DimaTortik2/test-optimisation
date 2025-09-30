import { isEvenWeek } from "../../config/time/time.config";

export function WeekNumber(){
  
  const WEEK_NUMBER = isEvenWeek ? 2 : 1;
  return (
		<div className='unselectable w-13 h-13 sm:w-16 sm:h-16 rounded-full flex justify-center items-center text-2xl font-semibold bg-[#8B80B2] text-[#FFF5EE]'>
			{WEEK_NUMBER}
		</div>
	)
}