import { redirect } from 'next/navigation';

export default function MissionControlPage() {
  // Redirect to mission mode selection if no mission ID is provided
  redirect('/mission-mode');
  return null;
}