export function getBuildingStatusColor(status: string): string {
  switch (status) {
    case 'active':
      return 'bg-green-500 text-green-100';
    case 'inactive':
      return 'bg-gray-500 text-gray-200';
    case 'building':
      return 'bg-blue-500 text-blue-100';
    case 'damaged':
      return 'bg-red-500 text-red-100';
    default:
      return 'bg-gray-500 text-gray-200';
  }
}

export function getBuildingStatusText(status: string): string {
  switch (status) {
    case 'active':
      return 'OPERATIONAL';
    case 'inactive':
      return 'INACTIVE';
    case 'building':
      return 'BUILDING...';
    case 'damaged':
      return 'DAMAGED';
    default:
      return 'UNKNOWN';
  }
}

export function getBuildingCategoryColor(category: string): string {
  switch (category) {
    case 'energy':
      return 'text-blue-400';
    case 'life-support':
      return 'text-green-400';
    case 'resource':
      return 'text-yellow-400';
    case 'habitation':
      return 'text-purple-400';
    default:
      return 'text-gray-400';
  }
}