// Illustrated sample screens for the laptop on the product stand, painted with
// the 2D canvas API. They are used only for products that have no real
// screenshot yet, and the page labels them as samples. Replace one by giving the
// product a real `shot` in ProductsPage.jsx.

const INTER = '"Inter", system-ui, sans-serif';
const GROTESK = '"Space Grotesk", "Inter", system-ui, sans-serif';

function tools(ctx) {
  const box = (x, y, w, h, r, fill, stroke) => {
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(x, y, w, h, r); else ctx.rect(x, y, w, h);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1.5; ctx.stroke(); }
  };
  const dot = (x, y, r, fill) => { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = fill; ctx.fill(); };
  const text = (t, x, y, size, weight, color, align = 'left', family = INTER) => {
    ctx.font = `${weight} ${size}px ${family}`;
    ctx.fillStyle = color;
    ctx.textAlign = align;
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(t, x, y);
  };
  return { box, dot, text };
}

const ROOM = {
  occupied: { fill: '#EAF3FF', stroke: '#BBD4F5', bar: '#1677E8', label: 'Occupied' },
  free: { fill: '#F1FBF6', stroke: '#BFE8D4', bar: '#19A974', label: 'Free' },
  cleaning: { fill: '#FFF6E8', stroke: '#F6DDB0', bar: '#F2A33A', label: 'Cleaning' },
};

// 30 rooms on 5 floors: 20 occupied, 6 free, 4 being cleaned. The card above quotes the same count.
const ROOMS = 'oofoco oocoof ofooco fooofo ocooof'.replace(/ /g, '').split('').map((c) => (c === 'o' ? 'occupied' : c === 'f' ? 'free' : 'cleaning'));

// A hotel management dashboard: today's counts, room status, arrivals and housekeeping.
export function drawHotelDashboard(ctx, w, h) {
  const { box, dot, text } = tools(ctx);
  ctx.save();
  ctx.scale(w / 1600, h / 1000);

  ctx.fillStyle = '#F2F6FC';
  ctx.fillRect(0, 0, 1600, 1000);

  // Sidebar
  ctx.fillStyle = '#012552';
  ctx.fillRect(0, 0, 250, 1000);
  box(32, 36, 46, 46, 12, '#1677E8');
  box(43, 56, 24, 12, 3, '#FFFFFF');
  box(43, 48, 10, 8, 3, '#FFFFFF');
  text('Hotel', 92, 58, 23, 700, '#FFFFFF', 'left', GROTESK);
  text('MANAGEMENT', 92, 78, 11.5, 600, '#8FB4E8');
  ['Dashboard', 'Reservations', 'Check-in / out', 'Rooms', 'Housekeeping', 'Billing', 'Reports'].forEach((label, i) => {
    const y = 160 + i * 62;
    if (i === 0) box(20, y - 26, 210, 50, 12, '#0F5FC2');
    box(42, y - 9, 16, 16, 4, null, i === 0 ? '#FFFFFF' : '#7FA2D6');
    text(label, 74, y + 5, 17.5, i === 0 ? 600 : 500, i === 0 ? '#FFFFFF' : '#B9CDEA');
  });
  dot(48, 934, 18, '#1677E8');
  text('Front desk', 78, 940, 15, 500, '#D6E6FB');

  // Top bar
  text('Dashboard', 290, 80, 40, 700, '#003B82', 'left', GROTESK);
  text('Today at a glance', 290, 112, 17, 400, '#5A6E8C');
  box(1130, 44, 300, 48, 24, '#FFFFFF', '#D5E3F7');
  ctx.beginPath(); ctx.arc(1160, 67, 7, 0, Math.PI * 2); ctx.strokeStyle = '#8A9BB5'; ctx.lineWidth = 2; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(1165, 72); ctx.lineTo(1170, 77); ctx.stroke();
  text('Search guest or room', 1184, 74, 15.5, 400, '#8A9BB5');
  dot(1512, 68, 24, '#003B82');
  text('FD', 1512, 74, 15, 700, '#FFFFFF', 'center');

  // Today's counts
  [
    ['Check-ins today', '12', '#1677E8'],
    ['Check-outs today', '9', '#19A974'],
    ['Rooms occupied', '20 / 30', '#003B82'],
    ['Bills raised today', '21', '#F2A33A'],
  ].forEach(([label, value, tint], i) => {
    const x = 290 + i * 320;
    box(x, 150, 300, 140, 16, '#FFFFFF', '#DCE7F7');
    text(label, x + 24, 192, 15.5, 500, '#5A6E8C');
    text(value, x + 24, 252, 44, 700, '#0B2545', 'left', GROTESK);
    dot(x + 256, 190, 20, tint + '22');
    dot(x + 256, 190, 7, tint);
  });

  // Room status
  box(290, 320, 700, 640, 16, '#FFFFFF', '#DCE7F7');
  text('Room status', 318, 366, 22, 700, '#003B82', 'left', GROTESK);
  [['Occupied', '#1677E8', 706], ['Free', '#19A974', 816], ['Cleaning', '#F2A33A', 886]].forEach(([label, color, x]) => {
    dot(x, 359, 6, color);
    text(label, x + 12, 364, 14, 500, '#5A6E8C');
  });
  ROOMS.forEach((status, i) => {
    const col = i % 6;
    const row = Math.floor(i / 6);
    const x = 318 + col * 110;
    const y = 398 + row * 98;
    const look = ROOM[status];
    box(x, y, 96, 84, 12, look.fill, look.stroke);
    text(String((row + 1) * 100 + col + 1), x + 14, y + 34, 20, 700, '#0B2545', 'left', GROTESK);
    text(look.label, x + 14, y + 56, 12.5, 500, '#5A6E8C');
    box(x + 14, y + 66, 68, 5, 2.5, look.bar);
  });
  text('30 rooms on 5 floors', 318, 928, 14, 500, '#5A6E8C');

  // Today's arrivals
  box(1010, 320, 540, 330, 16, '#FFFFFF', '#DCE7F7');
  text("Today's arrivals", 1038, 366, 22, 700, '#003B82', 'left', GROTESK);
  [
    ['204', 'Online booking · 2 nights', 'Arrives 12:30 PM', 'Checked in', '#19A974'],
    ['105', 'Phone booking · 1 night', 'Arrives 2:00 PM', 'Confirmed', '#1677E8'],
    ['306', 'Walk-in · 3 nights', 'Arrives 4:15 PM', 'Confirmed', '#1677E8'],
    ['402', 'Online booking · 1 night', 'Arrives 7:00 PM', 'Due', '#F2A33A'],
  ].forEach(([room, how, when, status, color], i) => {
    const y = 420 + i * 60;
    if (i) { ctx.fillStyle = '#E6EEF9'; ctx.fillRect(1038, y - 34, 484, 1.5); }
    box(1038, y - 22, 60, 40, 10, '#EAF3FF');
    text(room, 1068, y + 4, 16, 700, '#003B82', 'center', GROTESK);
    text(how, 1114, y - 3, 15.5, 600, '#0B2545');
    text(when, 1114, y + 16, 13, 400, '#5A6E8C');
    box(1416, y - 16, 106, 30, 15, color + '1F');
    text(status, 1469, y + 4, 13, 600, color, 'center');
  });

  // Housekeeping
  box(1010, 670, 540, 290, 16, '#FFFFFF', '#DCE7F7');
  text('Housekeeping', 1038, 716, 22, 700, '#003B82', 'left', GROTESK);
  [['Rooms cleaned', 22, '#19A974'], ['Linen changed', 18, '#1677E8'], ['Inspected', 15, '#003B82']].forEach(([label, done, color], i) => {
    const y = 768 + i * 64;
    text(label, 1038, y, 15.5, 500, '#0B2545');
    text(done + ' / 26', 1522, y, 15.5, 600, '#0B2545', 'right');
    box(1038, y + 14, 484, 10, 5, '#E6EEF9');
    box(1038, y + 14, (484 * done) / 26, 10, 5, color);
  });

  ctx.restore();
}

// Screens a product can ask for by name with `screen: '<name>'`.
export const SCREENS = { 'hotel-dashboard': drawHotelDashboard };
