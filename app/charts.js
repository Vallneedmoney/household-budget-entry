// Canvas charts for the Hartono Household Budget site: a spending donut and
// grouped income-vs-spending bars. No library — plain canvas, drawn from data.

function fitCanvas(canvas) {
  const dpr = window.devicePixelRatio || 1;
  const width = canvas.clientWidth || 400;
  const height = canvas.clientHeight || 260;
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, width, height };
}

export function drawDonut(canvas, segments) {
  const { ctx, width, height } = fitCanvas(canvas);
  const total = segments.reduce((sum, s) => sum + s.value, 0);
  const cx = width / 2;
  const cy = height / 2;
  const radius = Math.min(width, height) / 2 - 14;
  const inner = radius * 0.62;
  ctx.clearRect(0, 0, width, height);
  if (total <= 0) {
    ctx.fillStyle = '#6b7a72';
    ctx.font = '14px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('No spending yet', cx, cy);
    return;
  }
  let angle = -Math.PI / 2;
  for (const segment of segments) {
    const sweep = (segment.value / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, radius, angle, angle + sweep);
    ctx.closePath();
    ctx.fillStyle = segment.color;
    ctx.fill();
    angle += sweep;
  }
  // Punch the hole and label the middle.
  ctx.globalCompositeOperation = 'destination-out';
  ctx.beginPath();
  ctx.arc(cx, cy, inner, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = '#22302a';
  ctx.font = 'bold 20px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('$' + Math.round(total).toLocaleString('en-US'), cx, cy - 2);
  ctx.fillStyle = '#6b7a72';
  ctx.font = '12px sans-serif';
  ctx.fillText('spent this month', cx, cy + 18);
}

export function drawMonthBars(canvas, months) {
  // months: [{ label, income, spending }] — income and spending in dollars.
  const { ctx, width, height } = fitCanvas(canvas);
  ctx.clearRect(0, 0, width, height);
  const max = Math.max(...months.map((m) => Math.max(m.income, m.spending)), 1);
  const padLeft = 52;
  const padBottom = 46;
  const padTop = 14;
  const chartWidth = width - padLeft - 16;
  const chartHeight = height - padTop - padBottom;
  const groupWidth = chartWidth / months.length;
  const barWidth = Math.min(34, (groupWidth - 24) / 2);

  // Gridlines and y labels.
  ctx.strokeStyle = '#e4ddd0';
  ctx.fillStyle = '#6b7a72';
  ctx.font = '11px sans-serif';
  ctx.textAlign = 'right';
  for (let i = 0; i <= 4; i++) {
    const value = (max * i) / 4;
    const y = padTop + chartHeight - (chartHeight * i) / 4;
    ctx.beginPath();
    ctx.moveTo(padLeft, y);
    ctx.lineTo(width - 16, y);
    ctx.stroke();
    ctx.fillText('$' + Math.round(value).toLocaleString('en-US'), padLeft - 8, y + 4);
  }

  months.forEach((month, i) => {
    const groupX = padLeft + i * groupWidth + groupWidth / 2;
    const incomeHeight = (month.income / max) * chartHeight;
    const spendHeight = (month.spending / max) * chartHeight;
    const yBase = padTop + chartHeight;
    // Income bar (pine green).
    ctx.fillStyle = '#2e6b4f';
    ctx.fillRect(groupX - barWidth - 3, yBase - incomeHeight, barWidth, incomeHeight);
    // Spending bar (amber).
    ctx.fillStyle = '#d98e32';
    ctx.fillRect(groupX + 3, yBase - spendHeight, barWidth, spendHeight);
    // Month label.
    ctx.fillStyle = '#22302a';
    ctx.font = '12px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(month.label, groupX, yBase + 18);
    // Values above bars.
    ctx.font = 'bold 11px sans-serif';
    ctx.fillStyle = '#2e6b4f';
    ctx.fillText('$' + Math.round(month.income).toLocaleString('en-US'), groupX - barWidth / 2 - 3, yBase - incomeHeight - 5);
    ctx.fillStyle = '#8a5a14';
    ctx.fillText('$' + Math.round(month.spending).toLocaleString('en-US'), groupX + barWidth / 2 + 3, yBase - spendHeight - 5);
  });

  // Legend.
  ctx.textAlign = 'left';
  ctx.font = '12px sans-serif';
  ctx.fillStyle = '#2e6b4f';
  ctx.fillRect(padLeft, height - 16, 12, 12);
  ctx.fillStyle = '#22302a';
  ctx.fillText('Income', padLeft + 18, height - 6);
  ctx.fillStyle = '#d98e32';
  ctx.fillRect(padLeft + 90, height - 16, 12, 12);
  ctx.fillStyle = '#22302a';
  ctx.fillText('Spending', padLeft + 108, height - 6);
}
