import type {Metadata} from 'next';
import TripPlanner from './TripPlanner';
export const metadata:Metadata={title:'Journeys | Leavebound',description:'Save military offers and arrange a day-by-day itinerary on your device.'};
export default function PlanTrip(){return <main className="lb-journeys"><section className="lb-page-intro"><p className="eyebrow">The art of getting away</p><h1>Your leave. Your way.</h1><p>Curate a personal journey around verified military benefits. Save offers from Discover, arrange them by day and check directions when you’re ready.</p></section><TripPlanner/></main>;}
