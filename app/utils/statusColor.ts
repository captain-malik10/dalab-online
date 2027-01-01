// One colour rule for every status badge:
// pending = amber, approved/shipped = blue, delivered = green, cancelled/denied = red.
export type BadgeState = 'info' | 'warning' | 'danger' | 'success';

export const statusState = (status?: string | null): BadgeState => {
  switch ((status || 'pending').toLowerCase()) {
    case 'pending':
      return 'warning';
    case 'approved':
    case 'processing': // what the database stores after an admin approves an order
    case 'shipped':
      return 'info';
    case 'delivered':
    case 'completed':
    case 'active':
    case 'paid':
      return 'success';
    default:
      return 'danger'; // cancelled, denied, rejected, failed
  }
};
