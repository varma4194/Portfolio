import './Ladakh.css';
import { TravelStoryPage } from './TravelStoryPage';
import { ladakhData } from './chapters/ladakh.data';

export default function LadakhRoute() {
  return <TravelStoryPage data={ladakhData} />;
}
