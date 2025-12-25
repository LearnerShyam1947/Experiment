function prepareChartData(data) {
  // bookings per day
  const perDay = data.reduce((acc, b) => {
    const day = b.createdAt.toISOString().split("T")[0];
    acc[day] = (acc[day] || 0) + 1;
    return acc;
  }, {});

  // room type counts
  const byRoom = data.reduce((acc, b) => {
    acc[b.typeOfRoom] = (acc[b.typeOfRoom] || 0) + 1;
    return acc;
  }, {});

  // stacked group date + room
  const stacked = data.reduce((acc, b) => {
    const d = b.createdAt.toISOString().split("T")[0];
    acc[d] ??= {};
    acc[d][b.typeOfRoom] = (acc[d][b.typeOfRoom] || 0) + 1;
    return acc;
  }, {});

  return { perDay, byRoom, stacked };
}

module.exports = prepareChartData;
