import MissionControl from '@/common/components/screens/MissionControl';
import { notFound } from 'next/navigation';

export default function MissionControlPage({ params }: { params: { missionId: string } }) {
  if (!params.missionId) {
    notFound();
  }
  
  return <MissionControl missionId={params.missionId} />;
}
