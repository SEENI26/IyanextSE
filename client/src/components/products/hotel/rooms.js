export const colors = { Available: '#00ae79', Occupied: '#267cff', Reserved: '#f39921', Maintenance: '#df4458' };
export const levels = ['Reception', 'Floor 1', 'Floor 2', 'Floor 3', 'Floor 4'];
export function roomInfo(level, index) {
  const status = ['Available','Occupied','Occupied','Available','Reserved','Occupied','Available','Occupied','Available','Occupied'];
  return {
    level, index, number: level * 100 + index + 1,
    status: level === 1 && index === 0 ? 'Maintenance' : status[(index + level * 4 + 2) % 10],
    type: ['Suite','Superior','Classic','Deluxe','Suite'][index % 5],
    price: ['6,500','4,200','2,900','3,500','6,500'][index % 5]
  };
}
