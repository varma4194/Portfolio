import './Spiti.css';
import { TravelStoryPage } from './TravelStoryPage';
import { spitiData } from './chapters/spiti.data';

export default function SpitiRoute() {
  return <TravelStoryPage data={spitiData} />;
}
