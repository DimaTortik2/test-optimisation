import { DayList } from "../components/day-list/day-list";
import { FeaturesBar } from "../components/featares-bar/features-bar";
import { DayEventsModal } from "../components/modals/day-events-modal";
import Bg from "../shared/bg/bg";

export function DaysPage() {

  return (
		<>
			<div className='w-screen h-screen text-[#f2f2f2] flex overflow-hidden relative bg-[#4D426D]'>
				<Bg
					className='absolute'
					colors={['#D2B4DE', '#8B80B2', '#4D426D']}
					speeds={[75, 150, 300]}
				/>
				<div className='w-full h-full flex flex-col-reverse sm:flex-row justify-center z-1'>
					<main className='h-screen w-full p-5'>
						<DayList />
					</main>

					<FeaturesBar className='h-[70px] sm:h-full w-full sm:w-[100px]' />
				</div>
			</div>
			<DayEventsModal />
		</>
	)
}
